#!/bin/bash
# Activate virtual environment
source .venv/bin/activate

# install requirements to be sure
pip install -r backend/requirements.txt

# Run the backend server
uvicorn backend.main:app --reload --port 8000
