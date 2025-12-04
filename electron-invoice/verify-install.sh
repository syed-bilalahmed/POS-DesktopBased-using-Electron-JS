#!/bin/bash

# ============================================
# POS System - Installation Verification
# ============================================
# This script helps verify your installation is correct

echo "======================================"
echo "POS System - Installation Check"
echo "======================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo "  Node.js version: $NODE_VERSION"
else
    echo "  ✗ Node.js not found! Please install Node.js from nodejs.org"
    exit 1
fi

# Check npm
echo ""
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo "  npm version: $NPM_VERSION"
else
    echo "  ✗ npm not found! Please install npm"
    exit 1
fi

# Check if node_modules exists
echo ""
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✓ Dependencies installed"
else
    echo "  ✗ Dependencies not installed"
    echo "  Run: npm install"
    exit 1
fi

# Check main files
echo ""
echo "✓ Checking main files..."
REQUIRED_FILES=("main.js" "preload.js" "package.json" "src/index.html" "src/renderer.js" "src/styles.css")

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file found"
    else
        echo "  ✗ $file missing!"
        exit 1
    fi
done

# Check Electron
echo ""
echo "✓ Checking Electron..."
if [ -d "node_modules/electron" ]; then
    echo "  ✓ Electron installed"
else
    echo "  ✗ Electron not installed"
    exit 1
fi

# Check SQLite3
echo ""
echo "✓ Checking SQLite3..."
if [ -d "node_modules/sqlite3" ]; then
    echo "  ✓ SQLite3 installed"
else
    echo "  ✗ SQLite3 not installed"
    exit 1
fi

# All checks passed
echo ""
echo "======================================"
echo "✓ All checks passed!"
echo "======================================"
echo ""
echo "To start the application, run:"
echo "  npm start"
echo ""
echo "For more help, see:"
echo "  - QUICK_START.md (beginner guide)"
echo "  - README_NEW.md (full documentation)"
echo "  - BUILD_SUMMARY.md (what was built)"
echo ""
