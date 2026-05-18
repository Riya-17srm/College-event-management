from fastapi import FastAPI, Depends, File, UploadFile, Form
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
import models

from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    admin_required,
)

from schemas import UserCreate, UserLogin, BookingCreate

import shutil
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


@app.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.username == user.username).first()

    if existing:
        return {"success": False, "message": "Username already exists"}

    new_user = models.User(
        username=user.username,
        email=user.email,
        hashed_password=hash_password(user.password),
        role=user.role,
    )

    db.add(new_user)
    db.commit()

    return {"success": True, "message": "User created successfully"}


@app.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()

    if not db_user:
        return {"success": False, "message": "User does not exist"}

    if not verify_password(user.password, db_user.hashed_password):
        return {"success": False, "message": "Incorrect password"}

    token = create_access_token({
        "user_id": db_user.id,
        "role": db_user.role
    })

    return {
        "success": True,
        "data": {
            "token": token,
            "role": db_user.role,
            "username": db_user.username
        }
    }


@app.post("/events/upload")
def create_event_with_image(
    name: str = Form(...),
    type: str = Form(...),
    price: int = Form(...),
    time: str = Form(...),
    date: str = Form(...),
    capacity: int = Form(...),
    description: str = Form(...),
    artist: str = Form(...),
    location: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user=Depends(admin_required),
):
    try:
        file_path = f"{UPLOAD_DIR}/{file.filename}"

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        new_event = models.Event(
            name=name,
            type=type,
            price=price,
            time=time,
            date=date,
            capacity=capacity,
            seats_left=capacity,
            description=description,
            artist=artist,
            location=location,
            image=f"http://127.0.0.1:8000/{file_path}",
        )

        db.add(new_event)
        db.commit()

        return {"success": True, "message": "Event created successfully"}

    except Exception as e:
        return {"success": False, "message": str(e)}


@app.get("/events")
def get_events(db: Session = Depends(get_db)):
    events = db.query(models.Event).all()

    result = []
    for e in events:
        result.append({
            "id": e.id,
            "name": e.name,
            "type": e.type,
            "price": e.price,
            "time": e.time,
            "date": e.date,
            "capacity": e.capacity,
            "seats_left": e.seats_left,
            "image": e.image,
            "description": e.description,
            "artist": e.artist,
            "location": e.location,
        })

    return {"success": True, "data": result}


@app.post("/book")
def book_ticket(
    booking: BookingCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    event = db.query(models.Event).filter(models.Event.id == booking.event_id).first()

    if not event:
        return {"success": False, "message": "Event not found"}

    if event.seats_left < booking.tickets:
        return {"success": False, "message": "Not enough seats"}

    event.seats_left -= booking.tickets

    new_booking = models.Booking(
        user_id=user["user_id"],
        event_id=booking.event_id,
        tickets=booking.tickets,
    )

    db.add(new_booking)
    db.commit()

    return {"success": True, "message": "Booking successful"}


@app.get("/bookings")
def get_bookings(user=Depends(get_current_user), db: Session = Depends(get_db)):
    bookings = db.query(models.Booking).filter(
        models.Booking.user_id == user["user_id"]
    ).all()

    result = []

    for b in bookings:
        event = db.query(models.Event).filter(models.Event.id == b.event_id).first()

        if event:
            result.append({
                "tickets": b.tickets,
                "event": {
                    "name": event.name,
                    "image": event.image,
                    "price": event.price,
                    "time": event.time,
                    "location": event.location,
                }
            })

    return {"success": True, "data": result}


@app.delete("/events/{event_id}")
def delete_event(
    event_id: int,
    db: Session = Depends(get_db),
    user=Depends(admin_required),
):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()

    if not event:
        return {"success": False, "message": "Event not found"}

    db.delete(event)
    db.commit()

    return {"success": True, "message": "Event deleted successfully"}