from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext

import models
from models import Publication, User
from database import engine, SessionLocal

# Configuración de la aplicación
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

# Configuración de seguridad
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# Modelos Pydantic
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

class UserUpdate(BaseModel):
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
    username: Optional[str] = None

class PublicationCreate(BaseModel):
    title: str
    region: str
    street: str
    number: str
    description: str
    price: float
    square_meters: float
    location: str
    map_coords: str
    

class PublicationResponse(PublicationCreate):
    id: int
    user_id: int
    created_at: datetime
    map_coords: str

    class Config:
        orm_mode = True

UserResponse.update_forward_refs()

# Funciones de utilidad
def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)) -> User:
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
    user = db.query(models.User).filter(models.User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return user

# Endpoints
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

@app.post("/publications/", response_model=PublicationResponse)
async def create_publication(publication: PublicationCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    new_publication = models.Publication(
        title=publication.title,
        region=publication.region,
        street=publication.street,
        number=publication.number,
        description=publication.description,
        price=publication.price,
        square_meters=publication.square_meters,
        location=publication.location,
        map_coords=publication.map_coords,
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
def get_publications(skip: int = 0, limit: int = 10, search: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Publication)
    if search:
        query = query.filter(models.Publication.region.ilike(f"%{search}%"))
    publications = query.offset(skip).limit(limit).all()
    return publications

@app.get("/users/me", response_model=UserResponse)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@app.get("/users/me/publications", response_model=List[PublicationResponse])
async def get_my_publications(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    publications = db.query(models.Publication).filter(models.Publication.user_id == current_user.id).all()
    return publications

@app.put("/users/me", response_model=UserResponse)
async def update_user_me(user_update: UserUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    current_user.public_mail = user_update.public_mail
    current_user.company_name = user_update.company_name
    current_user.company_description = user_update.company_description
    current_user.company_url = user_update.company_url
    current_user.company_ig = user_update.company_ig
    current_user.company_fc = user_update.company_fc
    current_user.company_tk = user_update.company_tk

    db.commit()
    db.refresh(current_user)
    return current_user

@app.delete("/publications/{publication_id}", response_model=PublicationResponse)
async def delete_publication(publication_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    publication = db.query(models.Publication).filter(models.Publication.id == publication_id, models.Publication.user_id == current_user.id).first()
    if not publication:
        raise HTTPException(status_code=404, detail="Publication not found")
    db.delete(publication)
    db.commit()
    return publication

