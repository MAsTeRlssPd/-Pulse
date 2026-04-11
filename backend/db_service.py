import os
import json
import asyncio
from math import radians, cos, sin, asin, sqrt

DB_FILE = os.path.join(os.path.dirname(__file__), "reports.json")

def load_db():
    if not os.path.exists(DB_FILE):
        return []
    with open(DB_FILE, "r") as f:
        return json.load(f)

def save_db(data):
    with open(DB_FILE, "w") as f:
        json.dump(data, f, indent=2)

# Gemini Configuration
GEMINI_KEY = os.getenv("GEMINI_API_KEY", "mock_key")

def haversine(lon1, lat1, lon2, lat2):
    lon1, lat1, lon2, lat2 = map(radians, [lon1, lat1, lon2, lat2])
    dlon = lon2 - lon1 
    dlat = lat2 - lat1 
    a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
    c = 2 * asin(sqrt(a)) 
    r = 6371000 # Radius of earth in meters
    return c * r

async def compare_descriptions_gemini(desc1, desc2):
    if GEMINI_KEY == "mock_key" or not desc1 or not desc2:
        return True # Mock for testing

    import google.generativeai as genai
    genai.configure(api_key=GEMINI_KEY)
    model = genai.GenerativeModel('gemini-pro')
    prompt = f"Are these two civic complaints referring to the exact same issue? Answer 'yes' or 'no' only.\n1: {desc1}\n2: {desc2}"
    
    try:
        response = model.generate_content(prompt)
        return "yes" in response.text.lower()
    except Exception as e:
        print(f"Gemini API Error: {e}")
        return False

async def cluster_report(report):
    lat, lng = report['latitude'], report['longitude']
    
    all_reports = load_db()
    candidates = [r for r in all_reports if r["category"] == report["category"] and r["status"] == "open"]
    
    assigned_cluster_id = None
    
    for c in candidates:
        if c['id'] == report['id']: continue
        
        dist = haversine(lng, lat, c['longitude'], c['latitude'])
        if dist <= 100:
            is_same = await compare_descriptions_gemini(report['description'], c.get('description', ''))
            if is_same:
                assigned_cluster_id = c.get('cluster_id')
                if not assigned_cluster_id:
                    assigned_cluster_id = f"CL-{c['id']}"
                    c["cluster_id"] = assigned_cluster_id
                break
                
    if assigned_cluster_id:
        report["cluster_id"] = assigned_cluster_id
        cluster_count = len([r for r in all_reports if r.get("cluster_id") == assigned_cluster_id])
        if cluster_count + 1 >= 10:
            report["status"] = "escalated"
            for r in all_reports:
                if r.get("cluster_id") == assigned_cluster_id:
                    r["status"] = "escalated"
            print(f"ESCALATION: Cluster {assigned_cluster_id} escalated due to >10 reports.")
            
    # Save the updated candidates and new report
    save_db(all_reports) 
    # Notice: we don't append report here, save_report does it
    return report

async def save_report(report_data):
    all_reports = load_db()
    # It might have modified all_reports internally via cluster
    # But to be safe, reload and append
    report_data = await cluster_report(report_data)
    all_reports = load_db()
    all_reports.append(report_data)
    save_db(all_reports)
    return report_data

async def get_all_reports():
    return load_db()
