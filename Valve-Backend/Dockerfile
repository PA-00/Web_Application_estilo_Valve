# Imagen base con Python
FROM python:3.13-slim

# Evitar archivos .pyc y forzar logs en stdout
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Actualiza pip e instala dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -r requirements.txt

# Copia el código (si ya existe; al inicio la carpeta está vacía y no pasa nada)
COPY . .

# Puerto de desarrollo de Django
EXPOSE 8000

# Comando por defecto (Django dev server)
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
