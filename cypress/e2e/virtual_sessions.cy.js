function clearAllState() {
  cy.clearCookies({ log: false });
  cy.clearAllCookies?.({ log: false });
  cy.clearLocalStorage({ log: false });

  cy.window({ log: false }).then((win) => {
    try { win.sessionStorage.clear(); } catch {}
    try {
      if (win.indexedDB?.databases) {
        win.indexedDB.databases().then((dbs) => {
          dbs.forEach((db) => db.name && win.indexedDB.deleteDatabase(db.name));
        })
      }
    } catch {}
  })
}

describe("Single virtual session (one per Cypress run)", () => {
  it("visits and simulates activity", () => {
    clearAllState();
    cy.visit("/", { failOnStatusCode: false });
    cy.document().its("readyState").should("match", /(interactive|complete)/);
    cy.wait(800);
    cy.scrollTo("bottom");
    cy.wait(700);
    cy.scrollTo("top");

    // click one internal link if present
    cy.get("a[href^='/']:visible").then(($links) => {
      if ($links.length) {
        const i = Math.floor(Math.random() * $links.length);
        cy.wrap($links.eq(i)).click({ force: true });
        cy.wait(800);
      }
    })
    clearAllState();
  })
})
