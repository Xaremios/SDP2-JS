describe('Maintenances list - responsible', () => {
  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
  });

  it('should show the maintenances', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();

    cy.get('[data-cy=maintenance]').should('have.length', 7);
    cy.get('[data-cy=maintenance_date]').eq(0).contains('28/03/2025');
  });

  it('should show all maintenances containing "haas" in machinename', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=false&filterString=haas&status=&page=1&amount=10',
        { fixture: 'maintenances_filter_search.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();

    cy.get('[data-cy=maintenance_search_input]').clear();
    cy.get('[data-cy=maintenance_search_input]').type('haas');

    cy.wait('@getFilteredMaintenances');

    cy.get('[data-cy=maintenance]').should('have.length', 3);
  });

  it('should show all maintenances with status "in progress"', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=false&filterString=&status=IN_PROGRESS&page=1&amount=10',
        { fixture: 'maintenances_filter_status.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=maintenance_status_input]').select('IN_PROGRESS');
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 1);
  });

  it('should show all latest maintenances of each machine', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=true&filterString=&status=&page=1&amount=10',
        { fixture: 'maintenances_filter_machine.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=maintenance_checkbox]').click({ force: true });
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 3);
  });

  it('should show a message when no maintenances are found', () => {
    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.get('[data-cy=maintenance_tab]').click();

    cy.get('[data-cy=maintenance_search_input]').clear();
    cy.get('[data-cy=maintenance_search_input]').type('blablablablablabla');
    cy.get('[data-cy=no_transactions_message]').should('exist');
  });

  it('should navigate to maintenance details when clicking a row', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');
    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('table tbody tr').eq(0).click();
    cy.url().should('include', '/maintenances/3');
  });

  it('should show a loading indicator for a very slow response', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        (req) => {
          req.reply((res) => {
            res.delay = 5000; // in ms
            res.fixture = 'maintenances.json';
          });
        }).as('slowResponse');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=loader]').should('be.visible');
    cy.wait('@slowResponse');
  });

  it('should show an error if the API call fails', () => {
    cy.intercept(
        'GET',
        '/api/sites/1/maintenances*',
        {
          statusCode: 500,
          body: {
            error: 'Internal server error',
          },
        },
    );

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=axios_error_message').should('exist');
  });
})

describe('Maintenances list - technician', () => {
  beforeEach(() => {
    cy.login('technician@example.com', 'kaas');
  });

  it('should show the maintenances', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        { fixture: 'maintenances_technician.json' }
    ).as('getMaintenances');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance]').should('have.length', 10);
    cy.get('[data-cy=maintenance_date]').eq(0).contains('01/05/2025');
  });

  it('should show all maintenances containing "haas" in machinename', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        { fixture: 'maintenances_technician.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/users/me/maintenances?filterLatest=false&filterString=haas&status=&page=1&amount=10',
        { fixture: 'maintenances_technician_search.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_search_input]').clear();
    cy.get('[data-cy=maintenance_search_input]').type('haas');

    cy.wait('@getFilteredMaintenances');

    cy.get('[data-cy=maintenance]').should('have.length', 2);
  });

  it('should show all maintenances with status "in progress"', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        { fixture: 'maintenances_technician.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/users/me/maintenances?filterLatest=false&filterString=&status=IN_PROGRESS&page=1&amount=10',
        { fixture: 'maintenances_technician_status.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_status_input]').select('IN_PROGRESS');
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 1);
  });

  it('should show all latest maintenances of each machine', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        { fixture: 'maintenances_technician.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/users/me/maintenances?filterLatest=true&filterString=&status=&page=1&amount=10',
        { fixture: 'maintenances_technician_machine.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_checkbox]').click({ force: true });
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 9);
  });

  it('should show a message when no maintenances are found', () => {
    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');

    cy.get('[data-cy=maintenance_search_input]').clear();
    cy.get('[data-cy=maintenance_search_input]').type('blablablablablabla');
    cy.get('[data-cy=no_transactions_message]').should('exist');
  });

  it('should navigate to maintenance details when clicking a row', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        { fixture: 'maintenances_technician.json' }
    ).as('getMaintenances');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.wait('@getMaintenances');
    cy.get('table tbody tr').eq(0).click();
    cy.url().should('include', '/maintenances/54');
  });

  it('should show a loading indicator for a very slow response', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        (req) => {
          req.reply((res) => {
            res.delay = 5000; // in ms
            res.fixture = 'maintenances_technician.json';
          });
        }).as('slowResponse');

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');

    cy.get('[data-cy=loader]').should('be.visible');
    cy.wait('@slowResponse');
  });

  it('should show an error if the API call fails', () => {
    cy.intercept(
        'GET',
        '/api/users/me/maintenances*',
        {
          statusCode: 500,
          body: {
            error: 'Internal server error',
          },
        },
    );

    cy.visit('http://localhost:5173/maintenances?page=1&amount=10');
    cy.get('[data-cy=axios_error_message').should('exist');
  });
});

describe('Maintenance detail', () => {
  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
  });

  it('should show the maintenance details', () => {
    cy.intercept(
        'GET',
        '/api/maintenances/3',
        { fixture: 'one_maintenance.json' }
    ).as('getMaintenanceDetails');

    cy.visit('http://localhost:5173/maintenances/3');
    cy.wait('@getMaintenanceDetails');

    cy.get('[data-cy=maintenance_details]').should('exist');
    cy.get('[data-cy=maintenance_details_title]').contains('Maintenance 3');
    cy.get('[data-cy=maintenance_details_date]').contains('28 maart 2025');
    cy.get('[data-cy=maintenance_details_starttime]').contains('11u00');
    cy.get('[data-cy=maintenance_details_endtime]').contains('13u00');
    cy.get('[data-cy=maintenance_details_techn]').contains('James Wilson');
    cy.get('[data-cy=maintenance_details_machine]').contains('MCH-000021');
    cy.get('[data-cy=maintenance_details_remark]').contains('Emergency repair after motor fault');
    cy.get('[data-cy=maintenance_details_reason]').contains('Emergency repair due to fault in motor');
  });
})