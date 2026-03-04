/**
 * Example End-to-End (E2E) Regression Tests
 * This file demonstrates the testing structure for core data transformations using Cypress:
 * Pivot, Unpivot, Regex Filter, and Drop Columns.
 */

describe('Data Transformation Regression Tests', () => {

  // Before each test, navigate to the data transformation workspace
  beforeEach(() => {
    // In a real scenario, this would be your application's URL
    cy.visit('/workspace');
  });

  /**
   * Pivot Transformation Test
   * Verifies that row values are correctly transformed into column headers.
   */
  it('should correctly apply Pivot transformation', () => {
    // 1. Upload a sample dataset with Row and Value columns
    cy.get('[data-testid="upload-dataset"]').click();
    // ... simulate file upload ...

    // 2. Select the "Pivot" transformation from the menu
    cy.get('[data-testid="transformation-select"]').select('pivot');

    // 3. Configure Pivot: Rows as "Category", Values as "Amount"
    cy.get('[data-testid="pivot-rows"]').select('Category');
    cy.get('[data-testid="pivot-values"]').select('Amount');

    // 4. Click Apply
    cy.get('[data-testid="apply-button"]').click();

    // 5. Assertion: Check if new columns for each Category are created
    cy.get('.table-header').should(($headers) => {
      const texts = $headers.map((i, el) => Cypress.$(el).text()).get();
      expect(texts).to.include('Category_A');
      expect(texts).to.include('Category_B');
    });
    
    // Check for correct data values in the newly pivoted table
    cy.get('.table-cell').first().should('not.be.empty');
  });

  /**
   * Unpivot Transformation Test
   * Ensures column headers are correctly flattened into row values.
   */
  it('should correctly apply Unpivot transformation', () => {
    // 1. Prepare dataset with multiple columns (e.g., Q1, Q2, Q3)
    // 2. Apply Unpivot on selected columns
    cy.get('[data-testid="transformation-select"]').select('unpivot');
    cy.get('[data-testid="unpivot-column-Q1"]').check();
    cy.get('[data-testid="unpivot-column-Q2"]').check();

    cy.get('[data-testid="apply-button"]').click();

    // 3. Assertion: Verify the table now has "Attribute" and "Value" rows instead of columns
    cy.get('.table-header').should(($headers) => {
      const texts = $headers.map((i, el) => Cypress.$(el).text()).get();
      expect(texts).to.include('Attribute');
      expect(texts).to.include('Value');
      expect(texts).to.not.include('Q1');
    });
  });

  /**
   * Regex Filter Transformation Test
   * Tests complex pattern matching and edge cases.
   */
  it('should filter data using Regex pattern', () => {
    // 1. Select "Regex Filter"
    cy.get('[data-testid="transformation-select"]').select('regex-filter');

    // 2. Enter a pattern (e.g., filter for emails)
    const emailPattern = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';
    cy.get('[data-testid="regex-input"]').type(emailPattern);

    cy.get('[data-testid="apply-button"]').click();

    // 3. Assertion: Ensure only rows matching the regex remain
    // Assuming our test dataset had 5 emails out of 10 rows
    cy.get('.data-row').should('have.length', 5);
  });

  /**
   * Drop Columns Transformation Test
   * Confirms that specified columns are removed correctly.
   */
  it('should drop specified columns', () => {
    // 1. Initial column count
    cy.get('.table-header').its('length').then((initialCount) => {
      
      // 2. Select columns to drop
      cy.get('[data-testid="transformation-select"]').select('drop-columns');
      cy.get('[data-testid="drop-column-id"]').check();

      cy.get('[data-testid="apply-button"]').click();

      // 3. Assertion: Verify column count is reduced by 1
      cy.get('.table-header').should('have.length', initialCount - 1);
      
      // Ensure "id" column is no longer present
      cy.get('.table-header').each(($el) => {
        expect($el.text()).to.not.equal('id');
      });
    });
  });

});
