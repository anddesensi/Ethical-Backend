#!/bin/bash

echo "🚀 Ethics Matrix Dashboard - Quick GitHub Push"
echo "=============================================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Error: Not a git repository"
    echo "Run: git init"
    exit 1
fi

# Check for uncommitted changes
if [[ -n $(git status -s) ]]; then
    echo "📝 Uncommitted changes detected. Adding all files..."
    git add .
    
    echo "💬 Enter commit message (or press Enter for default):"
    read commit_msg
    
    if [ -z "$commit_msg" ]; then
        commit_msg="Update Ethics Matrix Dashboard"
    fi
    
    git commit -m "$commit_msg"
    echo "✅ Changes committed!"
else
    echo "✅ No uncommitted changes"
fi

# Check if remote exists
if git remote | grep -q "origin"; then
    echo "📡 Remote 'origin' found"
    remote_url=$(git remote get-url origin)
    echo "   URL: $remote_url"
else
    echo "❌ No remote repository configured"
    echo ""
    echo "Please add your GitHub repository URL:"
    echo "Example: https://github.com/YOUR_USERNAME/ethics-matrix-dashboard.git"
    read repo_url
    
    if [ -z "$repo_url" ]; then
        echo "❌ No URL provided. Exiting."
        exit 1
    fi
    
    git remote add origin "$repo_url"
    echo "✅ Remote added: $repo_url"
fi

# Push to GitHub
echo ""
echo "🚀 Pushing to GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is now on GitHub!"
    echo ""
    echo "🌐 Next steps:"
    echo "1. Visit your repository on GitHub"
    echo "2. Deploy to Vercel: https://vercel.com/new"
    echo "3. Add environment variable: ADMIN_PASSWORD=YourPassword"
    echo "4. Your app will be live!"
    echo ""
else
    echo ""
    echo "❌ Push failed. Common issues:"
    echo "1. Not authenticated with GitHub"
    echo "2. Repository doesn't exist"
    echo "3. No permission to push"
    echo ""
    echo "💡 Try:"
    echo "   git push -u origin main"
fi
