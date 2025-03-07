from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import Query

import models
from models import User, Plantacion
from database import engine, SessionLocal
#IMPORTAR INFO DE LOS POLIGONOS
import importThings
#importThings.import_csv_to_db('./Biobio.csv')
#importThings.import_csv_to_db('./Araucania.csv')
#importThings.import_csv_to_db('./Aysen.csv')
#importThings.import_csv_to_db('./Coquimbo.csv')
#importThings.import_csv_to_db('./Loslagos.csv')
#importThings.import_csv_to_db('./Losrios.csv')
#importThings.import_csv_to_db('./Maule.csv')
#importThings.import_csv_to_db('./Metropolitana.csv')
#importThings.import_csv_to_db('./Ñuble.csv')
#importThings.import_csv_to_db('./Ohiggins.csv')
#importThings.import_csv_to_db('./Valparaiso.csv')


SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

app = FastAPI()
models.Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")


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

class UserResponse(BaseModel):
    id: int
    username: str
    email: str

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class PlantacionBase(BaseModel):
    especie: str

class PlantacionCreate(PlantacionBase):
    pass

class PlantacionResponse(PlantacionBase):
    id: str

    class Config:
        orm_mode = True

class PolygonSubmissionCreate(BaseModel):
    polygon: str

class PolygonSubmissionResponse(BaseModel):
    id: int
    user_id: int
    polygon: str
    submitted_at: datetime

    class Config:
        orm_mode = True

class LayerStudyRequestCreate(BaseModel):
    layer_id: str
    url: str
    x_coord: float
    y_coord: float

class LayerStudyRequestResponse(BaseModel):
    id: int
    user_id: int
    layer_id: str
    url: str
    x_coord: float
    y_coord: float
    estado: str
    submitted_at: datetime
    class Config:
        orm_mode = True

class RequestResponse(BaseModel):
    id: int
    user_id: int
    title: str
    request_type: str 

    class Config:
        orm_mode = True

class AcceptStudyRequest(BaseModel):
    professional_encargado: str
    fecha_realizacion_estudio: str

class AcceptedLayerStudyRequestResponse(BaseModel):
    id: int
    user_id: int
    layer_id: str
    url: str
    x_coord: float
    y_coord: float
    submitted_at: datetime
    professional_encargado: str
    fecha_realizacion_estudio: str

    class Config:
        orm_mode = True

class UpdateStudyRequest(BaseModel):
    estado: str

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

@app.get("/users/me", response_model=UserResponse)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

@app.put("/users/me", response_model=UserResponse)
async def update_user_me(user_update: UserUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    current_user.public_mail = user_update.public_mail
    current_user.company_name = user_update.company_name
    current_user.company_description = user_update.company_description
    current_user.company_url = user_update.company_url

    db.commit()
    db.refresh(current_user)
    return current_user

@app.post("/plantaciones/", response_model=PlantacionResponse)
async def create_plantacion(plantacion: PlantacionCreate, db: Session = Depends(get_db)):
    db_plantacion = Plantacion(especie=plantacion.especie)
    db.add(db_plantacion)
    db.commit()
    db.refresh(db_plantacion)
    return db_plantacion

@app.get("/plantaciones/", response_model=List[PlantacionResponse])
async def read_plantaciones(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    plantaciones = db.query(Plantacion).offset(skip).limit(limit).all()
    return plantaciones

@app.get("/plantaciones/{id}", response_model=PlantacionResponse)
async def read_plantacion(id: str, db: Session = Depends(get_db)):
    plantacion = db.query(Plantacion).filter(Plantacion.id == id).first()
    if plantacion is None:
        raise HTTPException(status_code=404, detail="Plantación no encontrada")
    return plantacion

@app.post("/submit_polygon")
async def submit_polygon(
    submission: PolygonSubmissionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_submission = models.PolygonSubmission(
        user_id=current_user.id,
        polygon=submission.polygon
    )
    db.add(new_submission)
    db.commit()
    db.refresh(new_submission)
    return {"id": new_submission.id, "submitted_at": new_submission.submitted_at}

@app.get("/polygon_submissions/", response_model=List[PolygonSubmissionResponse])
async def list_polygon_submissions(db: Session = Depends(get_db)):
    submissions = db.query(models.PolygonSubmission).all()
    return submissions

@app.get("/polygon_submissions/{id}", response_model=PolygonSubmissionResponse)
async def get_polygon_submission(id: int, db: Session = Depends(get_db)):
    submission = db.query(models.PolygonSubmission).filter(models.PolygonSubmission.id == id).first()
    if submission is None:
        raise HTTPException(status_code=404, detail="Polygon submission not found")
    return submission

@app.post("/submit_layer_study_request", response_model=LayerStudyRequestResponse)
async def submit_layer_study_request(
    request: LayerStudyRequestCreate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    new_request = models.LayerStudyRequest(
        user_id=current_user.id,
        layer_id=request.layer_id,
        url=request.url,
        x_coord=request.x_coord,
        y_coord=request.y_coord
    )
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    return new_request

@app.get("/layer_study_request/{id}", response_model=LayerStudyRequestResponse)
async def get_layer_study_request_by_id(
    id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    study_request = db.query(models.LayerStudyRequest).filter(models.LayerStudyRequest.id == id).first()
    if study_request is None:
        raise HTTPException(status_code=404, detail="Layer study request not found")
    return study_request

@app.get("/layer_study_request/by_layer/{layer_id}", response_model=LayerStudyRequestResponse)
async def get_layer_study_request_by_layer(
    layer_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    study_request = db.query(models.LayerStudyRequest).filter(
        models.LayerStudyRequest.layer_id == layer_id,
        models.LayerStudyRequest.user_id == current_user.id
    ).first()
    if study_request is None:
        raise HTTPException(status_code=404, detail="Layer study request not found")
    return study_request

@app.get("/layer_study_requests/", response_model=List[LayerStudyRequestResponse])
async def list_layer_study_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    study_requests = db.query(models.LayerStudyRequest).all()
    return study_requests


@app.get("/user_requests/", response_model=List[RequestResponse])
async def get_user_requests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    polygon_submissions = db.query(models.PolygonSubmission).filter(
        models.PolygonSubmission.user_id == current_user.id
    ).all()
    layer_study_requests = db.query(models.LayerStudyRequest).filter(
        models.LayerStudyRequest.user_id == current_user.id
    ).all()

    requests_list = []

    for submission in polygon_submissions:
        requests_list.append({
            "id": submission.id,
            "user_id": submission.user_id,
            "title": "Consulta terreno",
            "request_type": "polygon"
        })

    for study in layer_study_requests:
        requests_list.append({
            "id": study.id,
            "user_id": study.user_id,
            "title": "Consulta estudio",
            "request_type": "study"
        })

    return requests_list


@app.get("/study_request_exists/{polygon_id}", response_model=dict)
async def check_study_request_existence(
    polygon_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Verifica si ya existe una solicitud de estudio para el polígono (layer_id)
    que se pasa por parámetro, filtrando por el usuario autenticado.
    Retorna {"exists": True} si ya existe y {"exists": False} en caso contrario.
    """
    exists = db.query(models.LayerStudyRequest).filter(
        models.LayerStudyRequest.layer_id == str(polygon_id),
        models.LayerStudyRequest.user_id == current_user.id
    ).first() is not None

    return {"exists": exists}

@app.put("/accept_layer_study_request/{id}", response_model=AcceptedLayerStudyRequestResponse)
async def accept_layer_study_request(
    id: int,
    accepted_data: AcceptStudyRequest,  
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    study_request = db.query(models.LayerStudyRequest).filter(
        models.LayerStudyRequest.id == id,
        models.LayerStudyRequest.user_id == current_user.id
    ).first()
    if study_request is None:
        raise HTTPException(status_code=404, detail="Layer study request not found")
    
    accepted_request = models.AcceptedLayerStudyRequest(
        user_id=current_user.id,
        layer_id=study_request.layer_id,
        url=study_request.url,
        x_coord=study_request.x_coord,
        y_coord=study_request.y_coord,
        professional_encargado=accepted_data.professional_encargado,
        fecha_realizacion_estudio=accepted_data.fecha_realizacion_estudio,
    )
    db.add(accepted_request)
    db.delete(study_request)
    db.commit()
    db.refresh(accepted_request)
    return accepted_request

@app.put("/update_layer_study_request/{id}", response_model=LayerStudyRequestResponse)
async def update_layer_study_request(
    id: int,
    updated_data: UpdateStudyRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    study_request = db.query(models.LayerStudyRequest).filter(
        models.LayerStudyRequest.id == id,
        models.LayerStudyRequest.user_id == current_user.id
    ).first()

    if study_request is None:
        raise HTTPException(status_code=404, detail="Study request not found")
    
    study_request.estado = updated_data.estado
    db.commit()
    db.refresh(study_request)
    return study_request


@app.get("/study_done/{polygon_id}", response_model=dict)
async def study_done(
    polygon_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Verifica si ya se ha aceptado la solicitud de estudio para el polígono (layer_id) dado.
    Retorna {"done": True} si ya existe un estudio aceptado para ese polígono y {"done": False} en caso contrario.
    """
    accepted_study = db.query(models.AcceptedLayerStudyRequest).filter(
        models.AcceptedLayerStudyRequest.layer_id == str(polygon_id),
        models.AcceptedLayerStudyRequest.user_id == current_user.id
    ).first()
    
    return {"done": accepted_study is not None}

@app.get("/accepted_layer_study_request/by_layer/{layer_id}", response_model=AcceptedLayerStudyRequestResponse)
async def get_accepted_layer_study_request_by_layer(
    layer_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    accepted_study = db.query(models.AcceptedLayerStudyRequest).filter(
        models.AcceptedLayerStudyRequest.layer_id == layer_id,
        models.AcceptedLayerStudyRequest.user_id == current_user.id
    ).first()
    
    if accepted_study is None:
        raise HTTPException(status_code=404, detail="Accepted layer study request not found")
    
    return accepted_study