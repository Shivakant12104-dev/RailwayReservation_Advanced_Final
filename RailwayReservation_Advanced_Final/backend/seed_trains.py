"""Seed script to insert 10 realistic Indian train records"""
import sys
sys.path.insert(0, r'c:\Users\HP\Downloads\RailwayReservation_Advanced_Final\RailwayReservation_Advanced_Final\backend')
from app import app, db, engine, text
from sqlalchemy.orm import Session

with app.app_context():
    s = SessionLocal()
    # Check if trains already exist
    count = s.execute(text("SELECT COUNT(*) FROM trains")).scalar()
    if count > 0:
        print(f"Trains table already has {count} records. Skipping seed.")
        s.close()
        sys.exit(0)
    
    trains = [
        {"name": "Rajdhani Express", "source": "Delhi", "destination": "Mumbai", "total_seats": 120, "departure_time": "06:00", "arrival_time": "14:00"},
        {"name": "Shatabdi Express", "source": "Delhi", "destination": "Chennai", "total_seats": 150, "departure_time": "07:30", "arrival_time": "20:30"},
        {"name": "Duronto Express", "source": "Mumbai", "destination": "Kolkata", "total_seats": 100, "departure_time": "14:30", "arrival_time": "22:30"},
        {"name": "Garib Rath", "source": "Chennai", "destination": "Bangalore", "total_seats": 80, "departure_time": "10:00", "arrival_time": "15:00"},
        {"name": "Express Special", "source": "Delhi", "destination": "Kolkata", "total_seats": 130, "departure_time": "22:00", "arrival_time": "08:00"},
        {"name": "Tejas Express", "source": "Mumbai", "destination": "Ahmedabad", "total_seats": 110, "departure_time": "09:00", "arrival_time": "14:00"},
        {"name": "Jan Shatabdi", "source": "Bangalore", "destination": "Hyderabad", "total_seats": 90, "departure_time": "16:00", "arrival_time": "20:00"},
        {"name "="Vande Bharat Express", "source": "Delhi", "destination": "Jaipur", "total_seats": 140, "departure_time": "08:00", "arrival_time": "13:00"},
        {"name": "Swaraj Express", "source": "Kolkata", "destination": "Pune", "total_seats": 75, "departure_time": "18:00", "arrival_time": "02:00"},
        {"name": "Himalayan Queen", "source": "Delhi", "destination": "Amritsar", "total_seats": 60, "departure_time": "11:00", "arrival_time": "17:00"},
    ]
    
    for t in trains:
        s.execute(
            text("INSERT INTO trains (name, source, destination, total_seats, departure_time, arrival_time) VALUES (:n, :s, :d, :seats, :dt, :at)"),
            {"n": t["name"], "s": t["source"], "d": t["destination"], "seats": t["total_seats"], "dt": t["departure_time"], "at": t["arrival_time"]}
        )
    
    s.commit()
    print(f"Successfully inserted {len(trains)} train records")
    s.close()