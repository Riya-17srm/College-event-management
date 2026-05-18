from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    username: str   
    password: str
    role: str
class UserLogin(BaseModel):
    username: str
    password: str


class FestCreate(BaseModel):
    name: str
    location: str
    description: str

class EventCreate(BaseModel):
    name: str
    type: str
    price: int
    time: str
    capacity: int
    fest_id: int

class BookingCreate(BaseModel):
    event_id: int
    tickets: int

class EventOut(BaseModel):
    id: int
    name: str
    type: str
    price: int
    time: str
    capacity: int
    seats_left: int
    image: str
    description: str
    artist: str
    location: str

    class Config:
        orm_mode = True