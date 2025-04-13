describe('Authentication success and fail', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login');
  });

  // Checking successful login

  it('should login with success - valid credentials', () => {
    cy.login('admin@example.com', 'kaas');

    cy.url().should('eq', 'http://localhost:5173/');

    // Check if JWT token is set in localStorage
    cy.window()
      .its('localStorage.jwtToken')
      .should('be.a', 'string')
      .and('not.be.empty');
  });

  // Checking false credentials

  it('should not login - wrong email', () => {
    cy.login('test@test.com', 'kaas');
    cy.get('[data-cy=label_input_error]').contains('%%Login failed. Please check credentials.');
  });

  it('should not login - wrong password', () => {
    cy.login('admin@example.com', 'falsePassword');
    cy.get('[data-cy=label_input_error]').contains('%%Login failed. Please check credentials.');
  });

  it('should not login - wrong username and password', () => {
    cy.login('falseEmail@false.com', 'falsePassword');
    cy.get('[data-cy=label_input_error]').contains('%%Login failed. Please check credentials.');
  });

  // Checking invalid inputs

  it('should not login - invalid email format', () => {  
    cy.get('[data-cy=email_input]').clear();
    cy.get('[data-cy=email_input]').type('wrongformattedmail');

    cy.get('[data-cy=password_input]').clear();
    cy.get('[data-cy=password_input]').type('kaas');
    cy.get('[data-cy=submit_btn]').click();
  
    cy.get('[data-cy=email_error]').contains('%%Invalid email');
  });

  it('should not login - empty password', () => {
    cy.get('[data-cy=email_input]').clear();
    cy.get('[data-cy=email_input]').type('admin@example.com');

    cy.get('[data-cy=password_input]').clear();
    cy.get('[data-cy=submit_btn]').click();

    cy.get('[data-cy=password_error]').contains('%%Password cannot be empty');
  });

  // Checking expired token

  it('should log out and display error when JWT token has expired', () => {
    cy.login('admin@example.com', 'kaas');
    
    cy.window().then((win) => {
      win.localStorage.setItem('jwtToken', 'expired-token');
    });

    cy.visit('http://localhost:5173/');

    cy.get('[data-cy=expired_label_error]', { timeout: 10000 })
      .contains('%%Your session has expired. Please log in again.');
  });
})