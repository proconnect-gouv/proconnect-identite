describe("certified connection flow", () => {
  before(cy.seed);

  beforeEach(() => {
    cy.visit("http://localhost:4000");
    cy.get("button.proconnect-button").click();
  });

  it("should sign Jacky in as gérant of his EARL instead of waiting for a moderator", function () {
    cy.login("jacky.guerin@yopmail.com");

    cy.title().should("include", "Rejoindre une organisation -");
    cy.contains("SIRET de l’organisation que vous représentez").click();
    cy.focused().clear().type("33332825000019");
    cy.getByLabel(
      "Organisation correspondante au SIRET donné : Earl de la touche guillet (EARL)",
    ).click();

    cy.title().should("include", "Certifier votre rattachement -");
    cy.getByLabel("S’identifier avec FranceConnect").click();

    cy.title().should("include", "Connexion 🎭 FranceConnect 🎭");
    cy.contains("Je suis Jacky Guérin").click();

    cy.title().should("include", "Compte certifié -");
    cy.contains("Statut certifié 🎊");
    cy.contains("Prénom Jacky");
    cy.contains("Continuer").click();

    cy.title().should("equal", "standard-client - ProConnect");
    cy.contains('"siret": "33332825000019",');
    cy.contains(
      "https://proconnect.gouv.fr/assurance/certification-dirigeant",
    ).should("not.exist");
  });

  it("should send Kevin to moderation when he asks for a human check", function () {
    cy.login("kevin.salarie@ferme-touche-guillet.fr");

    cy.title().should("include", "Rejoindre une organisation -");
    cy.contains("SIRET de l’organisation que vous représentez").click();
    cy.focused().clear().type("33332825000019");
    cy.getByLabel(
      "Organisation correspondante au SIRET donné : Earl de la touche guillet (EARL)",
    ).click();

    cy.title().should("include", "Certifier votre rattachement -");
    cy.contains("Non, faire vérifier ma demande par l’équipe").click();

    cy.title().should("include", "Rattachement en cours -");
    cy.contains("Demande en cours");
  });

  it("should send Paul to moderation when FranceConnect does not match a gérant", function () {
    cy.login("paul.voisin@yopmail.com");

    cy.title().should("include", "Rejoindre une organisation -");
    cy.contains("SIRET de l’organisation que vous représentez").click();
    cy.focused().clear().type("33332825000019");
    cy.getByLabel(
      "Organisation correspondante au SIRET donné : Earl de la touche guillet (EARL)",
    ).click();

    cy.title().should("include", "Certifier votre rattachement -");
    cy.getByLabel("S’identifier avec FranceConnect").click();

    cy.title().should("include", "Connexion 🎭 FranceConnect 🎭");
    cy.contains("Je suis Ulysse Tosi").click();

    cy.title().should("include", "Rattachement en cours -");
    cy.contains("Demande en cours");
    cy.contains(
      "votre identité FranceConnect ne correspond à aucun dirigeant de cette organisation",
    );
  });
});
