

beforeEach(() => {
    cy.visit('https://example.cypress.io/');
});


describe('Testing of example page',() => {
    before(() => {
    // Runs once before all tests
    cy.log('Runs once before all tests');
    });
    it('visit of https://example.cypress.io/', () => {
        cy.contains('submit').click();
        cy.url().should('include', '/commands/actions');
    })
    it('visit of https://example.cypress.io/', () => {
        cy.contains('submit').click();
        cy.url().should('include', '/commands/actions');
    })
    it('visit of https://example.cypress.io/', () => {
        cy.contains('submit').click();
        cy.url().should('include', '/commands/actions');
    })
    after(() => {
    // Runs once after all tests
        cy.log('Runs once after all tests');
    });

})

describe('Testing of example page', () => {
    it('Visit of https://example.cypress.io/', () => {
        cy.contains('within').click();
        cy.url().should('include', 'commands/querying');
    })
})

describe('Header formatting on example page', () => {
    it('should have correct text and formatting for the main header', () => {
        cy.get('h1').should('have.text', 'Kitchen Sink'); // Check header text
        cy.get('h1').should('have.css', 'font-size', '36px'); // Check font size (adjust as needed)
        cy.get('h1').should('have.css', 'color', 'inherit');
    });
})
