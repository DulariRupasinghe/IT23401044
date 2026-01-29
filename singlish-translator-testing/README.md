# Singlish to Sinhala Translator - Automated Testing

This project contains automated tests for the Singlish to Sinhala translator application available at [https://www.swifttranslator.com/](https://www.swifttranslator.com/).

## Project Overview

This test suite validates:
- Functional accuracy of Singlish to Sinhala conversion
- UI behavior and usability
- System robustness with various input types
- Handling of edge cases and error conditions

## Test Coverage

- **24 Positive Functional Test Cases**: Validating correct conversions
- **10 Negative Functional Test Cases**: Testing error handling and edge cases
- **1 UI Test Case**: Verifying user interface functionality

Total: **35 automated test cases**

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd singlish-translator-testing
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in headed mode (see browser):
```bash
npm run test:headed
```

### Run specific test file:
```bash
npx playwright test tests/positive-functional.spec.js
```

### Run tests with UI mode (interactive):
```bash
npm run test:ui
```

### Generate HTML report:
```bash
npm run test:report
```

## Project Structure

```
singlish-translator-testing/
├── tests/
│   ├── positive-functional.spec.js  # 24 positive test cases
│   ├── negative-functional.spec.js  # 10 negative test cases
│   └── ui-tests.spec.js             # 1 UI test case
├── test-results/                     # Test execution results
├── playwright-report/                # HTML test reports
├── playwright.config.js              # Playwright configuration
├── package.json                      # Project dependencies
├── Assignment_1_Test_Cases.xlsx      # Test case documentation
└── README.md                         # This file
```

## Test Case Documentation

The `Assignment_1_Test_Cases.xlsx` file contains detailed documentation for all test cases including:
- Test case ID and name
- Input and expected output
- Actual output and status
- Justification and coverage details

## Technologies Used

- **Playwright**: End-to-end testing framework
- **Node.js**: JavaScript runtime
- **Excel**: Test case documentation

## Test Categories Covered

### Input Types:
- Daily language usage
- Greetings/requests/responses
- Word combinations and phrase patterns
- Mixed Singlish + English
- Slang and informal language
- Punctuation and numbers
- Formatting variations

### Grammar Focus:
- Simple, compound, and complex sentences
- Interrogative and imperative forms
- Past, present, and future tense
- Negation patterns
- Plural forms and pronoun variations

### Quality Focus:
- Accuracy validation
- Robustness validation
- Formatting preservation
- Real-time output behavior

## Author

IT3040 - ITPM Assignment 1

## Notes

- The application is designed for standard Singlish-to-Sinhala transliteration
- Chat-style shorthand (e.g., "Thx", "u", "gr8") is not supported
- Refer to the application's Help page for correct Singlish character combinations
