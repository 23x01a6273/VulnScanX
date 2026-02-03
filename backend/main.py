import os
import sys
import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import nmap

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Nmap Path
# Adding the user provided path to system PATH
NMAP_PATH = r"C:\Program Files (x86)\Nmap"
if os.path.exists(NMAP_PATH):
    os.environ["PATH"] += os.pathsep + NMAP_PATH
    print(f"Added {NMAP_PATH} to PATH")
else:
    print(f"Warning: Nmap path {NMAP_PATH} does not exist")

class ScanRequest(BaseModel):
    target: str
    scan_type: str = "quick"

@app.get("/")
def read_root():
    return {"status": "VulnScanX Backend is running"}

@app.post("/api/scan")
async def run_scan(request: ScanRequest):
    try:
        nm = nmap.PortScanner()
        
        arguments = "-sV" # Default version detection
        if request.scan_type == "quick":
            arguments = "-F" # Fast scan
        elif request.scan_type == "intense":
            arguments = "-A -v"
        elif request.scan_type == "full":
            arguments = "-p- -sV"
            
        print(f"Starting scan for target: {request.target} with args: {arguments}")
        
        # Run scan in a separate thread to avoid blocking the event loop
        loop = asyncio.get_event_loop()
        scan_result = await loop.run_in_executor(None, nm.scan, request.target, arguments)
        
        return scan_result
    except nmap.PortScannerError as e:
        print(f"Nmap Error: {e}")
        raise HTTPException(status_code=500, detail=f"Nmap error: {str(e)}")
    except Exception as e:
        print(f"Server Error: {e}")
        raise HTTPException(status_code=500, detail=f"Server error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
