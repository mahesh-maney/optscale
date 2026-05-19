#!/usr/bin/env python3
"""
Script to replace all occurrences of 'intruceptfinops' in various case formats
with 'IntruceptFinOps' throughout the codebase.

Replacements:
- "intruceptfinops" (lowercase) → "intruceptfinops"
- "IntruceptFinOps" (sentence case) → "IntruceptFinOps"
- "INTRUCEPTFINOPS" (uppercase) → "INTRUCEPTFINOPS"
- "IntruceptFinOps" (CamelCase) → "IntruceptFinOps"
"""

import os
import re
import sys
from pathlib import Path

# Define replacement mappings
REPLACEMENTS = {
    'IntruceptFinOps': 'IntruceptFinOps',
    'INTRUCEPTFINOPS': 'INTRUCEPTFINOPS',
    'IntruceptFinOps': 'IntruceptFinOps',
    'intruceptfinops': 'intruceptfinops',
}

# File extensions to process
INCLUDE_EXTENSIONS = {
    '.py', '.js', '.jsx', '.ts', '.tsx', '.md', '.yaml', '.yml',
    '.json', '.html', '.sh', '.rst', '.toml', '.txt', '.xml', '.svg',
    '.lock', '.Dockerfile', ''
}

# Directories to skip
SKIP_DIRS = {
    '.git', 'node_modules', '__pycache__', '.pytest_cache',
    'venv', 'env', '.venv', 'dist', 'build', '.idea'
}

def should_process_file(file_path):
    """Determine if a file should be processed."""
    # Skip if in excluded directory
    parts = Path(file_path).parts
    if any(skip_dir in parts for skip_dir in SKIP_DIRS):
        return False

    # Check extension
    ext = os.path.splitext(file_path)[1]
    basename = os.path.basename(file_path)

    # Include Dockerfile without extension
    if basename.startswith('Dockerfile'):
        return True

    return ext in INCLUDE_EXTENSIONS

def replace_in_file(file_path):
    """Replace all occurrences in a single file."""
    try:
        # Read file content
        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()

        original_content = content

        # Apply replacements in order (most specific first)
        for old_text, new_text in REPLACEMENTS.items():
            content = content.replace(old_text, new_text)

        # Only write if content changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error processing {file_path}: {e}", file=sys.stderr)
        return False

def main():
    """Main function to process all files."""
    root_dir = '/Users/maheshmaney/maney/intrucept/intruceptfinops'

    files_processed = 0
    files_modified = 0

    print("Starting replacement process...")
    print(f"Root directory: {root_dir}")
    print()

    # Walk through all files
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Remove skip directories from search
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]

        for filename in filenames:
            file_path = os.path.join(dirpath, filename)

            if should_process_file(file_path):
                if replace_in_file(file_path):
                    files_modified += 1
                    relative_path = os.path.relpath(file_path, root_dir)
                    print(f"Modified: {relative_path}")
                files_processed += 1

                # Progress indicator
                if files_processed % 100 == 0:
                    print(f"Processed {files_processed} files, modified {files_modified}...", file=sys.stderr)

    print()
    print(f"Replacement complete!")
    print(f"Total files processed: {files_processed}")
    print(f"Total files modified: {files_modified}")

if __name__ == '__main__':
    main()
