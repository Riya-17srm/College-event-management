from sqlalchemy import Column, Integer, String
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(255), unique=True)
    email = Column(String(255), unique=True)
    hashed_password = Column(String(255))
    role = Column(String(50), default="user")


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(255))
    type = Column(String(100))
    price = Column(Integer)
    time = Column(String(100))
    date = Column(String(50))

    capacity = Column(Integer)
    seats_left = Column(Integer)

    image = Column(String(255))
    description = Column(String(500))
    artist = Column(String(255))
    location = Column(String(255))


class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer)
    event_id = Column(Integer)

    tickets = Column(Integer)