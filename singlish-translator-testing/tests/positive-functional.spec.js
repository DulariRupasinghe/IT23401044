const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Singlish to Sinhala Conversion', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('Pos_Fun_0001: Convert simple present tense sentence', async ({ page }) => {
    const inputText = 'mama iskoolee yanavaa.';
    const expectedOutput = 'මම ඉස්කෝලේ යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0002: Convert compound sentence with two clauses', async ({ page }) => {
    const inputText = 'mama kaeema kanavaa saha TV balanava.';
    const expectedOutput = 'මම කෑම කනවා සහ ටීවී බලනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0003: Convert complex sentence with condition', async ({ page }) => {
    const inputText = 'vaessa unavoth api yanavaa.';
    const expectedOutput = 'වැස්ස උනොත් අපි යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0004: Convert question with interrogative word', async ({ page }) => {
    const inputText = 'oyaa kavadhdha enavaa?';
    const expectedOutput = 'ඔයා කවද්ද එනවා?';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0005: Convert command form sentence', async ({ page }) => {
    const inputText = 'mage potha denna.';
    const expectedOutput = 'මගේ පොත දෙන්න.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0006: Convert affirmative statement', async ({ page }) => {
    const inputText = 'mama eeka hariyata karanavaa.';
    const expectedOutput = 'මම ඒක හරියට කරනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0007: Convert negative statement with negation', async ({ page }) => {
    const inputText = 'mama heta ennee naehae.';
    const expectedOutput = 'මම හෙට එන්නේ නෑ.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0008: Convert traditional greeting', async ({ page }) => {
    const inputText = 'suba udhaeesanak!';
    const expectedOutput = 'සුබ උදෑසනක්!';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0009: Convert polite request with karuNaakaralaa', async ({ page }) => {
    const inputText = 'karuNaakaralaa eeka dhenna.';
    const expectedOutput = 'කරුණාකරලා ඒක දෙන්න.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0010: Convert affirmative response', async ({ page }) => {
    const inputText = 'ov, mama karannam.';
    const expectedOutput = 'ඔව්, මම කරන්නම්.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0011: Convert informal casual command', async ({ page }) => {
    const inputText = 'eeyi, eeka dhiyan.';
    const expectedOutput = 'ඒයි, ඒක දියන්.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0012: Convert common multi-word phrase', async ({ page }) => {
    const inputText = 'mata poddak inna oonee.';
    const expectedOutput = 'මට පොඩ්ඩක් ඉන්න ඕනේ.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0013: Convert repeated word expression', async ({ page }) => {
    const inputText = 'hari hari, eeka hodhai.';
    const expectedOutput = 'හරි හරි, ඒක හොඳයි.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0014: Convert past tense sentence', async ({ page }) => {
    const inputText = 'mama iiyee gedhara giyaa.';
    const expectedOutput = 'මම ඊයේ ගෙදර ගියා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0015: Convert future tense sentence', async ({ page }) => {
    const inputText = 'api iiLaGa enavaa.';
    const expectedOutput = 'අපි ඉල්ලඟ එනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0016: Convert plural subject sentence', async ({ page }) => {
    const inputText = 'oyaalaa kavadhdha enavaa?';
    const expectedOutput = 'ඔයාලා කවද්ද එනවා?';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0017: Convert sentence with English brand terms', async ({ page }) => {
    const inputText = 'mata WhatsApp message ekak evanna.';
    const expectedOutput = 'මට WhatsApp message එකක් එවන්න.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0018: Convert sentence containing place name', async ({ page }) => {
    const inputText = 'mama Colombo yanavaa.';
    const expectedOutput = 'මම Colombo යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0019: Convert sentence with abbreviation', async ({ page }) => {
    const inputText = 'mage NIC eka denna.';
    const expectedOutput = 'මගේ NIC එක දෙන්න.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0020: Convert sentence with punctuation', async ({ page }) => {
    const inputText = 'mama yannee namudh?';
    const expectedOutput = 'මම යන්නේ නමුද්?';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0021: Convert sentence with currency', async ({ page }) => {
    const inputText = 'meeken Rs. 500k denna.';
    const expectedOutput = 'මේකෙන් Rs. 500ක් දෙන්න.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0022: Convert sentence with time format', async ({ page }) => {
    const inputText = 'mama 9.30 AM enavaa.';
    const expectedOutput = 'මම 9.30 AM එනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0023: Convert medium length compound sentence', async ({ page }) => {
    const inputText = 'mama paasal yanavaa bath ganna, haebaeyi mage gedhara bath naehae, eenan api kade yanavaa.';
    const expectedOutput = 'මම පාසල් යනවා බත් ගන්න, හැබැයි මගේ ගෙදර බත් නෑ, ඒනන් අපි කඩේ යනවා.';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

  test('Pos_Fun_0024: Convert colloquial expression', async ({ page }) => {
    const inputText = 'ela machan, kohomadha vaede?';
    const expectedOutput = 'එල මචන්, කොහොමද වැඩේ?';
    
    const inputField = page.locator('textarea[placeholder*="Singlish"], textarea[placeholder*="singlish"], #singlish-input, textarea').first();
    await inputField.fill(inputText);
    await page.waitForTimeout(1000);
    
    const outputField = page.locator('textarea[placeholder*="Sinhala"], textarea[placeholder*="sinhala"], #sinhala-output, textarea').last();
    const actualOutput = await outputField.inputValue();
    
    expect(actualOutput.trim()).toBe(expectedOutput);
  });

});
