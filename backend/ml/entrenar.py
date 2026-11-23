
from pathlib import Path

import joblib  # type: ignore
import pandas as pd  # type: ignore
from sklearn.feature_extraction.text import TfidfVectorizer  # type: ignore
from sklearn.linear_model import LogisticRegression  # type: ignore
from sklearn.metrics import classification_report  # type: ignore
from sklearn.model_selection import train_test_split  # type: ignore
from sklearn.pipeline import Pipeline  # type: ignore

# Campo que utilizará SentimentAI para analizar los comentarios
CAMPOS = {"comentario": "texto"}
OBJETIVO = "etiqueta"

# Ruta de la carpeta donde se encuentra este archivo
CARPETA = Path(__file__).resolve().parent

# Cargar los datos desde el archivo CSV
datos = pd.read_csv(CARPETA / "datos.csv")

# Separar las entradas y las etiquetas
X = datos[list(CAMPOS)]
y = datos[OBJETIVO]

# Preparación del texto y algoritmo de clasificación
preparacion = TfidfVectorizer()

pipeline = Pipeline([
    ("preparacion", preparacion),
    ("modelo", LogisticRegression(max_iter=1000)),
])

# Dividir los datos en entrenamiento y prueba
X_ent, X_prueba, y_ent, y_prueba = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Entrenar el modelo con los datos de entrenamiento
pipeline.fit(X_ent["comentario"], y_ent)

# Evaluar el modelo con los datos de prueba
predicciones = pipeline.predict(X_prueba["comentario"])

print("Resultados de la evaluación del modelo:")
print(classification_report(y_prueba, predicciones))

# Entrenar nuevamente con todos los datos disponibles
pipeline.fit(X["comentario"], y)

# Guardar el modelo entrenado y los campos utilizados
joblib.dump(
    {"pipeline": pipeline, "campos": CAMPOS},
    CARPETA / "modelo.joblib"
)

print("Modelo guardado en ml/modelo.joblib")
