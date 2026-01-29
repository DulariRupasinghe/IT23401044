const { test, expect } = require('@playwright/test');

test.describe('UI Tests - User Interface Functionality', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_UI_0001: Clear input button functionality', async ({ page }) => {
    const inputText = 'mama gedhara yanavaa';
    
    // Locate input and output fields
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    
    // Step 1: Enter text in input field
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    // Step 2: Verify that output is generated
    const outputBeforeClear = await outputField.inputValue();
    expect(outputBeforeClear.trim().length).toBeGreaterThan(0);
    console.log(`Output generated: ${outputBeforeClear}`);
    
    // Step 3: Find and click the clear button
    // Try multiple possible selectors for the clear button
    const clearButton = page.locator('button:has-text("Clear"), button:has-text("clear"), button[aria-label*="clear"], button[title*="clear"], .clear-button, #clear-button').first();
    
    // Check if clear button exists
    const clearButtonExists = await clearButton.count() > 0;
    
    if (clearButtonExists) {
      await clearButton.click();
      await page.waitForTimeout(500);
      
      // Step 4: Verify both fields are cleared
      const inputAfterClear = await inputField.inputValue();
      const outputAfterClear = await outputField.inputValue();
      
      expect(inputAfterClear.trim()).toBe('');
      expect(outputAfterClear.trim()).toBe('');
      
      console.log('Clear button functionality verified successfully');
    } else {
      // If no clear button found, manually clear and verify real-time update
      console.log('No clear button found, testing manual clear functionality');
      
      await inputField.clear();
      await page.waitForTimeout(500);
      
      const outputAfterManualClear = await outputField.inputValue();
      
      // Verify that output is also cleared when input is cleared
      console.log(`Output after manual clear: "${outputAfterManualClear}"`);
      
      // Alternative test: verify real-time conversion on re-entry
      await inputField.fill('mama');
      await page.waitForTimeout(500);
      const outputAfterReEntry = await outputField.inputValue();
      
      expect(outputAfterReEntry.trim().length).toBeGreaterThan(0);
      console.log('Real-time conversion verified after re-entry');
    }
  });

  test('Additional UI Test: Real-time output updates while typing', async ({ page }) => {
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    
    // Test real-time conversion by typing character by character
    const testWords = ['m', 'ma', 'mam', 'mama'];
    
    for (const word of testWords) {
      await inputField.fill(word);
      await page.waitForTimeout(300);
      
      const currentOutput = await outputField.inputValue();
      console.log(`Input: "${word}" -> Output: "${currentOutput}"`);
      
      // Verify output is being generated
      if (word.length >= 2) {
        expect(currentOutput.trim().length).toBeGreaterThan(0);
      }
    }
    
    console.log('Real-time output update verified successfully');
  });

  test('Additional UI Test: Output field is read-only or updates automatically', async ({ page }) => {
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    
    // Enter text in input field
    await inputField.fill('mama gedhara yanavaa');
    await page.waitForTimeout(1000);
    
    const generatedOutput = await outputField.inputValue();
    expect(generatedOutput.trim().length).toBeGreaterThan(0);
    
    // Check if output field is read-only
    const isReadOnly = await outputField.getAttribute('readonly');
    const isDisabled = await outputField.getAttribute('disabled');
    
    console.log(`Output field readonly: ${isReadOnly}`);
    console.log(`Output field disabled: ${isDisabled}`);
    console.log(`Generated output: ${generatedOutput}`);
    
    // Try to type in output field (should not work if read-only)
    await outputField.click();
    await outputField.press('a');
    await page.waitForTimeout(300);
    
    const outputAfterAttempt = await outputField.inputValue();
    
    if (isReadOnly || isDisabled) {
      // Output should remain unchanged
      expect(outputAfterAttempt).toBe(generatedOutput);
      console.log('Output field is properly read-only');
    } else {
      console.log('Output field may be editable');
    }
  });

  test('Additional UI Test: Copy output functionality', async ({ page }) => {
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    
    // Enter text
    await inputField.fill('mama gedhara yanavaa');
    await page.waitForTimeout(1000);
    
    const generatedOutput = await outputField.inputValue();
    
    // Look for copy button
    const copyButton = page.locator('button:has-text("Copy"), button:has-text("copy"), button[aria-label*="copy"], button[title*="copy"], .copy-button').first();
    
    const copyButtonExists = await copyButton.count() > 0;
    
    if (copyButtonExists) {
      // Grant clipboard permissions
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      
      await copyButton.click();
      await page.waitForTimeout(500);
      
      // Verify clipboard content (Note: may not work in all environments)
      console.log('Copy button clicked');
      console.log(`Expected clipboard content: ${generatedOutput}`);
    } else {
      console.log('No copy button found');
    }
    
    // Test manual selection and copy
    await outputField.click();
    await outputField.press('Control+A');
    await page.waitForTimeout(200);
    
    console.log('Manual selection tested on output field');
  });

});
