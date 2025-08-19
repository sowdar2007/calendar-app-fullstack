from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, date
import json
import os

app = FastAPI(title="Calendar API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Event(BaseModel):
    id: Optional[int] = None
    title: str
    date: str
    time: str
    description: Optional[str] = ""

class EventUpdate(BaseModel):
    title: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    description: Optional[str] = None

DATA_FILE = "events.json"

def load_events() -> List[dict]:
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []

def save_events(events: List[dict]):
    with open(DATA_FILE, 'w') as f:
        json.dump(events, f, indent=2)

def get_next_id(events: List[dict]) -> int:
    if not events:
        return 1
    return max(event.get('id', 0) for event in events) + 1

@app.get("/")
async def root():
    return {"message": "Calendar API is running"}

@app.get("/events", response_model=List[Event])
async def get_events():
    events = load_events()
    return events

@app.post("/events", response_model=Event)
async def create_event(event: Event):
    events = load_events()
    event.id = get_next_id(events)
    event_dict = event.dict()
    events.append(event_dict)
    save_events(events)
    return event

@app.put("/events/{event_id}", response_model=Event)
async def update_event(event_id: int, event_update: EventUpdate):
    events = load_events()
    
    for i, event in enumerate(events):
        if event.get('id') == event_id:
            for field, value in event_update.dict(exclude_unset=True).items():
                event[field] = value
            save_events(events)
            return Event(**event)
    
    raise HTTPException(status_code=404, detail="Event not found")

@app.delete("/events/{event_id}")
async def delete_event(event_id: int):
    events = load_events()
    
    for i, event in enumerate(events):
        if event.get('id') == event_id:
            events.pop(i)
            save_events(events)
            return {"message": "Event deleted successfully"}
    
    raise HTTPException(status_code=404, detail="Event not found")

@app.get("/events/date/{event_date}")
async def get_events_by_date(event_date: str):
    events = load_events()
    filtered_events = [event for event in events if event.get('date') == event_date]
    return filtered_events

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)