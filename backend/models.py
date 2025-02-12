from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Numeric, Text, TIMESTAMP, func
from database import Base

class Questions(Base):
    __tablename__ = 'questions'
    id = Column(Integer, primary_key=True, index=True)

class Choices(Base):
    __tablename__ = 'choices'
    id = Column(Integer, primary_key=True, index=True)
    choice_text = Column(String, index=True)
    is_correct = Column(Boolean, default=False)
    question_id = Column(Integer, ForeignKey("questions.id"))

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False, index=True)
    email = Column(String, unique=True, nullable=False, index=True)
    password = Column(String, nullable=False)
    public_mail = Column(String, nullable=True)
    company_name = Column(String, nullable=True)
    company_description = Column(String, nullable=True)
    company_url = Column(String, nullable=True)

class Plantacion(Base):
    __tablename__ = "plantaciones"

    id = Column(Integer, primary_key=True, index=True)
    especie = Column(String, index=True)

class PolygonSubmission(Base):
    __tablename__ = "polygon_submissions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    polygon = Column(Text)  # Aquí se almacenará el GeoJSON como cadena
    submitted_at = Column(TIMESTAMP, server_default=func.now())

...
class LayerStudyRequest(Base):
    __tablename__ = "layer_study_requests"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    layer_id = Column(String)  # Por ejemplo, properties.Id
    url = Column(String)       # URL del mbtile server
    x_coord = Column(Numeric)  # Longitud (lng) o X
    y_coord = Column(Numeric)  # Latitud (lat) o Y
    submitted_at = Column(TIMESTAMP, server_default=func.now())