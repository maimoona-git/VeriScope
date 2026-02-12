# Backend Setup & Run

The backend is a FastAPI application.

## Prerequisites

1.  **Python 3.11+**
2.  **Virtual Environment**: A virtual environment is set up in `.venv`.

## Running the Backend

To run the backend server, simply execute the `run_backend.sh` script from the project root:

```bash
./run_backend.sh
```

This script will:
1.  Activate the virtual environment.
2.  Ensure dependencies are installed.
3.  Start the server at `http://127.0.0.1:8000`.

## Fixing IDE Errors (Red Squiggles)

If you see red squiggles in VS Code (e.g., `import pydantic` error):

1.  Open the Command Palette (`Cmd+Shift+P`).
2.  Type **"Python: Select Interpreter"**.
3.  Select the interpreter path that corresponds to the `.venv` folder in your project workspace (e.g., `./.venv/bin/python`).
