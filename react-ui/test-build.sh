#!/bin/bash

# Test script to verify React UI build process

echo "Testing React UI build process..."

# Check Node.js version
echo "Node.js version:"
node --version

# Check npm version
echo "npm version:"
npm --version

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "Error: package.json not found. Please run this script from the react-ui directory."
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Rebuild esbuild
echo "Rebuilding esbuild..."
npm rebuild esbuild

# Test build
echo "Testing build..."
npm run build

echo "Build test completed successfully!"
