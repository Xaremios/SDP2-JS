describe('Add or edit site', () => {

  beforeEach(() => {
    cy.login('admin@example.com', 'kaas');
    cy.visit('http://localhost:5173/sites');
    cy.url().should('include', '/sites'); 
    cy.get('h1').should('exist');
  });

  it('should go back', () => {
    cy.get('[data-cy=site_edit_btn]').eq(0).click();
    cy.get('[data-cy=cancel_edit]').click();
    cy.url().should('include', '/sites');
  });

  it('should show error for invalid name (too short)', () => {
    cy.get('[data-cy=site_add_btn]').eq(0).click();
    cy.get('[data-cy=name_input]').type('A');

    // CORRECT
    cy.get('[data-cy=responsible_combobox]').click();
    cy.get('[data-cy=responsible_option]').eq(0).click();
    cy.get('body').click(0, 0);
    cy.get('[data-cy=street_input]').type('Main Street');
    cy.get('[data-cy=streetnumber_input]').type('123');
    cy.get('[data-cy=box_input]').type('A');
    cy.get('[data-cy=zipcode_input]').type('1000');
    cy.get('[data-cy=city_input]').type('Brussels');
    cy.get('[data-cy=country_input]').type('Belgium');

    // RESULT
    cy.get('[data-cy=confirm_site]').click();
    cy.get('[data-cy=name_input]').parent().find('[data-slot=form-message]')
      .should('contain', 'Username must be at least 2 characters.');
  });

  it('should show error when no responsible is selected', () => {
    cy.get('[data-cy=site_add_btn]').eq(0).click();
    cy.get('[data-cy=responsible_combobox]').click();
    cy.get('body').click(0, 0);

    // CORRECT
    cy.get('[data-cy=name_input]').type('new name');
    cy.get('[data-cy=street_input]').type('Main Street');
    cy.get('[data-cy=streetnumber_input]').type('123');
    cy.get('[data-cy=box_input]').type('A');
    cy.get('[data-cy=zipcode_input]').type('1000');
    cy.get('[data-cy=city_input]').type('Brussels');
    cy.get('[data-cy=country_input]').type('Belgium');

    // RESULT
    cy.get('[data-cy=confirm_site]').click();
    cy.get('[data-cy=responsible_combobox]').parent().find('[data-slot=form-message]')
      .should('contain', 'Please select a responsible');
  });

  it('should show error for required fields left empty', () => {
    cy.get('[data-cy=site_add_btn]').eq(0).click();
    cy.get('[data-cy=confirm_site]').click();

    // CORRECT
    cy.get('[data-cy=name_input]').type('new name');
    cy.get('[data-cy=responsible_combobox]').click();
    cy.get('[data-cy=responsible_option]').eq(0).click();
    cy.get('body').click(0, 0);
    cy.get('[data-cy=box_input]').type('A');
    cy.get('[data-cy=streetnumber_input]').type('123');
    cy.get('[data-cy=zipcode_input]').type('1000');

    // RESULT
    cy.get('[data-cy=confirm_site]').click();

    cy.get('[data-cy=street_input]')
      .parent()
      .find('[data-slot=form-message]')
      .should('contain', 'Required field');

    cy.get('[data-cy=city_input]')
      .parent()
      .find('[data-slot=form-message]')
      .should('contain', 'Required field');

    cy.get('[data-cy=country_input]')
      .parent()
      .find('[data-slot=form-message]')
      .should('contain', 'Required field');
  });

  it('should show error for non-numeric streetnumber or zipcode', () => {
    cy.get('[data-cy=site_add_btn]').eq(0).click();
    cy.get('[data-cy=streetnumber_input]').type('abc');
    cy.get('[data-cy=zipcode_input]').type('xyz');

    // CORRECT
    cy.get('[data-cy=name_input]').type('new name');
    cy.get('[data-cy=responsible_combobox]').click();
    cy.get('[data-cy=responsible_option]').eq(0).click();
    cy.get('body').click(0, 0);
    cy.get('[data-cy=street_input]').type('Main Street');
    cy.get('[data-cy=box_input]').type('A');
    cy.get('[data-cy=city_input]').type('Brussels');
    cy.get('[data-cy=country_input]').type('Belgium');

    // RESULT
    cy.get('[data-cy=confirm_site]').click();

    cy.get('[data-cy=streetnumber_input]')
      .parent()
      .find('[data-slot=form-message]')
      .should('contain', 'Expected number, received nan');

    cy.get('[data-cy=zipcode_input]')
      .parent()
      .find('[data-slot=form-message]')
      .should('contain', 'Expected number, received nan');
  });

  it('should add a site', () => {
    cy.get('[data-cy=site_add_btn]').eq(0).click();

    cy.get('[data-cy=name_input]').type('abcdefg');

    cy.get('[data-cy=responsible_combobox]').click();
    cy.get('[data-cy=responsible_option]').eq(0).click();
    cy.get('body').click(0, 0);

    cy.get('[data-cy=street_input]').type('Main Street');
    cy.get('[data-cy=streetnumber_input]').type('123');
    cy.get('[data-cy=box_input]').type('A');
    cy.get('[data-cy=zipcode_input]').type('1000');
    cy.get('[data-cy=city_input]').type('Brussels');
    cy.get('[data-cy=country_input]').type('Belgium');

    cy.intercept('POST', '/api/sites', (req) => {
      const { id, ...rest } = req.body;
      req.body = { ...rest };
      return req.continue();
    }).as('postSite');

    cy.get('[data-cy=confirm_site]').click();
    cy.wait('@postSite').its('request.body').should('include', { name: 'abcdefg' });
    cy.get('[data-cy=site_name]').last().contains('abcdefg');
  });

  it('should edit a site', () => {
    cy.get('[data-cy=site_edit_btn]').eq(0).click();
    cy.get('[data-cy=name_input]').clear();
    cy.get('[data-cy=name_input]').type('new name');
    cy.get('[data-cy=confirm_site]').click();
    cy.get('[data-cy=site_name]').eq(0).contains('new name');
  });
});