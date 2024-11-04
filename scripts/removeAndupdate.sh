#!/bin/sh
# Run the frontend development server

# Stop on errors
set -e

cd "$(dirname "$0")/.."

rm -rf ./node_modules
rm yarn.lock
yarn