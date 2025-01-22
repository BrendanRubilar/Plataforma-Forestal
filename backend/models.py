from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Numeric, Text, TIMESTAMP, func
from sqlalchemy.orm import relationship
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
    company_ig = Column(String, nullable=True)
    company_fc = Column(String, nullable=True)
    company_tk = Column(String, nullable=True)

    publications = relationship("Publication", back_populates="user")

class Publication(Base):
    __tablename__ = "publications"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    region = Column(String(255), nullable=False)
    street = Column(String(255), nullable=False)
    number = Column(String(50), nullable=False)
    description = Column(String(255), nullable=False)
    price = Column(Numeric, nullable=False)
    square_meters = Column(Numeric, nullable=False)
    location = Column(String(255), nullable=False)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now(), nullable=False)
    map_coords = Column(String(255), nullable=False)

    user = relationship("User", back_populates="publications")