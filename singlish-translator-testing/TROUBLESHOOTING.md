# Troubleshooting Guide

## Common Issues and Solutions

### Issue 1: Playwright Installation Fails

**Problem:** `npm install` fails or Playwright browsers don't install

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules if exists
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Install browsers separately
npx playwright install chromium
```

### Issue 2: Tests Can't Find Elements

**Problem:** Tests fail with "Element not found" errors

**Solution:**
The website might have different selectors. Update the locators in test files:

```javascript
// Current locator (generic)
const inputField = page.locator('textarea').first();

// Try more specific selectors by inspecting the website:
// - Right-click on the input field -> Inspect
// - Look for id, class, or placeholder attributes
// - Update the locator accordingly

// Examples:
const inputField = page.locator('#input-field-id');
const inputField = page.locator('.input-class-name');
const inputField = page.locator('textarea[name="singlish"]');
```

### Issue 3: Tests Timeout

**Problem:** Tests fail with timeout errors

**Solution:**
```javascript
// Increase timeout in playwright.config.js
timeout: 60 * 1000, // 60 seconds

// Or in individual tests
test('test name', async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
  // ... test code
});
```

### Issue 4: Output Doesn't Match Expected

**Problem:** Tests fail because actual output differs from expected

**Solution:**
1. Run test in headed mode to see what's happening:
   ```bash
   npm run test:headed
   ```

2. Check the console output for actual vs expected values

3. Verify Sinhala character encoding in the website

4. Update expected outputs in test files if needed

### Issue 5: Network Issues

**Problem:** Page doesn't load or loads slowly

**Solution:**
```javascript
// In playwright.config.js, increase timeouts
use: {
  actionTimeout: 30000,
  navigationTimeout: 30000,
}

// Or wait for network to be idle
await page.goto('/', { waitUntil: 'networkidle' });
```

### Issue 6: Git Push Fails

**Problem:** Cannot push to GitHub

**Solution:**
```bash
# Check remote URL
git remote -v

# If wrong, update it
git remote set-url origin [YOUR_CORRECT_URL]

# If authentication fails, use personal access token
# Go to GitHub Settings -> Developer settings -> Personal access tokens
# Generate new token with repo permissions
# Use token as password when pushing
```

### Issue 7: Tests Pass Locally but Fail in CI/CD

**Problem:** Tests work on your machine but fail on GitHub Actions

**Solution:**
- Ensure all dependencies are in package.json
- Check browser compatibility
- Verify network access in CI environment
- Add retry logic for flaky tests

## Debugging Tips

### 1. Run Single Test
```bash
npx playwright test tests/positive-functional.spec.js -g "Pos_Fun_0001"
```

### 2. Use Debug Mode
```bash
npm run test:debug
```

### 3. Take Screenshots
```javascript
await page.screenshot({ path: 'debug-screenshot.png' });
```

### 4. Console Logs
```javascript
page.on('console', msg => console.log('PAGE LOG:', msg.text()));
```

### 5. Slow Down Execution
```javascript
// In test
await page.waitForTimeout(2000); // Wait 2 seconds
```

## Website-Specific Notes

### Checking if Website Structure Changed

1. Visit https://www.swifttranslator.com/
2. Open Developer Tools (F12)
3. Inspect the input and output textareas
4. Verify selectors match those in test files
5. Update test files if structure changed

### Real-Time Conversion

The website should convert text automatically as you type. If tests fail:
- Check if there's a delay in conversion
- Increase `waitForTimeout` values
- Verify output field updates without clicking a button

## Getting Help

If you're still stuck:

1. Check Playwright documentation: https://playwright.dev/
2. Review test execution reports in `playwright-report/`
3. Check browser console for JavaScript errors
4. Verify website is accessible and functioning normally
5. Review error messages carefully - they usually indicate the issue

## Performance Optimization

To make tests run faster:

```javascript
// playwright.config.js
use: {
  headless: true, // Run without UI
  video: 'off',   // Don't record video
  screenshot: 'only-on-failure', // Only screenshot failures
}
```

## Test Maintenance

When tests need updates:

1. Identify failing tests from reports
2. Check if website changed
3. Update selectors or expected outputs
4. Re-run tests to verify fixes
5. Commit and push changes

```bash
git add .
git commit -m "Fix: Updated test selectors for website changes"
git push
```
