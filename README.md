# 🏰 Generador de Personajes D&D 5e

Una aplicación web completa para crear y gestionar personajes de Dungeons & Dragons 5ª Edición, con soporte para multiclass, equipamiento personalizado y contenido homebrew.

## ✨ Características Principales

### 🎭 Creación de Personajes
- **Razas Completas**: Todas las razas oficiales de D&D 5e con sus subrazas
- **Clases y Subclases**: Sistema completo de clases con todas las opciones disponibles
- **Multiclass**: Soporte completo para personajes con múltiples clases
- **Atributos**: Sistema de atributos con cálculo automático de modificadores
- **Trasfondos**: Todos los trasfondos oficiales incluidos

### ⚔️ Sistema de Equipamiento
- **Armas**: Catálogo completo de armas con propiedades y daño
- **Armaduras**: Diferentes tipos de armadura con cálculo automático de CA
- **Objetos**: Equipamiento variado para aventuras
- **Homebrew**: Sistema para agregar equipamiento personalizado

### 💾 Gestión de Personajes
- **Guardar/Cargar**: Sistema de persistencia local para personajes
- **Vista Previa**: Hoja de personaje completa en tiempo real
- **Exportación**: Preparado para exportar a PDF (en desarrollo)

## 🚀 Instalación y Uso

### Requisitos
- **Python 3.7+** instalado en tu sistema
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet para la primera carga

### Instalación Rápida (Windows)
1. Descarga todos los archivos del proyecto
2. Haz doble clic en `start.bat`
3. Espera a que se instalen las dependencias
4. El navegador se abrirá automáticamente en `http://localhost:5000`

### Instalación Manual
1. Abre una terminal en la carpeta del proyecto
2. Instala las dependencias: `pip install -r requirements.txt`
3. Ejecuta el servidor: `python app.py`
4. Abre tu navegador en `http://localhost:5000`

### Uso Básico
1. **Información Básica**: Completa nombre, jugador, trasfondo y alineamiento
2. **Raza**: Selecciona raza principal y subraza (si aplica)
3. **Clases**: Elige una o más clases con sus niveles y subclases
4. **Atributos**: Ajusta los valores de atributos (se calculan automáticamente los modificadores)
5. **Equipamiento**: Agrega armas, armaduras y objetos
6. **Generar**: Haz clic en "Generar Personaje" para ver la hoja completa

## 🎯 Funcionalidades Avanzadas

### Sistema de Multiclass
- Agrega múltiples clases con el botón "+ Agregar Clase"
- Cada clase puede tener su propio nivel y subclase
- El sistema calcula automáticamente el nivel total

### Equipamiento Homebrew
- Crea objetos personalizados con propiedades únicas
- Sistema integrado para armas, armaduras y objetos homebrew
- Marcado especial para identificar contenido personalizado

### Cálculos Automáticos
- **Modificadores de Atributos**: Se calculan automáticamente
- **Bonificaciones de Raza**: Se aplican automáticamente a los modificadores
- **Clase de Armadura**: Se calcula considerando armadura y modificador de destreza
- **Puntos de Vida**: Base + modificador de constitución por clase

## 📁 Estructura del Proyecto

```
DND/
├── app.py             # Servidor Flask (Backend Python)
├── requirements.txt   # Dependencias de Python
├── start.bat         # Script de inicio para Windows
├── templates/
│   └── index.html    # Página principal de la aplicación
├── styles.css         # Estilos CSS completos
├── data.js           # Datos de D&D 5e (razas, clases, equipamiento)
├── script.js         # Lógica principal de la aplicación (Frontend JavaScript)
├── characters.json   # Base de datos de personajes (se crea automáticamente)
└── README.md         # Este archivo
```

## 🎨 Diseño y UX

### Interfaz Moderna
- Diseño responsivo que funciona en todos los dispositivos
- Tema oscuro inspirado en la fantasía medieval
- Tipografías elegantes (Cinzel para títulos, Roboto para texto)
- Efectos visuales y animaciones suaves

### Experiencia de Usuario
- Formulario intuitivo con validación en tiempo real
- Modal para selección de equipamiento con búsqueda
- Vista previa del personaje en tiempo real
- Navegación clara y botones de acción prominentes

## 🔧 Personalización

### Agregar Nuevo Contenido
Para agregar nuevas razas, clases o equipamiento, edita el archivo `data.js`:

```javascript
// Agregar nueva raza
races["nueva-raza"] = {
    name: "Nueva Raza",
    subraces: [],
    abilityScoreIncrease: { str: 2 },
    traits: ["Nuevo Rasgo"]
};
```

### Modificar Estilos
Los estilos están organizados en `styles.css` con comentarios claros para facilitar la personalización.

## 🌟 Características Técnicas

### Tecnologías Utilizadas
- **Backend**: Python Flask con API REST
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Base de Datos**: JSON persistente en el servidor
- **API**: Endpoints RESTful para gestión de personajes
- **CORS**: Soporte para desarrollo local y remoto

### Compatibilidad
- Funciona en todos los navegadores modernos
- Diseño responsivo para móviles y tablets
- No requiere conexión a internet después de la carga inicial

## 🚧 Funcionalidades en Desarrollo

- **Exportación a PDF**: Integración con librerías como jsPDF
- **Más Contenido**: Expansiones y contenido adicional
- **Sistema de Spells**: Gestión de conjuros por clase
- **Calculadora de Combate**: Herramientas para combate avanzado

## 🔌 API Endpoints

La aplicación incluye una API REST completa:

- `GET /api/characters` - Listar todos los personajes
- `POST /api/characters` - Crear nuevo personaje
- `GET /api/characters/<id>` - Obtener personaje específico
- `PUT /api/characters/<id>` - Actualizar personaje
- `DELETE /api/characters/<id>` - Eliminar personaje
- `GET /api/characters/search?q=query` - Buscar personajes
- `GET /api/characters/export/<id>` - Exportar personaje a JSON
- `GET /api/stats` - Estadísticas de la aplicación

## 🤝 Contribuciones

Este proyecto está abierto a contribuciones. Si quieres agregar nuevas funcionalidades o mejorar el código existente:

1. Fork del proyecto
2. Crea una rama para tu feature
3. Commit de tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usar, modificar y distribuir libremente.

## 🙏 Agradecimientos

- Wizards of the Coast por crear D&D 5e
- Comunidad de D&D por el feedback y sugerencias
- Contribuidores del proyecto por sus mejoras

---

**¡Que tus dados siempre sean críticos! 🎲⚔️**
