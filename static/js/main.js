/**
 * Aplicación principal del Generador de Personajes D&D 5e
 * Versión optimizada y modular
 */

// Configuración global
const CONFIG = {
    API_BASE_URL: 'http://localhost:5000/api',
    DEBOUNCE_DELAY: 300,
    MAX_CLASSES: 5,
    DEFAULT_ATTRIBUTE_VALUE: 10
};

// Instancia global del personaje
let currentCharacter = null;
let spellManager = null;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApplication();
});

/**
 * Inicializar la aplicación
 */
function initializeApplication() {
    try {
        // Crear instancia del personaje
        currentCharacter = new Character();
        
        // Crear instancia del gestor de hechizos
        spellManager = new SpellManager(currentCharacter);
        
        // Inicializar componentes
        initializeForm();
        setupEventListeners();
        updateUI();
        
        // Cargar personajes guardados
        loadCharactersFromStorage();
        
        console.log('Aplicación inicializada correctamente');
        
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        Utils.showNotification('Error al inicializar la aplicación', 'error');
    }
}

/**
 * Inicializar el formulario
 */
function initializeForm() {
    populateRaceSelect();
    populateClassSelects();
    populateBackgroundSelect();
    populateAlignmentSelect();
}

/**
 * Poblar select de razas
 */
function populateRaceSelect() {
    const raceSelect = document.getElementById('race');
    const raceFilter = document.getElementById('raceFilter');
    const raceCount = document.getElementById('raceCount');
    
    if (!raceSelect) return;
    
    // Limpiar opciones existentes
    raceSelect.innerHTML = '<option value="">Selecciona una raza</option>';
    
    // Obtener todas las razas
    const allRaces = Object.keys(DnDData.races);
    const selectedSource = raceFilter ? raceFilter.value : '';
    
    // Filtrar por fuente si se seleccionó una
    const filteredRaces = selectedSource ? 
        allRaces.filter(raceKey => DnDData.races[raceKey].source === selectedSource) : 
        allRaces;
    
    // Agregar razas filtradas
    filteredRaces.forEach(raceKey => {
        const race = DnDData.races[raceKey];
        const option = document.createElement('option');
        option.value = raceKey;
        option.textContent = race.name;
        raceSelect.appendChild(option);
    });
    
    // Mostrar contador de razas
    if (raceCount) {
        if (selectedSource) {
            raceCount.textContent = `${filteredRaces.length} raza(s) disponible(s)`;
        } else {
            raceCount.textContent = `${filteredRaces.length} razas totales disponibles`;
        }
    }
    
    // Limpiar selección actual
    raceSelect.value = '';
    updateSubraceOptions();
}

/**
 * Poblar selects de clases
 */
function populateClassSelects() {
    const classSelects = document.querySelectorAll('.class-select');
    classSelects.forEach(select => {
        Object.keys(DnDData.classes).forEach(classKey => {
            const classData = DnDData.classes[classKey];
            const option = document.createElement('option');
            option.value = classKey;
            option.textContent = classData.name;
            select.appendChild(option);
        });
    });
}

/**
 * Poblar select de trasfondos
 */
function populateBackgroundSelect() {
    const backgroundSelect = document.getElementById('background');
    if (!backgroundSelect) return;
    
    backgroundSelect.innerHTML = '<option value="">Selecciona un trasfondo</option>';
    Object.keys(DnDData.backgrounds).forEach(bgKey => {
        const bg = DnDData.backgrounds[bgKey];
        const option = document.createElement('option');
        option.value = bgKey;
        option.textContent = bg.name;
        backgroundSelect.appendChild(option);
    });
}

/**
 * Poblar select de alineamientos
 */
function populateAlignmentSelect() {
    const alignmentSelect = document.getElementById('alignment');
    if (!alignmentSelect) return;
    
    const alignments = [
        'Legal-Bueno', 'Neutral-Bueno', 'Caótico-Bueno',
        'Legal-Neutral', 'Neutral-Neutral', 'Caótico-Neutral',
        'Legal-Maligno', 'Neutral-Maligno', 'Caótico-Maligno'
    ];
    
    alignmentSelect.innerHTML = '<option value="">Selecciona un alineamiento</option>';
    alignments.forEach(alignment => {
        const option = document.createElement('option');
        option.value = alignment;
        option.textContent = alignment;
        alignmentSelect.appendChild(option);
    });
}

/**
 * Configurar event listeners
 */
function setupEventListeners() {
    // Event listeners para atributos
    setupAttributeEventListeners();
    
    // Event listeners para raza y subraza
    setupRaceEventListeners();
    
    // Event listeners para clases
    setupClassEventListeners();
    
    // Event listeners para equipamiento
    setupEquipmentEventListeners();
    
    // Event listeners para hechizos
    setupSpellEventListeners();
    
    // Event listeners para formulario
    setupFormEventListeners();
    
    // Event listeners para modales
    setupModalEventListeners();
}

/**
 * Configurar event listeners de atributos
 */
function setupAttributeEventListeners() {
    const attributeInputs = document.querySelectorAll('.attribute input');
    attributeInputs.forEach(input => {
        input.addEventListener('input', Utils.debounce(updateAttributeModifiers, CONFIG.DEBOUNCE_DELAY));
    });
    
    // Event listener para inspiración
    const inspirationCheckbox = document.getElementById('inspiration');
    if (inspirationCheckbox) {
        inspirationCheckbox.addEventListener('change', function() {
            currentCharacter.inspiration = this.checked;
        });
    }
}

/**
 * Configurar event listeners de raza
 */
function setupRaceEventListeners() {
    const raceSelect = document.getElementById('race');
    const subraceSelect = document.getElementById('subrace');
    const raceFilter = document.getElementById('raceFilter');
    
    if (raceSelect) {
        raceSelect.addEventListener('change', function() {
            updateSubraceOptions();
            updateAttributeModifiers();
            if (spellManager) {
                spellManager.updateAvailableSpells();
            }
        });
    }
    
    if (subraceSelect) {
        subraceSelect.addEventListener('change', function() {
            updateAttributeModifiers();
            if (spellManager) {
                spellManager.updateAvailableSpells();
            }
        });
    }
    
    if (raceFilter) {
        raceFilter.addEventListener('change', Utils.debounce(filterRacesBySource, CONFIG.DEBOUNCE_DELAY));
    }
}

/**
 * Configurar event listeners de clases
 */
function setupClassEventListeners() {
    const addClassBtn = document.getElementById('addClass');
    if (addClassBtn) {
        addClassBtn.addEventListener('click', addClass);
    }
}

/**
 * Configurar event listeners de equipamiento
 */
function setupEquipmentEventListeners() {
    const equipmentSearch = document.getElementById('equipmentSearch');
    if (equipmentSearch) {
        equipmentSearch.addEventListener('input', Utils.debounce(function() {
            searchAndDisplayEquipment(this.value);
        }, CONFIG.DEBOUNCE_DELAY));
    }
}

/**
 * Configurar event listeners de hechizos
 */
function setupSpellEventListeners() {
    const addSpellBtn = document.getElementById('addSpell');
    if (addSpellBtn) {
        addSpellBtn.addEventListener('click', () => spellManager.openSpellModal());
    }
}

/**
 * Configurar event listeners del formulario
 */
function setupFormEventListeners() {
    // Event listeners para botones de acción
    const generateBtn = document.getElementById('generateCharacter');
    const saveBtn = document.getElementById('saveCharacter');
    const loadBtn = document.getElementById('loadCharacter');
    const listBtn = document.getElementById('listCharacters');
    const exportBtn = document.getElementById('exportCharacter');
    const exportPdfBtn = document.getElementById('exportToPDF');
    
    if (generateBtn) generateBtn.addEventListener('click', generateCharacter);
    if (saveBtn) saveBtn.addEventListener('click', saveCharacter);
    if (loadBtn) loadBtn.addEventListener('click', loadCharacter);
    if (listBtn) listBtn.addEventListener('click', listCharacters);
    if (exportBtn) exportBtn.addEventListener('click', exportCharacter);
    if (exportPdfBtn) exportPdfBtn.addEventListener('click', exportToPDF);
}

/**
 * Configurar event listeners de modales
 */
function setupModalEventListeners() {
    // Modal de equipamiento
    const equipmentModal = document.getElementById('equipmentModal');
    if (equipmentModal) {
        equipmentModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeEquipmentModal();
            }
        });
    }
    
    // Modal de hechizos
    const spellModal = document.getElementById('spellModal');
    if (spellModal) {
        spellModal.addEventListener('click', function(e) {
            if (e.target === this) {
                spellManager.closeSpellModal();
            }
        });
        
        // Event listener para el botón de cerrar
        const closeSpellBtn = document.getElementById('closeSpellModal');
        if (closeSpellBtn) {
            closeSpellBtn.addEventListener('click', () => spellManager.closeSpellModal());
        }
    }
}

/**
 * Actualizar modificadores de atributos
 */
function updateAttributeModifiers() {
    if (!currentCharacter) return;
    
    const attributes = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
    
    attributes.forEach(attr => {
        const input = document.getElementById(attr);
        const modifierSpan = document.getElementById(attr + 'Mod');
        
        if (input && modifierSpan) {
            const value = parseInt(input.value) || CONFIG.DEFAULT_ATTRIBUTE_VALUE;
            currentCharacter.attributes[attr] = value;
            
            const modifier = currentCharacter.getAttributeModifierWithRace(attr);
            const modifierText = modifier >= 0 ? `+${modifier}` : `${modifier}`;
            
            // Cambiar color del modificador según el valor
            if (modifier >= 0) {
                modifierSpan.style.color = '#00ff88'; // Verde para positivo
            } else if (modifier >= -2) {
                modifierSpan.style.color = '#ffd700'; // Dorado para -1 a -2
            } else {
                modifierSpan.style.color = '#ff6b35'; // Naranja para -3 o menor
            }
            
            modifierSpan.textContent = modifierText;
        }
    });
    
    // Actualizar características de combate
    updateCombatStats();
}

/**
 * Actualizar características de combate
 */
function updateCombatStats() {
    if (!currentCharacter) return;
    
    const combatCalculator = new CombatCalculator(currentCharacter);
    const stats = combatCalculator.calculateAllCombatStats();
    
    // Actualizar UI
    updateCombatStatsUI(stats);
}

/**
 * Actualizar UI de estadísticas de combate
 */
function updateCombatStatsUI(stats) {
    const elements = {
        proficiencyBonus: document.getElementById('proficiencyBonus'),
        passivePerception: document.getElementById('passivePerception'),
        initiative: document.getElementById('initiative'),
        armorClass: document.getElementById('armorClass'),
        hitPoints: document.getElementById('hitPoints'),
        hitDice: document.getElementById('hitDice'),
        speed: document.getElementById('speed')
    };
    
    if (elements.proficiencyBonus) {
        elements.proficiencyBonus.textContent = `+${stats.proficiencyBonus}`;
    }
    
    if (elements.initiative) {
        elements.initiative.textContent = stats.initiative >= 0 ? `+${stats.initiative}` : `${stats.initiative}`;
    }
    
    if (elements.passivePerception) {
        elements.passivePerception.textContent = stats.passivePerception.toString();
    }
    
    if (elements.armorClass) {
        elements.armorClass.textContent = stats.armorClass.toString();
    }
    
    if (elements.hitPoints) {
        elements.hitPoints.textContent = stats.hitPoints.toString();
    }
    
    if (elements.hitDice) {
        elements.hitDice.textContent = stats.hitDice || '1d8';
    }
    
    if (elements.speed) {
        elements.speed.textContent = `${stats.speed} pies`;
    }
}

/**
 * Actualizar opciones de subraza
 */
function updateSubraceOptions() {
    const raceSelect = document.getElementById('race');
    const subraceGroup = document.getElementById('subraceGroup');
    const subraceSelect = document.getElementById('subrace');
    const raceSource = document.getElementById('raceSource');
    const subraceSource = document.getElementById('subraceSource');
    
    if (!raceSelect || !subraceGroup || !subraceSelect) return;
    
    // Limpiar opciones anteriores
    subraceSelect.innerHTML = '<option value="">Selecciona una subraza</option>';
    if (subraceSource) subraceSource.textContent = '';
    
    const selectedRace = raceSelect.value;
    if (selectedRace) {
        const race = DnDData.races[selectedRace];
        
        // Mostrar fuente de la raza
        if (raceSource) {
            raceSource.textContent = `Fuente: ${race.source}`;
        }
        
        // Actualizar estado del personaje
        currentCharacter.race = selectedRace;
        currentCharacter.subrace = '';
        
        if (race.subraces && race.subraces.length > 0) {
            subraceGroup.style.display = 'block';
            
            race.subraces.forEach(subraceKey => {
                const subrace = DnDData.subraces[subraceKey];
                const option = document.createElement('option');
                option.value = subraceKey;
                option.textContent = subrace.name;
                subraceSelect.appendChild(option);
            });
        } else {
            subraceGroup.style.display = 'none';
        }
    } else {
        if (raceSource) raceSource.textContent = '';
        subraceGroup.style.display = 'none';
        currentCharacter.race = '';
        currentCharacter.subrace = '';
    }
}

/**
 * Actualizar fuente de la subraza
 */
function updateSubraceSource() {
    const subraceSelect = document.getElementById('subrace');
    const subraceSource = document.getElementById('subraceSource');
    
    if (!subraceSelect || !subraceSource) return;
    
    const selectedSubrace = subraceSelect.value;
    if (selectedSubrace) {
        const subrace = DnDData.subraces[selectedSubrace];
        subraceSource.textContent = `Fuente: ${subrace.source}`;
        currentCharacter.subrace = selectedSubrace;
    } else {
        subraceSource.textContent = '';
        currentCharacter.subrace = '';
    }
}

/**
 * Filtrar razas por fuente
 */
function filterRacesBySource() {
    populateRaceSelect();
}

// Exportar función para uso en HTML
window.filterRacesBySource = filterRacesBySource;
window.updateSubraceOptions = updateSubraceOptions;
window.updateSubraceSource = updateSubraceSource;

/**
 * Generar personaje
 */
function generateCharacter() {
    try {
        // Recopilar datos del formulario
        collectFormData();
        
        // Validar personaje
        const errors = currentCharacter.getValidationErrors();
        if (errors.length > 0) {
            Utils.showNotification(`Errores de validación: ${errors.join(', ')}`, 'error');
            return;
        }
        
        // Mostrar vista previa
        displayCharacterPreview();
        
        Utils.showNotification('Personaje generado exitosamente', 'success');
        
    } catch (error) {
        console.error('Error al generar personaje:', error);
        Utils.showNotification('Error al generar el personaje', 'error');
    }
}

/**
 * Recopilar datos del formulario
 */
function collectFormData() {
    // Información básica
    currentCharacter.name = getFormValue('characterName');
    currentCharacter.playerName = getFormValue('playerName');
    currentCharacter.background = getFormValue('background');
    currentCharacter.alignment = getFormValue('alignment');
    
    // Clases
    currentCharacter.classes = collectClassesData();
    
    // Atributos
    const attributes = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
    attributes.forEach(attr => {
        currentCharacter.attributes[attr] = parseInt(getFormValue(attr)) || CONFIG.DEFAULT_ATTRIBUTE_VALUE;
    });
}

/**
 * Obtener valor del formulario
 */
function getFormValue(id) {
    const element = document.getElementById(id);
    return element ? element.value : '';
}

/**
 * Recopilar datos de clases
 */
function collectClassesData() {
    const classes = [];
    const classEntries = document.querySelectorAll('.class-entry');
    
    classEntries.forEach(entry => {
        const classSelect = entry.querySelector('.class-select');
        const levelInput = entry.querySelector('.level-input');
        const subclassSelect = entry.querySelector('.subclass-select');
        
        if (classSelect && classSelect.value) {
            classes.push({
                name: classSelect.value, // Clase principal (ej: "mago")
                level: parseInt(levelInput ? levelInput.value : 1) || 1,
                subclass: subclassSelect && subclassSelect.value ? subclassSelect.value : null
            });
        }
    });
    
    return classes;
}

/**
 * Mostrar vista previa del personaje
 */
function displayCharacterPreview() {
    const previewSection = document.getElementById('characterPreview');
    const characterSheet = document.getElementById('characterSheet');
    
    if (!previewSection || !characterSheet) return;
    
    // Generar HTML de la vista previa
    characterSheet.innerHTML = generateCharacterPreviewHTML();
    
    // Mostrar sección
    previewSection.style.display = 'block';
}

/**
 * Generar HTML de vista previa del personaje
 */
function generateCharacterPreviewHTML() {
    const combatStats = new CombatCalculator(currentCharacter).calculateAllCombatStats();
    
    return `
        <div class="character-header">
            <div class="character-name">${Utils.sanitizeHtml(currentCharacter.name)}</div>
            <div class="character-details">
                ${currentCharacter.race} ${currentCharacter.subrace ? `(${DnDData.subraces[currentCharacter.subrace]?.name})` : ''} 
                ${currentCharacter.classes.map(cls => `${DnDData.classes[cls.name]?.name} ${cls.level}`).join(' / ')} 
                Nivel ${currentCharacter.totalLevel}
            </div>
            <div class="character-details">
                ${currentCharacter.background ? DnDData.backgrounds[currentCharacter.background]?.name : ''} 
                ${currentCharacter.alignment ? `• ${currentCharacter.alignment.replace('-', ' ')}` : ''}
            </div>
        </div>
        
        <div class="character-stats">
            <div class="stat-section">
                <h3>Atributos</h3>
                ${Object.entries(currentCharacter.attributes).map(([attr, value]) => {
                    const modifier = Utils.calculateModifier(value);
                    return `<div class="stat-item">
                        <span class="stat-label">${getAttributeDisplayName(attr)}</span>
                        <span class="stat-value">${value} (${modifier >= 0 ? '+' : ''}${modifier})</span>
                    </div>`;
                }).join('')}
            </div>
            
            <div class="stat-section">
                <h3>Combate</h3>
                <div class="stat-item">
                    <span class="stat-label">Puntos de Vida</span>
                    <span class="stat-value">${combatStats.hitPoints}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Clase de Armadura</span>
                    <span class="stat-value">${combatStats.armorClass}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Iniciativa</span>
                    <span class="stat-value">${combatStats.initiative >= 0 ? '+' : ''}${combatStats.initiative}</span>
                </div>
            </div>
            
            <div class="stat-section">
                <h3>Equipamiento</h3>
                ${generateEquipmentPreviewHTML()}
            </div>
        </div>
    `;
}

/**
 * Generar HTML de vista previa de equipamiento
 */
function generateEquipmentPreviewHTML() {
    let html = '';
    
    if (currentCharacter.equipment.weapons.length > 0) {
        html += `<div class="stat-item">
            <span class="stat-label">Armas</span>
            <span class="stat-value">${currentCharacter.equipment.weapons.map(w => w.name).join(', ')}</span>
        </div>`;
    }
    
    if (currentCharacter.equipment.armor.length > 0) {
        html += `<div class="stat-item">
            <span class="stat-label">Armadura</span>
            <span class="stat-value">${currentCharacter.equipment.armor.map(a => a.name).join(', ')}</span>
        </div>`;
    }
    
    if (currentCharacter.equipment.items.length > 0) {
        html += `<div class="stat-item">
            <span class="stat-label">Objetos</span>
            <span class="stat-value">${currentCharacter.equipment.items.map(i => i.name).join(', ')}</span>
        </div>`;
    }
    
    return html || '<div class="stat-item"><span class="stat-label">Sin equipamiento</span></div>';
}

/**
 * Obtener nombre de visualización del atributo
 */
function getAttributeDisplayName(attr) {
    const names = {
        str: 'Fuerza',
        dex: 'Destreza',
        con: 'Constitución',
        int: 'Inteligencia',
        wis: 'Sabiduría',
        cha: 'Carisma'
    };
    return names[attr] || attr;
}

/**
 * Exportar a PDF
 */
function exportToPDF() {
    try {
        if (!currentCharacter.isValid()) {
            const errors = currentCharacter.getValidationErrors();
            Utils.showNotification(`Por favor completa: ${errors.join(', ')}`, 'warning');
            return;
        }
        
        const pdfExporter = new PDFExporter(currentCharacter);
        const result = pdfExporter.export();
        
        Utils.showNotification(`Ficha exportada como: ${result.fileName}`, 'success');
        
    } catch (error) {
        console.error('Error al exportar PDF:', error);
        Utils.showNotification(error.message, 'error');
    }
}

/**
 * Actualizar lista de equipamiento
 */
function updateEquipmentList() {
    // Esta función se implementará cuando se complete la migración del equipamiento
    // Por ahora, solo actualizamos la vista previa
    const equipmentPreview = document.getElementById('equipmentPreview');
    if (equipmentPreview) {
        equipmentPreview.innerHTML = generateEquipmentPreviewHTML();
    }
}

/**
 * Actualizar toda la UI
 */
function updateUI() {
    updateAttributeModifiers();
    updateCombatStats();
    
    // Actualizar lista de equipamiento
    updateEquipmentList();
    
    // Actualizar lista de hechizos
    if (spellManager) {
        spellManager.updateCharacterSpellList();
    }
}

/**
 * Cargar personajes desde el almacenamiento
 */
function loadCharactersFromStorage() {
    // Esta función se implementará cuando se complete la migración del almacenamiento
    // Por ahora, solo es un placeholder
    console.log('Función de carga de personajes no implementada aún');
}

/**
 * Agregar nueva clase
 */
function addClass() {
    const classesContainer = document.getElementById('classesContainer');
    if (!classesContainer) return;
    
    const classEntry = document.createElement('div');
    classEntry.className = 'class-entry';
    classEntry.innerHTML = `
        <div class="form-group">
            <label>Clase:</label>
            <select class="class-select" onchange="updateSubclassOptions(this)">
                <option value="">Selecciona una clase</option>
            </select>
        </div>
        <div class="form-group">
            <label>Nivel:</label>
            <input type="number" class="level-input" min="1" max="20" value="1">
        </div>
        <div class="form-group subclass-group" style="display: none;">
            <label>Subclase:</label>
            <select class="subclass-select">
                <option value="">Selecciona una subclase</option>
            </select>
        </div>
        <button type="button" class="btn btn-small btn-danger" onclick="removeClass(this)">×</button>
    `;
    
    classesContainer.appendChild(classEntry);
    
    // Poblar el nuevo select de clase
    const newClassSelect = classEntry.querySelector('.class-select');
    Object.keys(DnDData.classes).forEach(classKey => {
        const classData = DnDData.classes[classKey];
        const option = document.createElement('option');
        option.value = classKey;
        option.textContent = classData.name;
        newClassSelect.appendChild(option);
    });
}

/**
 * Remover clase
 */
function removeClass(button) {
    const classEntry = button.closest('.class-entry');
    if (classEntry) {
        classEntry.remove();
    }
}

/**
 * Actualizar opciones de subclase
 */
function updateSubclassOptions(classSelect) {
    const classEntry = classSelect.closest('.class-entry');
    const subclassGroup = classEntry.querySelector('.subclass-group');
    const subclassSelect = classEntry.querySelector('.subclass-select');
    
    if (!subclassGroup || !subclassSelect) return;
    
    // Limpiar opciones anteriores
    subclassSelect.innerHTML = '<option value="">Selecciona una subclase</option>';
    
    const selectedClass = classSelect.value;
    if (selectedClass && DnDData.classes[selectedClass] && DnDData.classes[selectedClass].subclasses) {
        const subclasses = DnDData.classes[selectedClass].subclasses;
        if (subclasses.length > 0) {
            subclassGroup.style.display = 'block';
            
            subclasses.forEach(subclassKey => {
                const subclass = DnDData.subclasses[subclassKey];
                if (subclass) {
                    const option = document.createElement('option');
                    option.value = subclassKey;
                    option.textContent = subclass.name;
                    subclassSelect.appendChild(option);
                }
            });
        } else {
            subclassGroup.style.display = 'none';
        }
    } else {
        subclassGroup.style.display = 'none';
    }
}

/**
 * Agregar equipamiento
 */
function addEquipment(type) {
    const equipmentModal = document.getElementById('equipmentModal');
    if (equipmentModal) {
        equipmentModal.classList.add('show');
        // Aquí se implementará la lógica para mostrar equipamiento del tipo seleccionado
        console.log(`Agregando equipamiento de tipo: ${type}`);
    }
}

/**
 * Cerrar modal de equipamiento
 */
function closeEquipmentModal() {
    const equipmentModal = document.getElementById('equipmentModal');
    if (equipmentModal) {
        equipmentModal.classList.remove('show');
    }
}

/**
 * Buscar y mostrar equipamiento
 */
function searchAndDisplayEquipment(query) {
    // Esta función se implementará cuando se complete la migración del equipamiento
    console.log(`Buscando equipamiento: ${query}`);
}

/**
 * Agregar equipamiento homebrew
 */
function addHomebrewEquipment() {
    const nameInput = document.getElementById('homebrewName');
    const typeInput = document.getElementById('homebrewType');
    const descriptionInput = document.getElementById('homebrewDescription');
    
    if (!nameInput || !typeInput || !descriptionInput) return;
    
    const name = nameInput.value.trim();
    const type = typeInput.value;
    const description = descriptionInput.value.trim();
    
    if (!name || !type) {
        Utils.showNotification('Por favor completa el nombre y tipo del equipamiento', 'warning');
        return;
    }
    
    const homebrewItem = {
        name: name,
        type: type,
        description: description,
        isHomebrew: true
    };
    
    // Agregar al personaje
    if (!currentCharacter.homebrewEquipment) {
        currentCharacter.homebrewEquipment = [];
    }
    currentCharacter.homebrewEquipment.push(homebrewItem);
    
    // Limpiar formulario
    nameInput.value = '';
    descriptionInput.value = '';
    
    // Actualizar UI
    updateEquipmentList();
    
    Utils.showNotification(`Equipamiento homebrew "${name}" agregado`, 'success');
}

/**
 * Guardar personaje
 */
function saveCharacter() {
    try {
        // Recopilar datos del formulario
        collectFormData();
        
        // Validar personaje
        const errors = currentCharacter.getValidationErrors();
        if (errors.length > 0) {
            Utils.showNotification(`Errores de validación: ${errors.join(', ')}`, 'error');
            return;
        }
        
        // Aquí se implementará la lógica de guardado
        Utils.showNotification('Función de guardado no implementada aún', 'info');
        
    } catch (error) {
        console.error('Error al guardar personaje:', error);
        Utils.showNotification('Error al guardar el personaje', 'error');
    }
}

/**
 * Cargar personaje
 */
function loadCharacter() {
    // Esta función se implementará cuando se complete la migración del almacenamiento
    Utils.showNotification('Función de carga no implementada aún', 'info');
}

/**
 * Listar personajes
 */
function listCharacters() {
    // Esta función se implementará cuando se complete la migración del almacenamiento
    Utils.showNotification('Función de listado no implementada aún', 'info');
}

/**
 * Exportar personaje
 */
function exportCharacter() {
    try {
        // Recopilar datos del formulario
        collectFormData();
        
        // Validar personaje
        const errors = currentCharacter.getValidationErrors();
        if (errors.length > 0) {
            Utils.showNotification(`Errores de validación: ${errors.join(', ')}`, 'error');
            return;
        }
        
        // Crear objeto JSON del personaje
        const characterData = currentCharacter.toJSON();
        const jsonString = JSON.stringify(characterData, null, 2);
        
        // Crear y descargar archivo
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentCharacter.name || 'personaje'}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        Utils.showNotification('Personaje exportado exitosamente', 'success');
        
    } catch (error) {
        console.error('Error al exportar personaje:', error);
        Utils.showNotification('Error al exportar el personaje', 'error');
    }
}

// Exportar funciones principales para uso global
window.DnDApp = {
    generateCharacter,
    exportToPDF,
    updateUI,
    currentCharacter: () => currentCharacter,
    addClass,
    removeClass,
    updateSubclassOptions,
    addEquipment,
    closeEquipmentModal,
    addHomebrewEquipment,
    saveCharacter,
    loadCharacter,
    listCharacters,
    exportCharacter
};
