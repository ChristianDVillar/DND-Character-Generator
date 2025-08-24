from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Configuración
CHARACTERS_FILE = 'characters.json'

# Crear archivo de personajes si no existe
if not os.path.exists(CHARACTERS_FILE):
    with open(CHARACTERS_FILE, 'w', encoding='utf-8') as f:
        json.dump({}, f, ensure_ascii=False, indent=2)

def load_characters():
    """Cargar personajes desde el archivo JSON"""
    try:
        with open(CHARACTERS_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except:
        return {}

def save_characters(characters):
    """Guardar personajes en el archivo JSON"""
    with open(CHARACTERS_FILE, 'w', encoding='utf-8') as f:
        json.dump(characters, f, ensure_ascii=False, indent=2)

@app.route('/')
def index():
    """Página principal"""
    return render_template('index.html')

@app.route('/api/characters', methods=['GET'])
def get_characters():
    """Obtener lista de todos los personajes"""
    characters = load_characters()
    character_list = []
    for char_id, char_data in characters.items():
        character_list.append({
            'id': char_id,
            'name': char_data.get('name', 'Sin nombre'),
            'race': char_data.get('race', 'Sin raza'),
            'classes': char_data.get('classes', []),
            'created': char_data.get('created', ''),
            'updated': char_data.get('updated', '')
        })
    return jsonify(character_list)

@app.route('/api/characters', methods=['POST'])
def create_character():
    """Crear nuevo personaje"""
    try:
        character_data = request.json
        
        if not character_data or 'name' not in character_data:
            return jsonify({'error': 'Nombre del personaje es requerido'}), 400
        
        characters = load_characters()
        
        # Generar ID único
        char_id = f"char_{len(characters) + 1}_{int(datetime.now().timestamp())}"
        
        # Agregar metadatos
        character_data['id'] = char_id
        character_data['created'] = datetime.now().isoformat()
        character_data['updated'] = datetime.now().isoformat()
        
        characters[char_id] = character_data
        save_characters(characters)
        
        return jsonify({
            'message': 'Personaje creado exitosamente',
            'character_id': char_id,
            'character': character_data
        }), 201
        
    except Exception as e:
        return jsonify({'error': f'Error al crear personaje: {str(e)}'}), 500

@app.route('/api/characters/<char_id>', methods=['GET'])
def get_character(char_id):
    """Obtener personaje específico por ID"""
    characters = load_characters()
    
    if char_id not in characters:
        return jsonify({'error': 'Personaje no encontrado'}), 404
    
    return jsonify(characters[char_id])

@app.route('/api/characters/<char_id>', methods=['PUT'])
def update_character(char_id):
    """Actualizar personaje existente"""
    try:
        characters = load_characters()
        
        if char_id not in characters:
            return jsonify({'error': 'Personaje no encontrado'}), 404
        
        character_data = request.json
        character_data['updated'] = datetime.now().isoformat()
        character_data['id'] = char_id
        
        characters[char_id] = character_data
        save_characters(characters)
        
        return jsonify({
            'message': 'Personaje actualizado exitosamente',
            'character': character_data
        })
        
    except Exception as e:
        return jsonify({'error': f'Error al actualizar personaje: {str(e)}'}), 500

@app.route('/api/characters/<char_id>', methods=['DELETE'])
def delete_character(char_id):
    """Eliminar personaje"""
    try:
        characters = load_characters()
        
        if char_id not in characters:
            return jsonify({'error': 'Personaje no encontrado'}), 404
        
        deleted_char = characters.pop(char_id)
        save_characters(characters)
        
        return jsonify({
            'message': 'Personaje eliminado exitosamente',
            'deleted_character': deleted_char
        })
        
    except Exception as e:
        return jsonify({'error': f'Error al eliminar personaje: {str(e)}'}), 500

@app.route('/api/characters/search', methods=['GET'])
def search_characters():
    """Buscar personajes por nombre o raza"""
    query = request.args.get('q', '').lower()
    
    if not query:
        return jsonify([])
    
    characters = load_characters()
    results = []
    
    for char_id, char_data in characters.items():
        name = char_data.get('name', '').lower()
        race = char_data.get('race', '').lower()
        
        if query in name or query in race:
            results.append({
                'id': char_id,
                'name': char_data.get('name', 'Sin nombre'),
                'race': char_data.get('race', 'Sin raza'),
                'classes': char_data.get('classes', [])
            })
    
    return jsonify(results)

@app.route('/api/characters/export/<char_id>', methods=['GET'])
def export_character(char_id):
    """Exportar personaje a formato JSON descargable"""
    characters = load_characters()
    
    if char_id not in characters:
        return jsonify({'error': 'Personaje no encontrado'}), 404
    
    character = characters[char_id]
    
    # Crear respuesta con headers para descarga
    response = jsonify(character)
    response.headers['Content-Disposition'] = f'attachment; filename=character_{char_id}.json'
    response.headers['Content-Type'] = 'application/json'
    
    return response

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Obtener estadísticas de la aplicación"""
    characters = load_characters()
    
    total_characters = len(characters)
    races_count = {}
    classes_count = {}
    
    for char_data in characters.values():
        # Contar razas
        race = char_data.get('race', 'Desconocida')
        races_count[race] = races_count.get(race, 0) + 1
        
        # Contar clases
        classes = char_data.get('classes', [])
        for cls in classes:
            class_name = cls.get('name', 'Desconocida')
            classes_count[class_name] = classes_count.get(class_name, 0) + 1
    
    return jsonify({
        'total_characters': total_characters,
        'races_distribution': races_count,
        'classes_distribution': classes_count,
        'last_updated': datetime.now().isoformat()
    })

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint no encontrado'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Error interno del servidor'}), 500

if __name__ == '__main__':
    print("🏰 Generador de Personajes D&D 5e - Backend Python")
    print("🌐 Servidor iniciando en http://localhost:5000")
    print("📚 API endpoints disponibles:")
    print("   GET  /api/characters - Listar personajes")
    print("   POST /api/characters - Crear personaje")
    print("   GET  /api/characters/<id> - Obtener personaje")
    print("   PUT  /api/characters/<id> - Actualizar personaje")
    print("   DELETE /api/characters/<id> - Eliminar personaje")
    print("   GET  /api/characters/search?q=query - Buscar personajes")
    print("   GET  /api/characters/export/<id> - Exportar personaje")
    print("   GET  /api/stats - Estadísticas")
    print("\n🚀 Iniciando servidor...")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
