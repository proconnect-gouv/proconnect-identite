//

describe("sign-up while account creation is blocked", () => {
  before(cy.seed);

  beforeEach(() => {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();
    cy.contains("Création de compte temporairement suspendue.");
    cy.contains("01/01/2099 à 00:00 (heure de Paris)");
  });

  it("should not let an unknown user create an account", function () {
    cy.get('[name="login"]').type("unknown-user@yopmail.com");
    cy.get('[type="submit"]').click();

    cy.url().should("include", "/users/account-creation-blocked");
    cy.title().should(
      "equal",
      "Création de compte temporairement suspendue - ProConnect",
    );
    cy.contains("unknown-user@yopmail.com");
    cy.contains("Pour des raisons de sécurité");
    cy.contains("01/01/2099 à 00:00 (heure de Paris)");

    cy.contains("Changer d’adresse email").click();
    cy.url().should("include", "/users/start-sign-in");
  });

  it("should let an existing user sign in", function () {
    cy.login("existing-user@yopmail.com");

    cy.title().should("equal", "standard-client - ProConnect");
    cy.contains("existing-user@yopmail.com");
  });

  it("should let an existing user without password choose one", function () {
    cy.get('[name="login"]').type("no-password@yopmail.com");
    cy.get('[type="submit"]').click();

    cy.title().should("equal", "Choisir un mot de passe - ProConnect");
    cy.get('[name="password"]').type(
      "This super complicated password won't be found in any dictionary 42!",
    );
    cy.get('[action="/users/sign-up"] [type="submit"]').click();

    cy.title().should("equal", "Vérifier votre email - ProConnect");
  });
});
