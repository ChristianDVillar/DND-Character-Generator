@echo off
echo 🏰 Generador de Personajes D&D 5e - Iniciando...
echo.

echo 📦 Instalando dependencias de Python...
pip install -r requirements.txt

echo.
echo 🚀 Iniciando servidor Flask...
echo 🌐 La aplicación estará disponible en: http://localhost:5000
echo 📱 Presiona Ctrl+C para detener el servidor
echo.

python app.py

pause
