from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr, Field
from passlib.hash import bcrypt
from database_con import SessionLocal, Base, engine
from sqlalchemy import Column, Integer, String
from passlib.context import CryptContext
 
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
 
# Database model
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    password = Column(String)
    age = Column(Integer)
    full_name = Column(String)
 
# Pydantic schema
class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3)
    password: str = Field(..., min_length=6)
    age: int = Field(..., ge=0)
    full_name: str
 
class UserResponse(BaseModel):
    id: int
    email: EmailStr
    username: str
    age: int
    full_name: str
 
    class Config:
        orm_mode = True
 
# class UserLogin(BaseModel):
#     email: EmailStr
#     password: str
 
class UserLogin(BaseModel):
    username_or_email: str
    password: str
 
# Create tables
Base.metadata.create_all(bind=engine)
 
router = APIRouter()
 
# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
 
@router.post("/register", response_model=UserResponse)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.query(User).filter(User.username == user.username).first():
        raise HTTPException(status_code=400, detail="Username already taken")
 
    hashed_password = pwd_context.hash(user.password)
    new_user = User(
        email=user.email,
        username=user.username,
        password=hashed_password,
        age=user.age,
        full_name=user.full_name
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user
 
# @router.post("/login", response_model=UserResponse)
# def login_user(login_data: UserLogin, db: Session = Depends(get_db)):
#     user = db.query(User).filter(User.email == login_data.email).first()
#     if not user:
#         raise HTTPException(status_code=401, detail="Invalid email or password")
 
#     if not pwd_context.verify(login_data.password, user.password):
#         raise HTTPException(status_code=401, detail="Invalid email or password")
 
#     return user
 
@router.post("/login", response_model=UserResponse)
def login_user(login_data: UserLogin, db: Session = Depends(get_db)):
    # Find user by email OR username
    user = db.query(User).filter(
        (User.email == login_data.username_or_email) |
        (User.username == login_data.username_or_email)
    ).first()
 
    if not user or not pwd_context.verify(login_data.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid username/email or password")
 
    return user