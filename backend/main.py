from fastapi import FastAPI, HTTPException, Depends, status
from pydantic import BaseModel
from typing import List, Annotated
import models
from models import Publication, User

from database import engine, SessionLocal
from sqlalchemy.orm import Session  
from fastapi.middleware.cors import CORSMiddleware

from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
from typing import Optional


SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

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

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")  


def get_password_hash(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt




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
        
def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)):
    # Intenta decodificar el token
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Credenciales inválidas",
                headers={"WWW-Authenticate": "Bearer"},
            )
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No se pudo validar la autenticación",
            headers={"WWW-Authenticate": "Bearer"},
        )
    # Busca al usuario en la base de datos
    user = db.query(models.User).filter(models.User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return user
        
class UserBase(BaseModel):
    username: str
    password: str
    
class UserCreate(UserBase):
    email: str  
    public_mail: Optional[str] = None
    company_name: Optional[str] = None
    company_description: Optional[str] = None
    company_url: Optional[str] = None
    company_ig: Optional[str] = None
    company_fc: Optional[str] = None
    company_tk: Optional[str] = None

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    publications: List["PublicationResponse"] = []


    class Config:
        orm_mode = True
        
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: str | None = None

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
    user_id: int


    class Config:
        orm_mode = True
        
UserResponse.update_forward_refs()
    
db_dependency = Annotated[Session, Depends(get_db)]


@app.post("/users/", response_model=UserResponse)
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.username == user.username).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="El usuario ya existe")

    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        username=user.username,
        email=user.email,
        password=hashed_password,
        public_mail=user.public_mail,
        company_name=user.company_name,
        company_description=user.company_description,
        company_url=user.company_url,
        company_ig=user.company_ig,
        company_fc=user.company_fc,
        company_tk=user.company_tk
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@app.post("/login", response_model=Token)
async def login_for_access_token(form_data: UserBase, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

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
    
@app.post("/publications/", response_model=PublicationResponse)
async def create_publication(publication: PublicationCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    new_publication = models.Publication(
        title=publication.title,
        region=publication.region,
        street=publication.street,
        number=publication.number,
        description=publication.description,
        price=publication.price,
        square_meters=publication.square_meters,
        location=publication.location,
        user_id=current_user.id
    )
    db.add(new_publication)
    db.commit()
    db.refresh(new_publication)
    return new_publication

@app.get("/publications/{publication_id}", response_model=PublicationResponse)
def get_publication(publication_id: int, db: Session = Depends(get_db)):
    publication = db.query(models.Publication).filter(models.Publication.id == publication_id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")
    return publication

@app.get("/publications", response_model=List[PublicationResponse])
def get_publications(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    publications = db.query(models.Publication).offset(skip).limit(limit).all()
    return publications


@app.get("/users/me", response_model=UserResponse)
async def read_users_me(current_user: models.User = Depends(get_current_user)):
    return current_user