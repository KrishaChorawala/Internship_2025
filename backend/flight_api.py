from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from database_con import SessionLocal, Base, engine
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

router = APIRouter()



class Flight(Base):
    __tablename__ = "flights"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    from_place = Column(String)
    to_place = Column(String)
    price = Column(Integer)

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    flight_id = Column(Integer, ForeignKey("flights.id"))
    flight_name = Column(String)

    name = Column(String)
    email = Column(String)

    adults = Column(Integer, default=1)
    children = Column(Integer, default=0)
    infants = Column(Integer, default=0)
    travel_class = Column(String, default="Economy")

    flight = relationship("Flight")


Base.metadata.create_all(bind=engine)



class BookingRequest(BaseModel):
    flight_id: int
    from_place: str
    to_place: str
    name: str
    email: EmailStr

    adults: int
    children: int
    infants: int
    travel_class: str


class FlightResponse(BaseModel):
    id: int
    name: str
    from_place: str
    to_place: str
    price: int

    class Config:
        orm_mode = True



def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



@router.get("/flights", response_model=list[FlightResponse])
def get_flights(from_place: str = "", to_place: str = "", db: Session = Depends(get_db)):
    query = db.query(Flight)
    if from_place:
        query = query.filter(Flight.from_place.ilike(f"%{from_place}%"))
    if to_place:
        query = query.filter(Flight.to_place.ilike(f"%{to_place}%"))
    return query.all()

@router.post("/book")
@router.post("/book")
def book_flight(data: BookingRequest, db: Session = Depends(get_db)):
    flight = db.query(Flight).filter(Flight.id == data.flight_id).first()
    if not flight:
        raise HTTPException(status_code=404, detail="Flight not found")

    booking = Booking(
        flight_id=data.flight_id,
        flight_name=flight.name,
        name=data.name,
        email=data.email,

        adults=data.adults,
        children=data.children,
        infants=data.infants,
        travel_class=data.travel_class,
    )

    db.add(booking)
    db.commit()
    return {"message": f"Booking successful for {flight.name}"}

