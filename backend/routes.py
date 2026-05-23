from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from database import get_db
from models import ContactMessage

router = APIRouter()

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    message: str
    
    class Config:
        from_attributes = True

@router.post("/api/contact", response_model=ContactResponse)
def submit_contact_form(contact: ContactCreate, db: Session = Depends(get_db)):
    try:
        new_message = ContactMessage(
            name=contact.name,
            email=contact.email,
            message=contact.message
        )
        db.add(new_message)
        db.commit()
        db.refresh(new_message)
        return new_message
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="An error occurred while saving the message.")
