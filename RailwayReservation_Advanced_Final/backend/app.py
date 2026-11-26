from datetime import datetime, timedelta
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, Session
from jose import jwt
from fastapi.middleware.cors import CORSMiddleware
from passlib.context import CryptContext
from pydantic_settings import BaseSettings
import secrets

class Settings(BaseSettings):
    database_url: str = "mysql+pymysql://railway:railway@localhost:3306/railway_reservation"
    jwt_secret: str = "dev-secret"
    access_token_expire_minutes: int = 60

settings = Settings()
engine = create_engine(settings.database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine)
pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")
app = FastAPI(title="Advanced Railway Reservation API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Login(BaseModel):
    email: str
    password: str

class Booking(BaseModel):
    user_id: int
    train_id: int
    journey_date: str
    passengers: int = 1

class Register(BaseModel):
    email: str
    password: str
    name: str

def db():
    s = SessionLocal()
    try:
        yield s
    finally:
        s.close()

def make_token(user_id):
    exp = datetime.utcnow() + timedelta(minutes=settings.access_token_expire_minutes)
    return jwt.encode({"sub": str(user_id), "exp": exp}, settings.jwt_secret, algorithm="HS256")

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/auth/login")
def login(data: Login, s: Session = Depends(db)):
    row = s.execute(
        text("SELECT id,password_hash FROM users WHERE email=:e"),
        {"e": data.email}
    ).mappings().first()
    if not row or not pwd.verify(data.password, row["password_hash"]):
        raise HTTPException(401, "Invalid credentials")
    return {"access_token": make_token(row["id"]), "token_type": "bearer"}

@app.post("/auth/register")
def register(data: Register, s: Session = Depends(db)):
    existing = s.execute(
        text("SELECT id FROM users WHERE email=:e"),
        {"e": data.email}
    ).mappings().first()
    if existing:
        raise HTTPException(400, "Email already registered")
    password_hash = pwd.hash(data.password)
    s.execute(
        text("INSERT INTO users(email, password_hash, role) VALUES(:e, :p, 'USER')"),
        {"e": data.email, "p": password_hash}
    )
    s.commit()
    return {"message": "User registered successfully"}

@app.get("/trains")
def list_trains(s: Session = Depends(db)):
    rows = s.execute(text("SELECT * FROM trains")).mappings().all()
    return rows

@app.post("/bookings")
def create_booking(data: Booking, user_id: int, s: Session = Depends(db)):
    with s.begin():
        seats = s.execute(
            text("SELECT total_seats FROM trains WHERE id=:id FOR UPDATE"),
            {"id": data.train_id}
        ).scalar()
        if seats is None:
            raise HTTPException(404, "Train not found")
        occupied = s.execute(text(
            "SELECT COALESCE(SUM(passengers),0) FROM bookings "
            "WHERE train_id=:t AND journey_date=:d AND status='CONFIRMED'"
        ), {"t": data.train_id, "d": data.journey_date}).scalar()
        if occupied + data.passengers <= seats:
            status = "CONFIRMED"
        else:
            status = "RAC"
        pnr = secrets.token_hex(5).upper()
        s.execute(text(
            "INSERT INTO bookings(user_id,train_id,journey_date,passengers,status,pnr) "
            "VALUES(:u,:t,:d,:p,:st,:pnr)"
        ), {"u":user_id,"t":data.train_id,"d":data.journey_date,
            "p":data.passengers,"st":status,"pnr":pnr})
    return {"pnr": pnr, "status": status}

@app.get("/admin/analytics")
def analytics(s: Session = Depends(db)):
    rows = s.execute(text("SELECT status, COUNT(*) total FROM bookings GROUP BY status")).mappings().all()
    return {"booking_status": list(rows)}
    with s.begin():
        seats = s.execute(
            text("SELECT total_seats FROM trains WHERE id=:id FOR UPDATE"),
            {"id": data.train_id}
        ).scalar()
        if seats is None:
            raise HTTPException(404, "Train not found")

        occupied = s.execute(text(
            "SELECT COALESCE(SUM(passengers),0) FROM bookings "
            "WHERE train_id=:t AND journey_date=:d AND status='CONFIRMED'"
        ), {"t": data.train_id, "d": data.journey_date}).scalar()

        if occupied + data.passengers <= seats:
            status = "CONFIRMED"
        else:
            status = "RAC"

        pnr = secrets.token_hex(5).upper()
        s.execute(text(
            "INSERT INTO bookings(user_id,train_id,journey_date,passengers,status,pnr) "
            "VALUES(:u,:t,:d,:p,:st,:pnr)"
        ), {"u":data.user_id,"t":data.train_id,"d":data.journey_date,
            "p":data.passengers,"st":status,"pnr":pnr})
    return {"pnr": pnr, "status": status}



