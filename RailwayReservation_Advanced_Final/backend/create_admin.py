"""Create admin user with bcrypt-hashed password"""
import sys
sys.path.insert(0, r'c:\Users\HP\Downloads\RailwayReservation_Advanced_Final\RailwayReservation_Advanced_Final\backend')
from app import app, db, pwd, engine, text, Users
from passlib.context import CryptContext

with __import__('fastapi').FastAPI().app_context():
    pass

# Simpler approach - just use the app context
import