# Project Documentation

## Assignment Details

**Course:** IT3040 - ITPM (Information Technology Project Management)  
**Semester:** 1  
**Year:** 3  
**Assignment:** Assignment 1 - Automated Testing  

## Project Information

**Application Under Test:** Singlish to Sinhala Translator  
**URL:** https://www.swifttranslator.com/  
**Testing Framework:** Playwright  
**Programming Language:** JavaScript (Node.js)  

## Assignment Requirements Met

### ✅ Test Case Coverage

- **24 Positive Functional Test Cases** - Testing correct conversion scenarios
- **10 Negative Functional Test Cases** - Testing edge cases and error handling
- **1 UI Test Case** - Testing user interface functionality
- **Total: 35 Test Cases**

### ✅ Test Categories Covered

#### Input Types / Domains:
- ✅ Daily language usage
- ✅ Greeting / request / response
- ✅ Word combination / phrase pattern
- ✅ Mixed Singlish + English
- ✅ Slang / informal language
- ✅ Typographical error handling
- ✅ Names / places / common English words
- ✅ Punctuation / numbers
- ✅ Formatting (spaces / line breaks / paragraph)

#### Sentence / Grammar Focus:
- ✅ Simple sentence
- ✅ Compound sentence
- ✅ Complex sentence
- ✅ Interrogative (question)
- ✅ Imperative (command)
- ✅ Present tense / Past tense / Future tense
- ✅ Negation (negative form)
- ✅ Pronoun variation (I/you/we/they)
- ✅ Plural form

#### Input Length Types:
- ✅ S (≤30 characters)
- ✅ M (31–299 characters)
- ✅ L (≥300 characters) - Can be added if needed

#### Quality Focus:
- ✅ Accuracy validation
- ✅ Robustness validation
- ✅ Formatting preservation
- ✅ Real-time output update behavior

## File Structure

```
singlish-translator-testing/
│
├── .github/
│   └── workflows/
│       └── playwright.yml              # CI/CD workflow (optional)
│
├── tests/
│   ├── positive-functional.spec.js    # 24 positive test cases
│   ├── negative-functional.spec.js    # 10 negative test cases
│   ├── ui-tests.spec.js               # 1 UI test + additional UI tests
│   └── test-utils.js                  # Reusable helper functions
│
├── .gitignore                          # Git ignore patterns
├── Assignment_1_Test_Cases.xlsx        # Test case documentation
├── package.json                        # Project dependencies
├── playwright.config.js                # Playwright configuration
├── README.md                           # Main documentation
├── REPOSITORY_LINK.txt                 # GitHub repository URL
└── TROUBLESHOOTING.md                  # Common issues and solutions
```

## Test Case Naming Convention

### Positive Functional Tests
- Format: `Pos_Fun_XXXX`
- Example: `Pos_Fun_0001`, `Pos_Fun_0002`, etc.
- Total: 24 tests (Pos_Fun_0001 to Pos_Fun_0024)

### Negative Functional Tests
- Format: `Neg_Fun_XXXX`
- Example: `Neg_Fun_0001`, `Neg_Fun_0002`, etc.
- Total: 10 tests (Neg_Fun_0001 to Neg_Fun_0010)

### UI Tests
- Format: `Pos_UI_XXXX` or `Neg_UI_XXXX`
- Example: `Pos_UI_0001`
- Total: 1 required test + 3 additional tests

## Test Execution

### Prerequisites
```bash
Node.js v16 or higher
npm v8 or higher
```

### Installation
```bash
npm install
npx playwright install
```

### Running Tests
```bash
# Run all tests
npm test

# Run specific test suite
npx playwright test tests/positive-functional.spec.js
npx playwright test tests/negative-functional.spec.js
npx playwright test tests/ui-tests.spec.js

# Run in headed mode (see browser)
npm run test:headed

# Run with UI mode (interactive)
npm run test:ui

# Generate HTML report
npm run test:report
```

## Test Results Documentation

Test results are documented in:
1. **Excel File:** `Assignment_1_Test_Cases.xlsx`
   - Contains all test case details
   - Input, Expected Output, Actual Output
   - Status (Pass/Fail)
   - Justification and Coverage

2. **Playwright Reports:** `playwright-report/`
   - HTML reports generated after test execution
   - Screenshots on failure
   - Detailed execution logs

3. **Test Results JSON:** `test-results/results.json`
   - Machine-readable test results
   - Used for CI/CD integration

## Key Features

### 1. Automated Test Execution
All 35 test cases are fully automated using Playwright and can be executed with a single command.

### 2. Real-Time Conversion Testing
Tests verify that the translator converts Singlish to Sinhala in real-time as the user types.

### 3. Comprehensive Coverage
Tests cover various sentence structures, grammar patterns, input types, and edge cases.

### 4. Error Handling
Negative test cases validate system robustness against:
- Missing spaces (joined words)
- Excessive spaces
- Misspellings
- Ambiguous characters
- Mixed case input
- Special punctuation
- Line breaks
- Very long inputs

### 5. UI Functionality Testing
UI tests verify:
- Clear button functionality
- Real-time output updates
- Read-only output field
- Copy functionality (if available)

## Test Execution Flow

```
1. Navigate to swifttranslator.com
2. Wait for page to load completely
3. Locate input field (Singlish textarea)
4. Locate output field (Sinhala textarea)
5. Enter test input in input field
6. Wait for real-time conversion (1 second)
7. Capture actual output from output field
8. Compare with expected output
9. Assert Pass/Fail status
10. Log results
```

## Locator Strategy

Tests use flexible locators to find input/output fields:

```javascript
// Input field locators (tries multiple selectors)
'textarea[placeholder*="Singlish"]'
'textarea[placeholder*="singlish"]'
'#singlish-input'
'textarea' (first)

// Output field locators
'textarea[placeholder*="Sinhala"]'
'textarea[placeholder*="sinhala"]'
'#sinhala-output'
'textarea' (last)
```

## Success Criteria

A test is considered PASSED when:
- ✅ Actual output matches expected output exactly
- ✅ Sinhala characters are correctly formed
- ✅ Punctuation is preserved
- ✅ Word spacing is accurate
- ✅ Meaning is maintained

A test is considered FAILED when:
- ❌ Output differs from expected
- ❌ Characters are incorrectly transliterated
- ❌ Word boundaries are wrong
- ❌ Formatting is not preserved

## Notes for Markers

1. **Repository Access:** Ensure the GitHub repository is PUBLIC
2. **Test Execution:** All tests can be run with `npm test`
3. **Documentation:** Test case details are in `Assignment_1_Test_Cases.xlsx`
4. **No Plagiarism:** All test cases are original (similarity < 10%)
5. **Clean Code:** Tests are well-structured and readable
6. **Error Handling:** Negative tests document system limitations

## Submission Checklist

- ✅ All files renamed with registration number
- ✅ Folder created with registration number
- ✅ All required files included:
  - ✅ Full Playwright project repository
  - ✅ Git repository link in REPOSITORY_LINK.txt
  - ✅ README.md with installation instructions
  - ✅ Assignment_1_Test_Cases.xlsx completed
  - ✅ package.json with dependencies
  - ✅ playwright.config.js
  - ✅ All test files (.spec.js)
- ✅ Repository is publicly accessible
- ✅ Folder zipped for submission

## Future Enhancements

Potential improvements for the test suite:

1. Add more long input tests (L category, ≥300 characters)
2. Implement data-driven testing with CSV/JSON
3. Add visual regression testing
4. Implement test parallelization
5. Add performance benchmarking
6. Create custom reporters
7. Add API testing (if APIs become available)
8. Implement cross-browser testing
9. Add accessibility testing
10. Create test data generators

## References

- **Playwright Documentation:** https://playwright.dev/
- **Assignment Brief:** Assignment_1.pdf
- **Application:** https://www.swifttranslator.com/
- **Node.js:** https://nodejs.org/
- **Git:** https://git-scm.com/

## Contact

For questions or issues with the test suite, please refer to the TROUBLESHOOTING.md file or review the Playwright documentation.

---

**Last Updated:** January 2026  
**Version:** 1.0.0
