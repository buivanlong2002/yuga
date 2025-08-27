#!/bin/bash

# React UI Build Script with npm troubleshooting

echo "Starting React UI build process..."

# Function to install dependencies with fallback
install_dependencies() {
    echo "Attempting to install dependencies..."
    
    # Try npm ci first
    if npm ci --no-audit --no-fund --prefer-offline; then
        echo "npm ci successful"
        return 0
    fi
    
    echo "npm ci failed, trying npm install..."
    
    # Clear cache and try npm install
    npm cache clean --force
    
    if npm install --no-audit --no-fund --prefer-offline; then
        echo "npm install successful"
        return 0
    fi
    
    echo "npm install failed, trying with legacy peer deps..."
    
    # Try with legacy peer deps
    if npm install --legacy-peer-deps --no-audit --no-fund; then
        echo "npm install with legacy peer deps successful"
        return 0
    fi
    
    echo "All npm installation attempts failed"
    return 1
}

# Check if we're in a Docker container
if [ -f /.dockerenv ]; then
    echo "Running in Docker container"
    
    # Set npm configuration for Docker
    npm config set registry https://registry.npmjs.org/
    npm config set fetch-retries 5
    npm config set fetch-retry-mintimeout 20000
    npm config set fetch-retry-maxtimeout 120000
fi

# Install dependencies
if install_dependencies; then
    echo "Dependencies installed successfully"
    
    # Build the application
    echo "Building application..."
    if npm run build; then
        echo "Build completed successfully"
        exit 0
    else
        echo "Build failed"
        exit 1
    fi
else
    echo "Failed to install dependencies"
    exit 1
fi
