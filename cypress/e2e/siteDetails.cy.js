import MACHINE_DATA from '../../src/api/mock_data';

describe('Site Details Page', () => {
    const SITE_ID = 1;
    const SITE_API_PATH = `/api/sites/${SITE_ID}`;
    const SITE_PAGE_PATH = `/sites/${SITE_ID}`;

    beforeEach(() => {
        cy.login('admin@example.com', 'kaas');

        cy.intercept('GET', SITE_API_PATH, {fixture: 'siteDetails.json'}).as('getSiteDetails');

        // cy.intercept('GET', '/api/machines*', { fixture: 'machinesList.json' }).as('getMachines'); // If using API instead of mock data

        cy.visit(`http://localhost:5173${SITE_PAGE_PATH}`);

        cy.wait('@getSiteDetails');
        // cy.wait('@getMachines'); // Wait for machines if using API instead of mock data
    });

    context('Loading and display data', () => {
        it('should display loading indicator initially', () => {
            cy.intercept('GET', SITE_API_PATH, {delay: 500, fixture: 'siteDetails.json'}).as('getSiteDetailsDelayed');
            cy.visit(`http://localhost:5173${SITE_PAGE_PATH}`);
            cy.get('[data-cy=loader]').should('be.visible');
            cy.wait('@getSiteDetailsDelayed');
            cy.get('[data-cy=loader]').should('not.exist');
        });

        it('should display site details correctly after loading', () => {
            cy.fixture('siteDetails.json').then((site) => {
                cy.get('h2').should('contain', site.name);
                cy.get('[data-cy=site-address]').should('contain', site.street);
                cy.get('[data-cy=site-address]').should('contain', site.streetnumber);
                cy.get('[data-cy=site-address]').should('contain', site.box);
                cy.get('[data-cy=site-address]').should('contain', site.zipcode);
                cy.get('[data-cy=site-address]').should('contain', site.city);
                cy.get('[data-cy=responsible-heading]').should('be.visible');
                cy.contains(`${site.responsible.firstname} ${site.responsible.lastname}`).should('be.visible');
                cy.get('[data-cy=site-image]').should('be.visible');
                cy.get('[data-cy=consult-maintenance-button]').should('be.visible');
            });
        });

        it('should display the machines table', () => {
            cy.get('[data-cy=machines-table]').should('be.visible');
        });
    });

    context('Navigation', () => {
        it('should navigate back when "Go back" button is clicked', () => {
            // Visit another page first to have a history
            cy.visit('http://localhost:5173/');
            cy.visit(`http://localhost:5173${SITE_PAGE_PATH}`);
            cy.wait('@getSiteDetails');

            cy.get('[data-cy=go-back-button]').click();
            cy.url().should('eq', 'http://localhost:5173/');
        });

        it('should navigate to the edit page when edit button is clicked', () => {
            cy.get('[data-cy=edit-site-button]').should('have.attr', 'href', `/sites/${SITE_ID}/edit`);
            cy.get('[data-cy=edit-site-button]').click();
            cy.url().should('include', `/sites/${SITE_ID}/edit`);
        });

        it('should navigate to machine details when a machine row is clicked', () => {
            const firstMachineId = MACHINE_DATA[0].id;
            cy.get('[data-cy=machines-table-body]').find('tr').first().click();
            cy.url().should('include', `/machines/${firstMachineId}`);
        });
    });

    context('Machine table filtering and searching', () => {
        it('should filter machines by "Active" switch', () => {
            const runningMachinesCount = MACHINE_DATA.filter(m => m.status === 'running').length;
            const nonRunningMachinesCount = MACHINE_DATA.length - runningMachinesCount;

            cy.get('[data-cy=active-switch]').should('have.attr', 'data-state', 'checked');
            cy.get('[data-cy=machines-table-body]').find('tr').should('have.length', runningMachinesCount);

            cy.get('[data-cy=active-switch]').click({force: true});
            cy.get('[data-cy=active-switch]').should('have.attr', 'data-state', 'unchecked');
            cy.get('[data-cy=machines-table-body]').find('tr').should('have.length', nonRunningMachinesCount);

            cy.get('[data-cy=active-switch]').click({force: true});
            cy.get('[data-cy=active-switch]').should('have.attr', 'data-state', 'checked');
            cy.get('[data-cy=machines-table-body]').find('tr').should('have.length', runningMachinesCount);
        });

        it('should filter machines by search input', () => {
            const searchTerm = MACHINE_DATA[0].name;

            cy.get('[data-cy=search-input]').type(searchTerm);
            cy.get('[data-cy=machines-table-body]').find('tr').first().should('contain', searchTerm);

            cy.get('[data-cy=search-input]').clear();
        });

        it('should filter machines by production status dropdown', () => {
            const statusToSelect = 'healthy';
            const expectedCount = MACHINE_DATA.filter(m => m.productionstatus === statusToSelect).length;

            cy.get('[data-cy=status-filter-select]').select(statusToSelect);
            if (expectedCount > 0) {
                cy.get('[data-cy=machines-table-body]').find('tr').first().should('contain', statusToSelect);
            }

            cy.get('[data-cy=status-filter-select]').select('all');
        });
    });
});