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
    # Return mock geojson
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "Point",
                    "coordinates": [72.8777, 19.0760]
                },
                "properties": {
                    "id": "c1",
                    "category": "Garbage",
                    "severity": 4,
                    "count": 6
                }
            }
        ]
    }

@router.get("/analytics/summary")
async def get_analytics_summary(ward: Optional[str] = None, days: int = 30):
    return {
        "categories": [
            {"name": "Garbage", "value": 120},
            {"name": "Water", "value": 85},
            {"name": "Road", "value": 60},
        ],
        "resolution_trend": [
            {"date": "2024-04-01", "time": 24},
            {"date": "2024-04-15", "time": 20},
            {"date": "2024-05-01", "time": 18},
        ],
        "avg_resolution_time_hrs": 18.5,
        "sla_breach_rate": 0.05
    }

@router.get("/dashboard/queue")
async def get_queue():
    return [
        {
            "ticket_id": "SP-20240501-A1B2",
            "category": "Garbage",
            "cluster_size": 6,
            "severity": 4,
            "hours_open": 5.2,
            "score": 124.8
        },
        {
            "ticket_id": "SP-20240501-A1B3",
            "category": "Water",
            "cluster_size": 3,
            "severity": 5,
            "hours_open": 3.0,
            "score": 45.0
        }
    ]
