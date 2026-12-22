describe("sign-in with passkey suggestion", () => {
  before(cy.seed);

  it("should suggest a passkey when recovery words are older than 1 month, and continue the sign-in when ignored", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-old-recovery-words@yopmail.com");

    cy.contains("Et si vous ajoutiez une clé d’accès ?");
    cy.contains("button", "Ajouter une clé d’accès");

    cy.contains("button", "Ignorer pour le moment").click();

    cy.contains("standard-client");
    cy.contains('"email": "totp-old-recovery-words@yopmail.com"');
  });

  it("should not suggest a passkey when the suggestion was ignored less than 1 month ago", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-old-recovery-words-recently-ignored@yopmail.com");

    cy.contains("standard-client");
    cy.contains(
      '"email": "totp-old-recovery-words-recently-ignored@yopmail.com"',
    );
  });

  it("should suggest a passkey again when the suggestion was ignored more than 1 month ago", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-old-recovery-words-ignored-long-ago@yopmail.com");

    cy.contains("Et si vous ajoutiez une clé d’accès ?");
  });

  it("should not suggest a passkey when recovery words are less than 1 month old", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-recent-recovery-words@yopmail.com");

    cy.contains("standard-client");
    cy.contains('"email": "totp-recent-recovery-words@yopmail.com"');
  });

  it("should never suggest a passkey to a user who already has one", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-and-passkey@yopmail.com");

    cy.contains("standard-client");
    cy.contains('"email": "totp-and-passkey@yopmail.com"');
  });

  it("should not suggest a passkey when the user signed in without 2FA", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.login("totp-without-force-2fa@yopmail.com");

    cy.contains("standard-client");
    cy.contains('"email": "totp-without-force-2fa@yopmail.com"');
  });

  it("should add a passkey from the suggestion", function () {
    cy.addVirtualAuthenticator({
      protocol: "ctap2",
      transport: "internal",
      hasResidentKey: true,
      hasUserVerification: true,
      isUserVerified: true,
    });

    cy.visit("/connection-and-account");
    cy.mfaLogin("totp-adding-passkey@yopmail.com");

    cy.contains("Et si vous ajoutiez une clé d’accès ?");
    cy.contains("button", "Ajouter une clé d’accès").click();

    cy.contains("Votre connexion renforcée est bien configurée");
    cy.contains("Continuer").click();

    cy.title().should("include", "Compte et connexion");

    cy.visit("/connection-and-account");
    cy.title().should("include", "Compte et connexion");
  });

  it("should not suggest a passkey anymore once it has been ignored 3 times", function () {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();

    cy.mfaLogin("totp-ignored-max-times@yopmail.com");

    cy.contains("standard-client");
    cy.contains('"email": "totp-ignored-max-times@yopmail.com"');
  });
});
