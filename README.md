# 🧙‍♂️ Generador de Personajes D&D 5e

## 📖 Descripción

Un generador completo de personajes para Dungeons & Dragons 5ª Edición, desarrollado con **Python Flask** (backend) y **JavaScript ES6+** (frontend). Permite crear personajes con todas las razas, clases y subclases oficiales, incluyendo sistema de hechizos, equipamiento y exportación a PDF.

## ✨ Características Principales

### 🎭 **Sistema de Personajes**
- **Razas Completas**: Todas las razas oficiales de D&D 5e + expansiones
- **Clases y Subclases**: Sistema completo con multiclassing
- **Atributos Dinámicos**: Cálculo automático de modificadores y estadísticas
- **Sistema de Niveles**: Soporte para niveles 1-20

### 🧙‍♂️ **Sistema de Hechizos**
- **Hechizos por Clase**: Filtrado automático según clase y nivel
- **Soporte de Subclases**: Funciona correctamente con especializaciones
- **Tooltips Informativos**: Descripciones completas de hechizos
- **Gestión de Hechizos**: Agregar/remover hechizos del personaje

### ⚔️ **Características de Combate**
- **Cálculo Automático**: HP, CA, Iniciativa, Percepción Pasiva
- **Bonus de Proficiencia**: Actualización automática por nivel
- **Resistencias**: Sistema de resistencias por raza

### 🛡️ **Sistema de Equipamiento**
- **Categorías**: Armas, Armaduras, Objetos
- **Equipamiento Homebrew**: Crear objetos personalizados
- **Búsqueda Inteligente**: Filtrado y búsqueda de equipamiento

### 📄 **Exportación**
- **PDF Profesional**: Hoja de personaje completa
- **JSON**: Exportación de datos del personaje
- **Vista Previa**: Generación en tiempo real

## 🚀 Tecnologías Utilizadas

### **Backend**
- **Python 3.8+**
- **Flask**: Servidor web y API REST
- **Flask-CORS**: Manejo de solicitudes cross-origin

### **Frontend**
- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsive y animaciones
- **JavaScript ES6+**: Lógica de aplicación modular
- **jsPDF**: Generación de PDFs en el cliente

### **Arquitectura**
- **Modular**: Código organizado en módulos ES6
- **MVC**: Separación clara de responsabilidades
- **Responsive**: Diseño adaptable a todos los dispositivos

## 📁 Estructura del Proyecto

```
DND-Character-Generator/
├── app.py                          # Servidor Flask
├── requirements.txt                # Dependencias Python
├── start.bat                      # Script de inicio (Windows)
├── characters.json                # Base de datos de personajes
├── static/                        # Archivos estáticos
│   ├── data.js                   # Datos de D&D 5e
│   ├── styles.css                # Estilos CSS
│   └── js/                       # Módulos JavaScript
│       ├── config.js             # Configuración global
│       ├── main.js               # Aplicación principal
│       └── modules/              # Módulos especializados
│           ├── Character.js      # Clase Personaje
│           ├── CombatCalculator.js # Cálculos de combate
│           ├── PDFExporter.js    # Exportación a PDF
│           ├── SpellManager.js   # Gestión de hechizos
│           └── Utils.js          # Utilidades generales
├── templates/                     # Plantillas HTML
│   └── index.html                # Página principal
└── README.md                      # Documentación
```

## 🛠️ Instalación y Uso

### **Requisitos Previos**
- Python 3.8 o superior
- Navegador web moderno

### **Instalación**

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/ChristianDVillar/DND-Character-Generator.git
   cd DND-Character-Generator
   ```

2. **Instalar dependencias**
   ```bash
   pip install -r requirements.txt
   ```

3. **Ejecutar la aplicación**
   ```bash
   python app.py
   ```
   
   O en Windows:
   ```bash
   start.bat
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5000
   ```

## 🎯 Uso del Sistema

### **1. Crear Personaje**
- Seleccionar raza y subraza
- Elegir clase(es) y subclase(s)
- Configurar atributos
- Seleccionar equipamiento

### **2. Sistema de Hechizos**
- Hacer clic en "📚 Seleccionar Hechizos"
- Los hechizos se filtran automáticamente por clase y nivel
- Hover sobre hechizos para ver descripciones
- Agregar/remover hechizos del personaje

### **3. Exportar Personaje**
- Generar vista previa
- Exportar a PDF o JSON
- Guardar en base de datos local

## 🔧 Características Técnicas

### **Sistema de Hechizos Inteligente**
- **Detección Automática**: Identifica clases y subclases
- **Filtrado por Nivel**: Solo muestra hechizos disponibles
- **Mapeo de Subclases**: Conecta subclases con clases principales
- **Lectura del Formulario**: Obtiene datos en tiempo real

### **Arquitectura Modular**
- **Separación de Responsabilidades**: Cada módulo tiene una función específica
- **Reutilización de Código**: Funciones utilitarias centralizadas
- **Mantenibilidad**: Código fácil de mantener y extender

### **Optimización de Rendimiento**
- **Debounce**: Evita llamadas excesivas a funciones
- **Lazy Loading**: Carga de datos bajo demanda
- **Caché Inteligente**: Almacenamiento eficiente de datos

## 🐛 Solución de Problemas

### **Hechizos No Se Muestran**
- Verificar que se haya seleccionado una clase
- Comprobar que la clase tenga hechizos disponibles
- Revisar la consola del navegador para logs de depuración

### **Errores de Carga**
- Verificar que Python esté instalado correctamente
- Comprobar que las dependencias estén instaladas
- Revisar que el puerto 5000 esté disponible

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Christian David Villar Colodro**
- GitHub: [@ChristianDVillar](https://github.com/ChristianDVillar)
- LinkedIn: [Christian David Villar Colodro](https://www.linkedin.com/in/christian-david-villar-colodro/)
- Email: christiandvillar@gmail.com

## 🙏 Agradecimientos

- **Wizards of the Coast** por crear D&D 5e
- **Comunidad D&D** por el feedback y sugerencias
- **Contribuidores** que han ayudado a mejorar el proyecto

## 📊 Estado del Proyecto

- ✅ **Sistema de Personajes**: Completamente funcional
- ✅ **Sistema de Hechizos**: Completamente funcional
- ✅ **Sistema de Equipamiento**: Completamente funcional
- ✅ **Exportación PDF**: Completamente funcional
- ✅ **Arquitectura Modular**: Completamente funcional
- 🔄 **Base de Datos**: En desarrollo
- 🔄 **Autenticación**: Planificado para futuras versiones

---

**¡Disfruta creando tus personajes de D&D! 🎲⚔️**
