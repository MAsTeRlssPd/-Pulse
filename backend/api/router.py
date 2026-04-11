from fastapi import APIRouter, BackgroundTasks
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime

# Mocks
from core.celery_app import classify_complaint_task

router = APIRouter()

class ComplaintSubmitParams(BaseModel):
    category: str
    description: str
    location: dict # e.g. {"lat": 1.23, "lng": 4.56}
    photo_url: Optional[str] = None

@router.post("/complaints")
async def submit_complaint(params: ComplaintSubmitParams):
    # Mocking generating ticket id and saving to db
    ticket_id = f"SP-{datetime.now().strftime('%Y%m%d')}-{str(uuid.uuid4())[:4].upper()}"
    
    # Fire celery task
    classify_complaint_task.delay(ticket_id, params.model_dump())
    
    return {"ticket_id": ticket_id, "status": "Analyzing", "message": "Complaint submitted successfully."}

@router.get("/complaints/{ticket_id}")
async def get_complaint(ticket_id: str):
    # Mock return
    return {
        "ticket_id": ticket_id,
        "category": "Garbage",
        "description": "Mocked desc",
        "status": "Escalated",
        "location": {"lat": 19.0760, "lng": 72.8777}, # Mumbai
        "timeline": [
            {"status": "Submitted", "timestamp": "2024-05-01T10:00:00Z"},
            {"status": "Under Review", "timestamp": "2024-05-01T10:02:00Z"},
            {"status": "Escalated", "timestamp": "2024-05-01T10:30:00Z"},
        ],
        "call_logs": [
            {"time": "2024-05-01T10:30:00Z", "authority": "Ward Officer", "outcome": "Voicemail left"}
        ]
    }

@router.post("/complaints/{ticket_id}/dispute")
async def dispute_complaint(ticket_id: str):
    return {"ticket_id": ticket_id, "status": "Disputed", "message": "Escalated to next tier authority."}

@router.get("/clusters")
async def get_clusters():
    from db_service import clusters_collection
    cursor = clusters_collection.find({})
    clusters = await cursor.to_list(length=1000)
    features = []
    # Mock some data or build GeoJSON
    return {
        "type": "FeatureCollection",
        "features": features
    }

@router.get("/dashboard/queue")
async def get_queue():
    from db_service import get_all_reports
    reports = await get_all_reports()
    formatted = []
    for r in reports:
        formatted.append({
            "ticket_id": r["id"],
            "category": r["category"],
            "cluster_size": 1,
            "severity": 3,
            "hours_open": 0,
            "score": 50,
            "description": r["description"]
        })
    return formatted
