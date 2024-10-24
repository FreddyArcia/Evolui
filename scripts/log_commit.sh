#!/bin/bash

# Get the current branch
branch=$(git rev-parse --abbrev-ref HEAD)

# Get the commit message
commit_message=$(git log -1 --pretty=%B)

# Get the current date and month
current_month=$(date +"%Y-%m")

# Define the log file location
log_directory="./commit_logs"
log_file="${log_directory}/${current_month}.log"

# Ensure the log directory exists
mkdir -p $log_directory

# Append the branch and commit message to the log file
echo "Branch: $branch" >> $log_file
echo "Commit: $commit_message" >> $log_file
echo "----------------------" >> $log_file
