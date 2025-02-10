import pandas as pd
from sqlalchemy.orm import Session
from models import Plantacion
from database import SessionLocal

def import_csv_to_db(file_path: str):
    # Leer el archivo CSV
    df = pd.read_csv(file_path)

    # Crear una sesión de base de datos
    db: Session = SessionLocal()

    try:
        # Iterar sobre las filas del DataFrame y agregar a la base de datos
        for _, row in df.iterrows():
            plantacion = Plantacion(
                id=row['Id'],
                especie=row['Especie1']
            )
            db.add(plantacion)
        
        # Confirmar los cambios
        db.commit()
    except Exception as e:
        db.rollback()
        print(f"Error al importar datos: {e}")
    finally:
        db.close()

# Llamar a la función para importar datos
import_csv_to_db('./BioBioMarcadores.csv')