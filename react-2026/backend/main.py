import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://ilkapp.onrender.com",

        # at Hostinger
        "http://dtvboph1yuyst7mfxvqnxait.179.67.213.215.sslip.io",
        "https://ilkbetik.cloud"
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Optional: also read extra origins from a Coolify environment variable (comma-separated)
if extra_origins := os.getenv("ALLOWED_ORIGINS"):
    origins.extend([o.strip().rstrip("/") for o in extra_origins.split(",") if o.strip()])

@app.get("/api/")
def welcome():
   return {
        "message": "Doğru geldin"
    }





@app.get("/api/check")
def check():
   return {
        "what": "the backend check",
        "status": "alive"
    }


