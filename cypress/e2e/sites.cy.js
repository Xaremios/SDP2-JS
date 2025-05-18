import mockSites from '../fixtures/sites.json';

describe('Sites list', () => {

  beforeEach(() => {
    cy.login('manager@example.com', 'kaas');
  });

  it('should show the sites', () => {
    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=&page=1&amount=10', 
      { fixture: 'sites.json' },
    ).as('getSites');

    cy.visit('http://localhost:5173/sites');
    cy.wait('@getSites');

    cy.get('[data-cy=site]').should('have.length', 2);
    cy.get('[data-cy=site_name]').eq(0).contains('Audi Brussels');
  });

  it('should show all sites containing "test" in name', () => {
    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=&page=1&amount=10', 
      { fixture: 'sites.json' },
    ).as('getSites');

    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=test&page=1&amount=10', 
      { fixture: 'sites_filter_search.json' },
    ).as('getFilteredSites');

    cy.visit('http://localhost:5173/sites');
    cy.wait('@getSites');
    cy.get('[data-cy=site_search_input]').type('test');
    cy.wait('@getFilteredSites');
    cy.get('[data-cy=site]').should('have.length',1);
  });

  it('should show a message when no sites are found', () => {
    cy.visit('http://localhost:5173/sites');

    cy.get('[data-cy=site_search_input]').type('xyz');
    cy.get('[data-cy=no_transactions_message]').should('exist');
  });

  it('should navigate to site details when clicking a row', () => {
    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=&page=1&amount=10', 
      { fixture: 'sites.json' },
    ).as('getSites');

    cy.visit('http://localhost:5173/sites');
    cy.wait('@getSites');
    
    cy.get('table tbody tr').eq(0).click();
    cy.url().should('include', '/sites/1');
  });

  it('should have an "Add site" button that navigates to the create form', () => {
    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=&page=1&amount=10', 
      { fixture: 'sites.json' },
    ).as('getSites');

    cy.visit('http://localhost:5173/sites');
    cy.wait('@getSites');
    
    cy.get('a[href="/sites/new"]').should('exist').click();
    cy.url().should('include', '/sites/new');
  });

  it('should filter active sites when toggle is switched', () => {
    cy.intercept(
      'GET', 
      '/api/sites?filterActive=true&filterString=&page=1&amount=10', 
      { fixture: 'sites.json' },
    ).as('getSites');

    cy.visit('http://localhost:5173/sites');
    cy.wait('@getSites');
    
    cy.get('table tbody tr').should('have.length', 2);
    cy.get('button[role="switch"]').click();
    
    cy.get('table tbody tr').should('have.length', 1);
  });

  it('should show a loading indicator for a very slow response', () => {
    cy.intercept(
      'GET',
      '/api/sites?filterActive=true&filterString=&page=1&amount=10',
      (req) => {
        req.on('response', (res) => {
          res.setDelay(1000);
        });
      },
    ).as('slowResponse');

    cy.visit('http://localhost:5173/sites');
    cy.get('[data-cy=loader]').should('be.visible');
    cy.wait('@slowResponse');
    cy.get('[data-cy=loader]').should('not.exist');
  });
  
  it('should show an error if the API call fails', () => {
    cy.intercept(
      'GET',
      '/api/sites?filterActive=true&filterString=&page=1&amount=10',
      {
        statusCode: 500,
        body: {
          error: 'Internal server error',
        },
      },
    );
    cy.visit('http://localhost:5173/sites');
    cy.get('[data-cy=axios_error_message').should('exist');
  });
})