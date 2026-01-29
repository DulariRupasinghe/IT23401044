const { test, expect } = require('@playwright/test');

test.describe('Negative Functional Tests - Edge Cases and Error Handling', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('Neg_Fun_0001: Convert joined words without proper spacing', async ({ page }) => {
    const inputText = 'mamagedharayanavaa';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - system doesn't segment joined words
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0002: Handle multiple consecutive spaces', async ({ page }) => {
    const inputText = 'mama     gedhara     yanavaa.';
    const expectedOutput = 'මම ගෙදර යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - system preserves excessive spaces
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0003: Convert sentence with misspelled word', async ({ page }) => {
    const inputText = 'mama iskoollee yanaava.';
    const expectedOutput = 'මම ඉස්කෝලේ යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - misspelling causes incorrect conversion
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0004: Convert phrase with missing word boundaries', async ({ page }) => {
    const inputText = 'matapaankannaoonee';
    const expectedOutput = 'මට පාන් කන්න ඕනේ';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - system cannot identify word boundaries
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0005: Convert word with ambiguous characters', async ({ page }) => {
    const inputText = 'mama pota kiyavanava.';
    const expectedOutput = 'මම පොත කියවනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - ambiguous character mapping
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0006: Handle mixed case input', async ({ page }) => {
    const inputText = 'MAMA GedHAra yAnAVaa.';
    const expectedOutput = 'මම ගෙදර යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test may pass or fail depending on case handling
    // Document the actual behavior
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0007: Convert non-standard word combination', async ({ page }) => {
    const inputText = 'mama blinkavaa dennee.';
    const expectedOutput = 'මම බ්ලින්කවා දෙන්නේ.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test documents that system accepts any phonetic input
    // No validation for non-existent words
    console.log(`Input: ${inputText}`);
    console.log(`Output: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0008: Handle line breaks in input', async ({ page }) => {
    const inputText = 'mama gedhara yanavaa.\noyaa enavadha maath ekka?';
    const expectedOutputPattern = /මම ගෙදර යනවා/;
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // Check if line break is preserved
    const hasLineBreak = actualOutput.includes('\n');
    console.log(`Input has line break: true`);
    console.log(`Output has line break: ${hasLineBreak}`);
    console.log(`Actual output: ${actualOutput}`);
  });

  test('Neg_Fun_0009: Convert sentence with special punctuation', async ({ page }) => {
    const inputText = 'mata oonee... eeka!!!';
    const expectedOutput = 'මට ඕනේ... ඒක!!!';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - multiple punctuation marks are reduced
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

  test('Neg_Fun_0010: Handle extremely long compound word', async ({ page }) => {
    const inputText = 'mamagedharayanaavahaebaeiyimageaththataekakaragannabaeekiyalaeethuvanaathavanam';
    const expectedOutput = 'මම ගෙදර යනවා හැබැයි මගේ අත්තට ඒක කරගන්න බෑ කියලා ඒ තුවනාත වනම්';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    // This test is expected to fail - system cannot segment long joined text
    expect(actualOutput.trim()).not.toBe(expectedOutput);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput.trim()}`);
  });

});
