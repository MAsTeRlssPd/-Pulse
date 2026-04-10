import os
import time
from celery import Celery

redis_url = os.environ.get("CELERY_BROKER_URL", "redis://localhost:6379/0")

celery_app = Celery(
    "sevapulse",
    broker=redis_url,
    backend=redis_url,
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="Asia/Kolkata",
    enable_utc=True,
)

@celery_app.task
def classify_complaint_task(ticket_id: str, data: dict):
    # Mock AI Processing delay
    print(f"Mocking AI classification for ticket {ticket_id}...")
    time.sleep(2)
    print(f"Ticket {ticket_id} classified: High Severity, Category: {data.get('category')}")
    # Here it would update the DB and emit a socket.io event
    return {"ticket_id": ticket_id, "processed": True}

@celery_app.task
def geospatial_clustering_job():
    print("Running geospatial clustering job...")
    time.sleep(1)
    print("Created 2 new clusters.")
    return {"clusters_created": 2}

@celery_app.task
def ai_calling_agent(cluster_id: str, tier: int):
    print(f"Initiating AI Call for cluster {cluster_id} to Tier {tier} Authority.")
    time.sleep(3)
    print("Call completed. Logged to DB.")
    return {"call_success": True}
