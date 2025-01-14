from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Annotated
import models
from models import Publication

from database import engine, SessionLocal
from sqlalchemy.orm import Session  
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
models.Base.metadata.create_all(bind=engine)

# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Cambia "*" por "http://localhost:5173" en producción
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def home():
    return "Api conectada!"
 

class ChoiceBase(BaseModel):
    choice_text: str
    is_correct: bool

class QuestionBase(BaseModel):
    question_text: str
    choices: List[ChoiceBase]
    
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
class UserBase(BaseModel):
    username: str
    password: str
        
        
class PublicationCreate(BaseModel):
    title: str
    region: str
    street: str
    number: str
    description: str
    price: float
    square_meters: float
    location: str
    
class PublicationResponse(PublicationCreate):
    id: int

    class Config:
        orm_mode = True

    
db_dependency = Annotated[Session, Depends(get_db)]


@app.post("/users/")
async def create_user(user: UserBase, db: Session = Depends(get_db)):
    # Verifica si el usuario ya existe
    existing_user = db.query(models.User).filter(models.User.username == user.username).first()
    if (existing_user):
        raise HTTPException(status_code=400, detail="El usuario ya existe")

    # Crea el nuevo usuario
    db_user = models.User(username=user.username, password=user.password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return {"message": "Usuario creado exitosamente", "user": db_user.username}

@app.post("/questions/")
async def create_questions(question: QuestionBase, db: db_dependency):
    db_question = models.Questions(question_text=question.question_text)
    db.add(db_question)
    db.commit()
    db.refresh(db_question)
    for choice in question.choices:
        db_choice = models.Choices(choice_text=choice.choice_text, is_correct=choice.is_correct, question_id=db_question.id)
        db.add(db_choice)
    db.commit() 
    
@app.post("/publications/")
async def create_publication(publication: PublicationCreate, db: Session = Depends(get_db)):
    new_publication = Publication(
        title=publication.title,
        region=publication.region,
        street=publication.street,
        number=publication.number,
        description=publication.description,
        price=publication.price,
        square_meters=publication.square_meters,
        location=publication.location,
    )
    db.add(new_publication)
    db.commit()
    db.refresh(new_publication)
    return {"message": "Publicación creada exitosamente", "id": new_publication.id}

@app.get("/publications/{publication_id}")
def get_publication(publication_id: int, db: Session = Depends(get_db)):
    publication = db.query(Publication).filter(Publication.id == publication_id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")
    return publication

@app.get("/publications", response_model=List[PublicationResponse])
def get_publications(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    publications = db.query(Publication).offset(skip).limit(limit).all()
    return publications