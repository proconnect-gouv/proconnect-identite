describe("sign-in with a client sending the unsupported acr_values parameter", () => {
  before(cy.seed);
  beforeEach(() => {
    cy.visit("http://localhost:4000");
  });

  it("should ignore acr_values and not return any acr", function () {
    cy.updateCustomParams((customParams) => ({
      ...customParams,
      acr_values: "eidas1",
    }));
    cy.get("button#custom-connection").click({ force: true });

    cy.login("ial2-aal1@yopmail.com");

    cy.contains('"email": "ial2-aal1@yopmail.com"');
    cy.contains('"acr":').should("not.exist");
  });

  it("should still enforce the essential acr claim", function () {
    cy.setRequestedAcrs(["eidas1-mfa"]);
    cy.updateCustomParams((customParams) => ({
      ...customParams,
      acr_values: "eidas1",
    }));
    cy.get("button#custom-connection").click({ force: true });

    cy.login("ial2-aal1@yopmail.com");

    cy.contains("Code à usage unique");
  });
});

describe("sign-in with a client requiring legacy ACR values", () => {
  before(cy.seed);
  beforeEach(() => {
    cy.visit("http://localhost:4000");
    cy.setRequestedAcrs([
      "https://proconnect.gouv.fr/assurance/self-asserted-2fa",
      "https://proconnect.gouv.fr/assurance/consistency-checked-2fa",
      "eidas2",
      "eidas3",
    ]);
  });

  it("should return an error", function () {
    cy.get("button#custom-connection").click({ force: true });

    cy.login("ial2-aal1@yopmail.com");

    cy.contains("Erreur access_denied");

    cy.contains("none of the requested ACRs could be obtained");

    cy.get("a.fr-btn").contains("Continuer").click();

    cy.contains("AuthorizationResponseError");
  });
});
