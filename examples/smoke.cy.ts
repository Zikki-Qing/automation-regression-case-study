/**
 * Example Smoke Tests - Critical Path Workflows
 * These tests focus on the most vital functionality of the application to ensure it's "healthy" enough for deeper testing.
 * They are typically executed before more complex and time-consuming regression tests.
 */

describe('Smoke Tests', () => {

  /**
   * Authentication Flow
   * Verifies that the login process is functional, as most other features depend on it.
   */
  it('should allow user login', () => {
    cy.visit('/login');
    cy.get('[data-testid="email-input"]').type('test-user@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-button"]').click();

    // Verify successful login by checking for the workspace URL
    cy.url().should('include', '/workspace');
    // Ensure the navigation menu is visible, confirming the UI loaded correctly
    cy.get('[data-testid="nav-sidebar"]').should('be.visible');
  });

  /**
   * Workspace Accessibility
   * Ensures that the core work area is reachable and basic elements are rendered.
   */
  it('should navigate to the workspace and display basic components', () => {
    // Assuming the user is already logged in or we use a session
    cy.visit('/workspace');

    // Confirm key UI components are visible
    cy.get('[data-testid="transformation-select"]').should('exist');
    cy.get('[data-testid="upload-dataset"]').should('be.visible');
    cy.get('.table-header').should('have.length.at.least', 1);
  });

  /**
   * Logout Functionality
   * Verifies that users can safely exit the application.
   */
  it('should allow user logout', () => {
    cy.visit('/workspace');
    cy.get('[data-testid="user-profile-menu"]').click();
    cy.get('[data-testid="logout-button"]').click();

    // Verify the user is redirected back to the login page
    cy.url().should('include', '/login');
    cy.get('[data-testid="login-button"]').should('be.visible');
  });

});
