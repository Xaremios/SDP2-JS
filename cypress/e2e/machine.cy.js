describe('Machine detail - view', () => {
  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
  });

  it('should show the machine details', () => {
    cy.intercept(
      'GET', 
      '/api/machines/1',
      { fixture: 'machine.json' }
    ).as('getMachine');
  
    cy.intercept(
      'GET', 
      '/api/machines/1/maintenances/lastMaintenance',
      { fixture: 'lastMaintenance.json' }
    ).as('getLastMaintenance');
  
    cy.visit('http://localhost:5173/machines/1');
    cy.wait('@getMachine');
    cy.wait('@getLastMaintenance');
  
    cy.get('[data-cy=machine_name]').contains('Haas VF-4 CNC Milling Machine');
    cy.get('[data-cy=machine_technician]').contains('Technician Technician');
    cy.get('[data-cy=machine_lmdate]').contains('28/03/2025');
    cy.get('[data-cy=machine_start_button]').should('be.enabled');
    cy.get('[data-cy=machine_stop_button]').should('be.disabled');
    cy.get('[data-cy=machine_status_circle]')
      .should('have.class', 'bg-red-500');
    cy.get('[data-cy=machine_img_placeholder]').should('be.visible')
      .and('have.attr', 'src', '../../../src/assets/images/machine-placeholder.jpg'); 
  });
  
  it('should show info and allow navigation to the last maintenance', () => {
    cy.intercept(
      'GET', 
      '/api/machines/1',
      { fixture: 'machine.json' }
    ).as('getMachine');
  
    cy.intercept(
      'GET', 
      '/api/machines/1/maintenances/lastMaintenance',
      { fixture: 'lastMaintenance.json' }
    ).as('getLastMaintenance');
    
    cy.visit('http://localhost:5173/machines/1');
    cy.wait('@getMachine');
    cy.wait('@getLastMaintenance');
    
    cy.get('[data-cy=maintenance_view_button]').click();
    cy.url().should('include', '/maintenances/3');
  });

  let updateMachineData;

  beforeEach(() => {
    cy.fixture('machineUpdate.json').then((data) => {
      updateMachineData = data;
    });
  });

  it('should be able to start a machine', () => {
    let getCount = 0;

    cy.intercept('GET', '/api/machines/1', (req) => {
      getCount += 1;
      if (getCount === 1) {
        req.reply({ fixture: 'machine.json' });
      } else {
        req.reply(updateMachineData);
      }
    }).as('getMachine');

    cy.intercept(
      'GET', 
      '/api/machines/1/maintenances/lastMaintenance', 
      { fixture: 'lastMaintenance.json' }
    ).as('getLastMaintenance');

    cy.intercept(
      'PUT', 
      '/api/machines/1', 
      (req) => {
      req.reply({ statusCode: 200, body: updateMachineData });
    }).as('putMachine');

    cy.visit('http://localhost:5173/machines/1');
    cy.wait('@getMachine');
    cy.wait('@getLastMaintenance');

    cy.get('[data-cy=machine_start_button]').click();
    cy.wait('@putMachine');
    cy.wait('@getMachine');
  });
});
