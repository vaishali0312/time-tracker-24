# Publishing TimeTracker24 to GitHub

This guide will help you publish your TimeTracker24 project to your GitHub repository.

## Prerequisites

1. **Git installed** on your local machine
   - Check: `git --version`
   - Install: https://git-scm.com/downloads

2. **GitHub account** with repository created
   - Repository URL: https://github.com/vaishali0312/time-tracker-24.git

3. **GitHub authentication** configured
   - Personal Access Token (PAT) recommended
   - Or SSH key configured

## Step 1: Download Your Project from Mocha

1. In the Mocha web interface, locate the download/export option
2. Download the entire project as a ZIP file
3. Extract the ZIP file to a folder on your computer (e.g., `~/Projects/time-tracker-24`)

## Step 2: Initialize Git Repository

Open your terminal/command prompt and navigate to the project folder:

```bash
cd ~/Projects/time-tracker-24  # Update path to your location
```

### Create .gitignore File

First, rename the gitignore template file:

```bash
# Rename gitignore.txt to .gitignore
mv gitignore.txt .gitignore

# Verify it was created
ls -la | grep gitignore
```

Or manually create `.gitignore` file with this content:

```
# Dependencies
node_modules/

# Production
/dist
/build

# Environment variables
.env
.env.*

# Logs
*.log

# Editor files
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Cloudflare
.wrangler/

# Database
*.db
*.db-journal

# Mocha
.mocha/
```

Initialize the Git repository:

```bash
# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: TimeTracker24 app with full features

- Authentication with Mocha/Google OAuth
- Activity tracking with categories
- Dashboard with date picker
- Analytics with interactive charts
- Mobile responsive design
- Beautiful UI with animations"
```

## Step 3: Connect to GitHub Repository

Add your GitHub repository as the remote origin:

```bash
git remote add origin https://github.com/vaishali0312/time-tracker-24.git
```

Verify the remote was added:

```bash
git remote -v
```

You should see:
```
origin  https://github.com/vaishali0312/time-tracker-24.git (fetch)
origin  https://github.com/vaishali0312/time-tracker-24.git (push)
```

## Step 4: Push to GitHub

### Option A: Using HTTPS with Personal Access Token

1. Create a Personal Access Token (if you haven't already):
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token (classic)"
   - Select scopes: `repo` (full control)
   - Generate and copy the token

2. Push to GitHub:

```bash
# Set the main branch
git branch -M main

# Push to GitHub (you'll be prompted for username and token)
git push -u origin main
```

When prompted:
- **Username**: vaishali0312
- **Password**: [Paste your Personal Access Token]

### Option B: Using SSH Key

If you have SSH configured:

```bash
# Update remote to use SSH
git remote set-url origin git@github.com:vaishali0312/time-tracker-24.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 5: Verify Upload

1. Visit: https://github.com/vaishali0312/time-tracker-24
2. You should see all your files including:
   - README.md
   - src/
   - package.json
   - All other project files

## Step 6: Update Repository Settings (Optional)

### Add Repository Description
1. Go to repository settings
2. Add description: "⏰ A beautiful, minimalist time tracking app that helps you visualize how you spend your 24 hours each day"
3. Add topics: `react`, `typescript`, `vite`, `cloudflare-workers`, `time-tracking`, `analytics`

### Set Default Branch
1. Go to Settings → Branches
2. Ensure `main` is the default branch

### Add Repository Links
1. Add website: https://hgsclwghrnw36.mocha.app
2. Check "Use your GitHub Pages website"

### Enable Issues and Discussions
1. Go to Settings → Features
2. Enable Issues (for bug reports and feature requests)
3. Enable Discussions (for community engagement)

## Step 7: Create GitHub Releases (Optional)

Tag your current version:

```bash
# Create a version tag
git tag -a v1.0.0 -m "Release v1.0.0 - Initial production release

Features:
- Daily activity tracking
- Category-based organization
- Interactive analytics with charts
- Google OAuth authentication
- Mobile responsive design
- Beautiful UI with animations"

# Push the tag
git push origin v1.0.0
```

Then create a release on GitHub:
1. Go to: https://github.com/vaishali0312/time-tracker-24/releases
2. Click "Draft a new release"
3. Choose tag: v1.0.0
4. Title: "v1.0.0 - Initial Release"
5. Add release notes
6. Publish release

## Common Issues & Solutions

### Issue: "remote: Permission denied"
**Solution**: Check your authentication
- For HTTPS: Regenerate Personal Access Token
- For SSH: Verify SSH key is added to GitHub account

### Issue: "fatal: remote origin already exists"
**Solution**: Remove and re-add the remote
```bash
git remote remove origin
git remote add origin https://github.com/vaishali0312/time-tracker-24.git
```

### Issue: ".gitignore not working"
**Solution**: Clear Git cache
```bash
git rm -r --cached .
git add .
git commit -m "Fix .gitignore"
```

### Issue: "Large files or node_modules uploaded"
**Solution**: Verify .gitignore before committing
```bash
# Remove node_modules if accidentally committed
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

## Future Git Workflow

### Making Changes

```bash
# 1. Make your code changes

# 2. Stage changes
git add .

# 3. Commit with descriptive message
git commit -m "Add weekly analytics view"

# 4. Push to GitHub
git push
```

### Creating Branches for Features

```bash
# Create and switch to new branch
git checkout -b feature/dark-mode

# Make changes and commit
git add .
git commit -m "Implement dark mode theme"

# Push branch to GitHub
git push -u origin feature/dark-mode

# Create Pull Request on GitHub
# After merge, switch back to main
git checkout main
git pull
```

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# View changes before committing
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Discard local changes
git checkout -- <file>

# Update from GitHub
git pull

# Clone to another machine
git clone https://github.com/vaishali0312/time-tracker-24.git
```

## Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com/
- **Git Cheat Sheet**: https://education.github.com/git-cheat-sheet-education.pdf
- **Pro Git Book** (Free): https://git-scm.com/book/en/v2

## Next Steps

1. ✅ Push your code to GitHub
2. 📝 Update README with GitHub repository URL
3. 🔖 Create releases for version tracking
4. 🐛 Set up GitHub Issues for bug tracking
5. 📊 Add GitHub Actions for CI/CD (optional)
6. ⭐ Share your project and collect feedback!

---

**Note**: This repository will contain your source code. The live app remains deployed on Mocha at https://hgsclwghrnw36.mocha.app. GitHub is for code hosting and collaboration, not deployment.
