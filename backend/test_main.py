import pytest
import json
import os
from fastapi.testclient import TestClient
from main import app, DATA_FILE

client = TestClient(app)

@pytest.fixture(autouse=True)
def cleanup():
    # Setup: Remove test data file if it exists
    if os.path.exists(DATA_FILE):
        os.remove(DATA_FILE)
    yield
    # Teardown: Remove test data file
    if os.path.exists(DATA_FILE):
        os.remove(DATA_FILE)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Calendar API is running"}

def test_get_events_empty():
    response = client.get("/events")
    assert response.status_code == 200
    assert response.json() == []

def test_create_event():
    event_data = {
        "title": "Test Event",
        "date": "2024-01-15",
        "time": "10:00",
        "description": "Test description"
    }
    response = client.post("/events", json=event_data)
    assert response.status_code == 200
    
    created_event = response.json()
    assert created_event["title"] == event_data["title"]
    assert created_event["date"] == event_data["date"]
    assert created_event["time"] == event_data["time"]
    assert created_event["description"] == event_data["description"]
    assert "id" in created_event
    assert created_event["id"] == 1

def test_get_events_with_data():
    # Create an event first
    event_data = {
        "title": "Test Event",
        "date": "2024-01-15",
        "time": "10:00",
        "description": "Test description"
    }
    client.post("/events", json=event_data)
    
    # Get all events
    response = client.get("/events")
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 1
    assert events[0]["title"] == event_data["title"]

def test_update_event():
    # Create an event first
    event_data = {
        "title": "Original Event",
        "date": "2024-01-15",
        "time": "10:00",
        "description": "Original description"
    }
    create_response = client.post("/events", json=event_data)
    event_id = create_response.json()["id"]
    
    # Update the event
    update_data = {
        "title": "Updated Event",
        "time": "14:00"
    }
    response = client.put(f"/events/{event_id}", json=update_data)
    assert response.status_code == 200
    
    updated_event = response.json()
    assert updated_event["title"] == "Updated Event"
    assert updated_event["time"] == "14:00"
    assert updated_event["date"] == event_data["date"]  # Should remain unchanged
    assert updated_event["description"] == event_data["description"]  # Should remain unchanged

def test_update_nonexistent_event():
    update_data = {"title": "Updated Event"}
    response = client.put("/events/999", json=update_data)
    assert response.status_code == 404
    assert "Event not found" in response.json()["detail"]

def test_delete_event():
    # Create an event first
    event_data = {
        "title": "Event to Delete",
        "date": "2024-01-15",
        "time": "10:00"
    }
    create_response = client.post("/events", json=event_data)
    event_id = create_response.json()["id"]
    
    # Delete the event
    response = client.delete(f"/events/{event_id}")
    assert response.status_code == 200
    assert response.json() == {"message": "Event deleted successfully"}
    
    # Verify event is deleted
    get_response = client.get("/events")
    assert len(get_response.json()) == 0

def test_delete_nonexistent_event():
    response = client.delete("/events/999")
    assert response.status_code == 404
    assert "Event not found" in response.json()["detail"]

def test_get_events_by_date():
    # Create events with different dates
    event1_data = {
        "title": "Event 1",
        "date": "2024-01-15",
        "time": "10:00"
    }
    event2_data = {
        "title": "Event 2",
        "date": "2024-01-15",
        "time": "14:00"
    }
    event3_data = {
        "title": "Event 3",
        "date": "2024-01-16",
        "time": "10:00"
    }
    
    client.post("/events", json=event1_data)
    client.post("/events", json=event2_data)
    client.post("/events", json=event3_data)
    
    # Get events for a specific date
    response = client.get("/events/date/2024-01-15")
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 2
    
    # Get events for a different date
    response = client.get("/events/date/2024-01-16")
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 1
    
    # Get events for a date with no events
    response = client.get("/events/date/2024-01-17")
    assert response.status_code == 200
    events = response.json()
    assert len(events) == 0

def test_create_event_missing_fields():
    # Test with missing title
    event_data = {
        "date": "2024-01-15",
        "time": "10:00"
    }
    response = client.post("/events", json=event_data)
    assert response.status_code == 422  # Validation error

def test_multiple_events_id_generation():
    # Create multiple events and verify ID generation
    event1_data = {
        "title": "Event 1",
        "date": "2024-01-15",
        "time": "10:00"
    }
    event2_data = {
        "title": "Event 2",
        "date": "2024-01-16",
        "time": "11:00"
    }
    
    response1 = client.post("/events", json=event1_data)
    response2 = client.post("/events", json=event2_data)
    
    event1 = response1.json()
    event2 = response2.json()
    
    assert event1["id"] == 1
    assert event2["id"] == 2