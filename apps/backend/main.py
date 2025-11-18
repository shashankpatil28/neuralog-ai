from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware # Import the middleware

# This model should match the interface in packages/types
class TrackedEvent(BaseModel):
    userId: str
    timestamp: int
    url: str
    title: str
    eventType: str
    textContent: Optional[str] = None
    inputValue: Optional[str] = None

app = FastAPI()

# --- THIS IS THE NEW/UPDATED BLOCK ---
# Define the "origins" (sources) that are allowed to make requests.
origins = [
    "http://localhost", # In case you run the extension popup in dev
    "http://localhost:5173", # The default Vite dev server port
    "chrome-extension://*", # The origin of your actual extension
    # You will need to replace the "*" with your extension's ID
    # once it's loaded, but "*" can work for initial testing.
    # To be more secure, find your ID on chrome://extensions
    # and use "chrome-extension://[YOUR_EXTENSION_ID_HERE]"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # Allow specific origins
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, etc.)
    allow_headers=["*"], # Allow all headers
)
# --- END OF NEW BLOCK ---

@app.get("/")
def read_root():
    return {"project": "NeuraLog-ai Backend"}

@app.post("/api/v1/track")
async def track_event(event: TrackedEvent):
    # TODO: 1. Authenticate user (e.g., from a Bearer token)
    # TODO: 2. Validate the event
    # TODO: 3. Send to a background worker (e.g., Celery, Redis Queue)
    # The worker will handle:
    #   - Generating embeddings (SentenceTransformers)
    #   - Storing in Vector DB (e.g., Pinecone, Chroma)
    #   - Storing metadata in SQL/NoSQL DB
    #   - Updating knowledge graph
    print(f"✅ Event Received: want to see complete { event } and  {event.eventType} for {event.url}")
    return {"status": "event_received_for_processing"}