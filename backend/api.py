from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr, Field
from passlib.context import CryptContext
from database_con import SessionLocal, Base, engine
from sqlalchemy import Column, Integer, String, Text, or_

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")



class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    phoneno = Column(String, index=True)
    password = Column(String)
    dob = Column(String)
    gender = Column(String)
    country = Column(String)
    travelStyle = Column(String)

class Feedback(Base):
    __tablename__ = "feedbacks"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    rating = Column(Integer, nullable=False)
    message = Column(Text, nullable=False)

class Contact(Base):
    __tablename__ = "contacts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    subject = Column(String, nullable=False)
    message = Column(Text, nullable=False)



class UserCreate(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    phoneno: str = Field(..., min_length=1)
    password: str = Field(..., min_length=6)
    confirm_password: str = Field(..., min_length=6)
    dob: str
    gender: str
    country: str
    travelStyle: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    phoneno: str
    dob: str
    gender: str
    country: str
    travelStyle: str

    class Config:
        orm_mode = True

class UserLogin(BaseModel):
    username_or_email: str
    password: str

class FeedbackCreate(BaseModel):
    name: str
    email: EmailStr
    rating: int
    message: str

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



router = APIRouter()

@router.post("/register", response_model=UserResponse)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.query(User).filter(User.name == user.name).first():
        raise HTTPException(status_code=400, detail="Username already taken")
    if user.password != user.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")

    hashed_password = pwd_context.hash(user.password)
    new_user = User(
        name=user.name,
        email=user.email,
        phoneno=user.phoneno,
        password=hashed_password,
        dob=user.dob,
        gender=user.gender,
        country=user.country,
        travelStyle=user.travelStyle
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@router.post("/login", response_model=UserResponse)
def login_user(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(
        or_(
            User.email == login_data.username_or_email,
            User.name == login_data.username_or_email
        )
    ).first()

    if not user or not pwd_context.verify(login_data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid username/email or password")

    return user

@router.post("/feedback", status_code=201)
def submit_feedback(feedback: FeedbackCreate, db: Session = Depends(get_db)):
    new_feedback = Feedback(**feedback.dict())
    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)
    return {"message": "Feedback submitted successfully!"}

@router.post("/contact", status_code=201)
def submit_contact(contact: ContactCreate, db: Session = Depends(get_db)):
    new_contact = Contact(**contact.dict())
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)
    return {"message": "Contact message received!"}


Base.metadata.create_all(bind=engine)
