/**
 * Test Utilities for Singlish to Sinhala Translator Testing
 * 
 * This file contains helper functions that can be used across test files
 * to reduce code duplication and improve maintainability.
 */

/**
 * Get the input field locator
 * @param {Page} page - Playwright page object
 * @returns {Locator} Input field locator
 */
async function getInputField(page) {
  return page.locator(
    'textarea[placeholder*="Singlish"], ' +
    'textarea[placeholder*="singlish"], ' +
    '#singlish-input, ' +
    'textarea'
  ).first();
}

/**
 * Get the output field locator
 * @param {Page} page - Playwright page object
 * @returns {Locator} Output field locator
 */
async function getOutputField(page) {
  return page.locator(
    'textarea[placeholder*="Sinhala"], ' +
    'textarea[placeholder*="sinhala"], ' +
    '#sinhala-output, ' +
    'textarea'
  ).last();
}

/**
 * Perform a translation and get the result
 * @param {Page} page - Playwright page object
 * @param {string} inputText - Text to translate
 * @param {number} waitTime - Time to wait for translation (ms)
 * @returns {Promise<string>} Translated text
 */
async function translateText(page, inputText, waitTime = 1000) {
  const inputField = await getInputField(page);
  await inputField.fill(inputText);
  await page.waitForTimeout(waitTime);
  
  const outputField = await getOutputField(page);
  return await outputField.inputValue();
}

/**
 * Clear both input and output fields
 * @param {Page} page - Playwright page object
 */
async function clearFields(page) {
  const inputField = await getInputField(page);
  await inputField.clear();
  await page.waitForTimeout(500);
}

/**
 * Verify translation matches expected output
 * @param {Page} page - Playwright page object
 * @param {string} input - Input text
 * @param {string} expected - Expected output
 * @param {boolean} strict - Use strict equality (default: true)
 * @returns {Promise<Object>} Result object with actual output and match status
 */
async function verifyTranslation(page, input, expected, strict = true) {
  const actual = await translateText(page, input);
  const actualTrimmed = actual.trim();
  const expectedTrimmed = expected.trim();
  
  const matches = strict 
    ? actualTrimmed === expectedTrimmed
    : actualTrimmed.includes(expectedTrimmed);
  
  return {
    actual: actualTrimmed,
    expected: expectedTrimmed,
    matches,
    input
  };
}

/**
 * Log test result details
 * @param {string} testId - Test case ID
 * @param {Object} result - Result object from verifyTranslation
 */
function logTestResult(testId, result) {
  console.log(`\n${testId}:`);
  console.log(`Input: ${result.input}`);
  console.log(`Expected: ${result.expected}`);
  console.log(`Actual: ${result.actual}`);
  console.log(`Match: ${result.matches ? '✓' : '✗'}`);
}

/**
 * Find and click a button by various selectors
 * @param {Page} page - Playwright page object
 * @param {string} buttonText - Button text or identifier
 * @returns {Promise<boolean>} True if button found and clicked
 */
async function clickButton(page, buttonText) {
  const selectors = [
    `button:has-text("${buttonText}")`,
    `button:has-text("${buttonText.toLowerCase()}")`,
    `button[aria-label*="${buttonText}"]`,
    `button[title*="${buttonText}"]`,
    `.${buttonText.toLowerCase()}-button`,
    `#${buttonText.toLowerCase()}-button`
  ];
  
  for (const selector of selectors) {
    const button = page.locator(selector).first();
    const count = await button.count();
    
    if (count > 0) {
      await button.click();
      return true;
    }
  }
  
  return false;
}

/**
 * Wait for page to be ready
 * @param {Page} page - Playwright page object
 */
async function waitForPageReady(page) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);
}

/**
 * Check if element exists
 * @param {Page} page - Playwright page object
 * @param {string} selector - Element selector
 * @returns {Promise<boolean>} True if element exists
 */
async function elementExists(page, selector) {
  const count = await page.locator(selector).count();
  return count > 0;
}

/**
 * Get all text from multiple elements
 * @param {Page} page - Playwright page object
 * @param {string} selector - Elements selector
 * @returns {Promise<Array<string>>} Array of text content
 */
async function getAllText(page, selector) {
  const elements = await page.locator(selector).all();
  const texts = [];
  
  for (const element of elements) {
    const text = await element.textContent();
    texts.push(text.trim());
  }
  
  return texts;
}

/**
 * Take screenshot with timestamp
 * @param {Page} page - Playwright page object
 * @param {string} name - Screenshot name
 */
async function takeTimestampedScreenshot(page, name) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ 
    path: `screenshots/${name}-${timestamp}.png`,
    fullPage: true 
  });
}

module.exports = {
  getInputField,
  getOutputField,
  translateText,
  clearFields,
  verifyTranslation,
  logTestResult,
  clickButton,
  waitForPageReady,
  elementExists,
  getAllText,
  takeTimestampedScreenshot
};
