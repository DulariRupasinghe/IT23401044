# Quick Start Guide

## For Assignment Submission

### Step 1: Rename Files (IMPORTANT!)
```bash
# Replace XXXXX with your registration number
# Example: IT21012345

# Rename the main folder
mv singlish-translator-testing IT[YOUR_REG_NUMBER]_Assignment_1

# Rename the Excel file
cd IT[YOUR_REG_NUMBER]_Assignment_1
mv Assignment_1_Test_Cases.xlsx IT[YOUR_REG_NUMBER]_Test_Cases.xlsx
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `singlish-translator-testing` or `IT[YOUR_REG_NUMBER]-assignment-1`
3. Description: "Automated testing suite for Singlish to Sinhala translator - IT3040 Assignment 1"
4. **IMPORTANT:** Select **PUBLIC** repository
5. Do NOT check "Initialize with README"
6. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Navigate to your project folder
cd IT[YOUR_REG_NUMBER]_Assignment_1

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Assignment 1 - Automated Testing Suite"

# Add remote (replace with your actual repository URL)
git remote add origin https://github.com/[YOUR_USERNAME]/[YOUR_REPO_NAME].git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Add Repository Link

1. Copy your repository URL from GitHub
2. Open `REPOSITORY_LINK.txt`
3. Paste your repository URL where indicated
4. Save the file
5. Commit and push:
   ```bash
   git add REPOSITORY_LINK.txt
   git commit -m "Add repository link"
   git push
   ```

### Step 5: Verify Repository Access

1. Open your repository URL in an incognito/private browser window
2. Ensure you can see all files without logging in
3. If you can't access it, make sure repository is set to PUBLIC:
   - Go to repository Settings
   - Scroll to "Danger Zone"
   - Click "Change visibility" → Select "Public"

### Step 6: Test the Installation (Optional but Recommended)

```bash
# Clone your repository (to test)
cd ..
git clone [YOUR_REPOSITORY_URL] test-clone
cd test-clone

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run tests
npm test
```

If tests run successfully, your submission is ready! ✅

### Step 7: Prepare Submission Folder

```bash
# Navigate back to your project folder
cd ../IT[YOUR_REG_NUMBER]_Assignment_1

# Create a zip file
# On Windows (using File Explorer):
# - Right-click the folder → Send to → Compressed (zipped) folder

# On Mac:
# - Right-click the folder → Compress

# On Linux:
cd ..
zip -r IT[YOUR_REG_NUMBER]_Assignment_1.zip IT[YOUR_REG_NUMBER]_Assignment_1
```

### Step 8: Submit on CourseWeb

1. Go to CourseWeb
2. Find "Assignment 1 Answer" link
3. Upload your zipped folder: `IT[YOUR_REG_NUMBER]_Assignment_1.zip`
4. Submit before **1st February**

## Common Commands Reference

```bash
# Install everything
npm install
npx playwright install

# Run all tests
npm test

# Run tests and see browser
npm run test:headed

# Run specific test file
npx playwright test tests/positive-functional.spec.js

# Open test UI (interactive)
npm run test:ui

# View test report
npm run test:report

# Debug a specific test
npx playwright test --debug -g "Pos_Fun_0001"
```

## What Should Be in Your Submission

✅ **Required Files:**
1. All test files (`.spec.js`)
2. `package.json` and `playwright.config.js`
3. `Assignment_1_Test_Cases.xlsx` (renamed with your reg number)
4. `README.md`
5. `REPOSITORY_LINK.txt` (with your GitHub URL)
6. `.gitignore`
7. All configuration files

✅ **GitHub Repository:**
- Must be PUBLIC
- Must contain all project files
- Must be accessible without login
- Link must be in `REPOSITORY_LINK.txt`

## Checklist Before Submission

- [ ] Folder renamed with registration number
- [ ] Excel file renamed with registration number
- [ ] GitHub repository created and is PUBLIC
- [ ] All files pushed to GitHub
- [ ] Repository URL added to `REPOSITORY_LINK.txt`
- [ ] Verified repository is accessible in private browser
- [ ] Tests run successfully (`npm test`)
- [ ] All 35 test cases present (24 Pos + 10 Neg + 1 UI)
- [ ] Excel file has no plagiarism (similarity < 10%)
- [ ] Folder zipped with correct name
- [ ] Submitted on CourseWeb before deadline

## Need Help?

1. **Installation Issues:** See `TROUBLESHOOTING.md`
2. **Test Failures:** Run `npm run test:headed` to see what's happening
3. **Git Issues:** Check `REPOSITORY_LINK.txt` for common solutions
4. **General Questions:** See `DOCUMENTATION.md` for detailed info

## Important Reminders

⚠️ **Plagiarism Warning:**
- Excel file will be checked for plagiarism
- Similarity > 10% will result in zero marks
- Do NOT copy test cases from classmates
- Use your own examples and wording

⚠️ **Repository Access:**
- Repository MUST be PUBLIC
- Private repositories will not be evaluated
- Test access before submission

⚠️ **Deadline:**
- Submit before 1st February
- Late submissions may not be accepted

## Success Indicators

✅ Your submission is ready if:
1. Repository is PUBLIC and accessible
2. `npm test` runs all 35 tests
3. Excel file contains your original test cases
4. All files are properly named and organized
5. README.md has clear instructions
6. Zip file created and ready to upload

---

**Good luck with your submission!** 🎓
