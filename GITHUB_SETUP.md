# GitHub Setup Guide for Kid Connect

## Step 1: Initialize Git Locally (One-Time Setup)

Open PowerShell in `c:\Users\KS\Downloads\WEBSITE` and run:

```powershell
# Initialize git repo
git init

# Configure git with your info
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Kid Connect meeting scheduler with Supabase"
```

## Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Enter repository name: `kid-connect` (or your preferred name)
3. Add description: "Meeting scheduler for kids in Canada & China"
4. Choose:
   - ☐ Public (anyone can see)
   - ☑ Private (only you can see) - recommended
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 3: Connect Local Repo to GitHub

After creating the repo, GitHub will show you commands. Copy-paste these:

```powershell
# Add GitHub as remote origin (replace YOUR_USERNAME with your GitHub username)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kid-connect.git

# Push code to GitHub
git push -u origin main
```

**Example:**
```powershell
git remote add origin https://github.com/johnsmith/kid-connect.git
git push -u origin main
```

If you get an authentication error, see "Authentication" section below.

---

## Step 4: Open in VS Code

Option A: From Command Line
```powershell
cd c:\Users\KS\Downloads\WEBSITE
code .
```

Option B: From VS Code
- Click **File** → **Open Folder**
- Navigate to `c:\Users\KS\Downloads\WEBSITE`
- Click **Select Folder**

---

## Daily Workflow (Edit → Commit → Push)

### View Git Status
In VS Code, press `Ctrl+Shift+G` (or click Source Control icon on left)
You'll see:
- **Changes** - Modified files
- **Staged Changes** - Ready to commit

### Commit Changes
1. In Source Control panel, click **+** next to each file you want to commit
2. Type commit message in the input box (e.g., "Update meeting form validation")
3. Press `Ctrl+Enter` or click the checkmark ✓

### Push to GitHub
- Press `Ctrl+Shift+P` (Command Palette)
- Type `Git: Push`
- Press Enter

Or click the **Push** button in Source Control panel.

### Pull Latest Changes
- Press `Ctrl+Shift+P`
- Type `Git: Pull`
- Useful if editing from multiple machines

---

## Authentication (if prompted)

### Using GitHub CLI (Recommended)
```powershell
# Install if needed
choco install gh

# Authenticate
gh auth login
# Follow prompts: Choose "GitHub.com", "HTTPS", "Yes for credentials"
```

### Using Personal Access Token (Alternative)
1. Go to https://github.com/settings/tokens
2. Click **Generate new token (classic)**
3. Select scopes: `repo`, `workflow`
4. Click **Generate token**
5. Copy the token (you won't see it again!)
6. When Git prompts for password, paste the token

### Using SSH (Advanced)
```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"
# Press Enter for all prompts

# Add to ssh-agent
ssh-add $env:USERPROFILE\.ssh\id_ed25519

# Copy public key and add to GitHub
type $env:USERPROFILE\.ssh\id_ed25519.pub | clip

# Go to https://github.com/settings/ssh/new and paste
```

---

## VS Code Extensions for Git/GitHub

Install these for better GitHub integration:

1. **GitHub Pull Requests and Issues** (Microsoft)
   - Manage PRs directly in VS Code
   - Install: `ms-vscode.github-pullrequest-github-issues`

2. **GitLens** (Eric Amodio)
   - See code history, blame, and diffs
   - Install: `eamodio.gitlens`

To install:
- Press `Ctrl+Shift+X` (Extensions)
- Search by name
- Click **Install**

---

## Project Structure for GitHub

Your repo will look like:
```
kid-connect/
├── api/
│   └── server.js          # Express API
├── sql/
│   └── schema.sql         # Database schema
├── .env.example           # Template (commit this)
├── .env                   # Local config (DON'T commit - in .gitignore)
├── .gitignore
├── package.json
├── package-lock.json
├── README.md              # Project description
├── SETUP.md               # Setup instructions
├── meeting.html           # Frontend
├── meeting.js
├── meeting.css
├── main.htm
├── css/
└── QUICKSTART.txt
```

---

## Important: Never Commit Secrets

**DO commit:**
- ✅ Code files
- ✅ `.env.example` (template)
- ✅ `package.json` and `package-lock.json`
- ✅ `.gitignore`

**DO NOT commit:**
- ❌ `.env` (real credentials) - in .gitignore
- ❌ `node_modules/` - in .gitignore
- ❌ Passwords or API keys

---

## Useful Git Commands (VS Code Terminal)

```powershell
# View status
git status

# View commit history
git log --oneline -10

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View changes in a file
git diff filename

# Create a new branch for features
git checkout -b feature/meetings-notifications

# Switch branches
git checkout main

# Merge feature into main
git merge feature/meetings-notifications

# Delete branch
git branch -d feature/meetings-notifications
```

---

## Troubleshooting

**"fatal: not a git repository"**
- Make sure you ran `git init` in the correct folder
- Check: `git status` should show repo info, not an error

**"Permission denied" or "401 authentication"**
- Re-authenticate: `gh auth login`
- Or create a new Personal Access Token (see Authentication above)

**"branch is ahead of origin"**
- Your local changes aren't pushed yet
- Run: `git push`

**Want to reset everything and start over?**
```powershell
# Remove git history
rm -r .git

# Start fresh
git init
git add .
git commit -m "Initial commit"
```

---

## Next Steps

1. ✅ Run `git init` and initial commit locally
2. ✅ Create repo on GitHub
3. ✅ Run `git remote add origin` and `git push`
4. ✅ Open folder in VS Code with `code .`
5. ✅ Install GitLens extension for better history view
6. ✅ Make changes in VS Code → Commit → Push
7. ✅ Invite collaborators in GitHub repo Settings (if needed)

**Happy coding!** 🚀
