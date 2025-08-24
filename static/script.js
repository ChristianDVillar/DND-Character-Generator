// Generador de Personajes D&D 5e

// Estado global de la aplicación
let currentCharacter = {
    id: null,
    name: '',
    playerName: '',
    background: '',
    alignment: '',
    race: '',
    subrace: '',
    classes: [],
    attributes: {
        str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10
    },
    equipment: {
        weapons: [],
        armor: [],
        items: []
    },
    homebrewEquipment: [],
    spells: []
};

// Configuración de la API
const API_BASE_URL = 'http://localhost:5000/api';

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
    updateAttributeModifiers();
    updateCombatStats();
});

// Inicializar el formulario con datos
function initializeForm() {
    // Llenar select de razas
    populateRaceSelect();
    
    // Llenar select de clases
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

// Poblar select de razas
function populateRaceSelect() {
    const raceSelect = document.getElementById('race');
    const raceFilter = document.getElementById('raceFilter');
    const raceCount = document.getElementById('raceCount');
    
    // Limpiar opciones existentes
    raceSelect.innerHTML = '<option value="">Selecciona una raza</option>';
    
    // Obtener todas las razas
    const allRaces = Object.keys(DnDData.races);
    const selectedSource = raceFilter.value;
    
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
    if (selectedSource) {
        raceCount.textContent = `${filteredRaces.length} raza(s) disponible(s)`;
    } else {
        raceCount.textContent = `${filteredRaces.length} razas totales disponibles`;
    }
    
    // Limpiar selección actual
    raceSelect.value = '';
    updateSubraceOptions();
}

// Filtrar razas por fuente
function filterRacesBySource() {
    populateRaceSelect();
}

// Configurar event listeners
function setupEventListeners() {
    // Event listeners para atributos
    const attributeInputs = document.querySelectorAll('.attribute input');
    attributeInputs.forEach(input => {
        input.addEventListener('input', updateAttributeModifiers);
    });
    
    // Event listener para inspiración
    const inspirationCheckbox = document.getElementById('inspiration');
    if (inspirationCheckbox) {
        inspirationCheckbox.addEventListener('change', function() {
            currentCharacter.inspiration = this.checked;
        });
    }
    
    // Event listeners para raza y subraza
    const raceSelect = document.getElementById('race');
    const subraceSelect = document.getElementById('subrace');
    
    if (raceSelect) {
        raceSelect.addEventListener('change', function() {
            updateSubraceOptions();
            updateAttributeModifiers();
            updateAvailableSpells();
        });
    }
    
    if (subraceSelect) {
        subraceSelect.addEventListener('change', function() {
            updateAttributeModifiers();
            updateAvailableSpells();
        });
    }
    
    // Event listeners para clases
    const addClassBtn = document.getElementById('addClass');
    if (addClassBtn) {
        addClassBtn.addEventListener('change', function() {
            updateAvailableSpells();
        });
    }
    
    // Event listeners para equipamiento
    const equipmentSearch = document.getElementById('equipmentSearch');
    if (equipmentSearch) {
        equipmentSearch.addEventListener('input', function() {
            searchAndDisplayEquipment(this.value);
        });
    }
    
    // Event listeners para cerrar modal
    const modal = document.getElementById('equipmentModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeEquipmentModal();
            }
        });
    }
    
    // Event listeners para hechizos
    setupSpellEventListeners();
}

// Configurar event listeners para hechizos
function setupSpellEventListeners() {
    // Event listener para agregar hechizos
    const addSpellBtn = document.getElementById('addSpell');
    if (addSpellBtn) {
        addSpellBtn.addEventListener('click', openSpellModal);
    }
    
    // Event listener para cerrar modal de hechizos
    const spellModal = document.getElementById('spellModal');
    if (spellModal) {
        spellModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeSpellModal();
            }
        });
    }
}

// Actualizar modificadores de atributos
function updateAttributeModifiers() {
    const attributes = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
    
    attributes.forEach(attr => {
        const input = document.getElementById(attr);
        const modifierSpan = document.getElementById(attr + 'Mod');
        
        if (input && modifierSpan) {
            const value = parseInt(input.value) || 10;
            const modifier = DnDData.calculateAttributeModifierWithRace(value, currentCharacter.race, currentCharacter.subrace);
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

// Actualizar características de combate
function updateCombatStats() {
    // Bonus de Proficiencia
    const totalLevel = currentCharacter.classes.reduce((sum, cls) => sum + cls.level, 0);
    const proficiencyBonus = Math.floor((totalLevel - 1) / 4) + 2;
    const proficiencyElement = document.getElementById('proficiencyBonus');
    if (proficiencyElement) {
        proficiencyElement.textContent = `+${proficiencyBonus}`;
    }
    
    // Iniciativa
    const dexMod = DnDData.calculateAttributeModifierWithRace(
        currentCharacter.attributes.dex || 10, 
        currentCharacter.race, 
        currentCharacter.subrace
    );
    const initiativeElement = document.getElementById('initiative');
    if (initiativeElement) {
        initiativeElement.textContent = dexMod >= 0 ? `+${dexMod}` : `${dexMod}`;
    }
    
    // Percepción Pasiva
    const wisMod = DnDData.calculateAttributeModifierWithRace(
        currentCharacter.attributes.wis || 10, 
        currentCharacter.race, 
        currentCharacter.subrace
    );
    const passivePerception = 10 + wisMod;
    const passivePerceptionElement = document.getElementById('passivePerception');
    if (passivePerceptionElement) {
        passivePerceptionElement.textContent = passivePerception.toString();
    }
    
    // Clase de Armadura
    let ac = 10; // Base
    if (currentCharacter.equipment.armor && currentCharacter.equipment.armor.length > 0) {
        const armor = currentCharacter.equipment.armor[0];
        if (armor.type === 'light' || armor.type === 'medium' || armor.type === 'heavy') {
            ac = armor.ac || 10;
        }
    }
    
    if (currentCharacter.equipment.armor && currentCharacter.equipment.armor.length > 0) {
        const armor = currentCharacter.equipment.armor[0];
        if (armor.type === 'light') {
            ac += dexMod;
        } else if (armor.type === 'medium') {
            ac += Math.min(dexMod, 2);
        }
    } else {
        ac += dexMod; // Sin armadura
    }
    
    const armorClassElement = document.getElementById('armorClass');
    if (armorClassElement) {
        armorClassElement.textContent = ac.toString();
    }
    
    // Puntos de Golpe
    const conMod = DnDData.calculateAttributeModifierWithRace(
        currentCharacter.attributes.con || 10, 
        currentCharacter.race, 
        currentCharacter.subrace
    );
    const baseHP = currentCharacter.classes.reduce((sum, cls) => {
        const classData = DnDData.classes[cls.name];
        const hitDie = classData ? parseInt(classData.hitDie) : 8;
        return sum + (hitDie + conMod) * cls.level;
    }, 0);
    
    const hitPointsElement = document.getElementById('hitPoints');
    if (hitPointsElement) {
        hitPointsElement.textContent = baseHP.toString();
    }
    
    // Dados de Golpe
    const hitDice = currentCharacter.classes.map(cls => {
        const classData = DnDData.classes[cls.name];
        const hitDie = classData ? classData.hitDie : '1d8';
        return `${cls.level}${hitDie}`;
    }).join(', ');
    
    const hitDiceElement = document.getElementById('hitDice');
    if (hitDiceElement) {
        hitDiceElement.textContent = hitDice || '1d8';
    }
    
    // Velocidad
    let speed = 30; // Base humana
    if (currentCharacter.race && DnDData.races[currentCharacter.race]) {
        speed = DnDData.races[currentCharacter.race].speed || 30;
    }
    
    const speedElement = document.getElementById('speed');
    if (speedElement) {
        speedElement.textContent = `${speed} pies`;
    }
}

// Actualizar hechizos disponibles según raza, clase y nivel
function updateAvailableSpells() {
    const race = currentCharacter.race;
    const classes = currentCharacter.classes;
    
    if (!race || classes.length === 0) return;
    
    // Obtener hechizos disponibles para cada clase
    const availableSpells = {};
    
    classes.forEach(classInfo => {
        const className = classInfo.name;
        const classLevel = classInfo.level;
        
        if (DnDData.classes[className]) {
            availableSpells[className] = DnDData.getAvailableSpellsByLevel(classLevel, className);
        }
    });
    
    // Actualizar la interfaz de hechizos si existe
    updateSpellInterface(availableSpells);
}

// Actualizar interfaz de hechizos
function updateSpellInterface(availableSpells) {
    const spellSection = document.getElementById('spellSection');
    if (!spellSection) return;
    
    // Limpiar sección de hechizos
    spellSection.innerHTML = '';
    
    // Crear interfaz para cada clase
    Object.keys(availableSpells).forEach(className => {
        const classSpells = availableSpells[className];
        const classData = DnDData.classes[className];
        
        const classSpellDiv = document.createElement('div');
        classSpellDiv.className = 'class-spells';
        classSpellDiv.innerHTML = `
            <h3>Hechizos de ${classData.name}</h3>
            <div class="spell-levels"></div>
        `;
        
        const spellLevelsDiv = classSpellDiv.querySelector('.spell-levels');
        
        // Agrupar hechizos por nivel
        Object.keys(classSpells).forEach(level => {
            const spells = classSpells[level];
            if (spells.length > 0) {
                const levelDiv = document.createElement('div');
                levelDiv.className = 'spell-level';
                levelDiv.innerHTML = `
                    <h4>Nivel ${level === '0' ? '0 (Trucos)' : level}</h4>
                    <div class="spell-list"></div>
                `;
                
                const spellListDiv = levelDiv.querySelector('.spell-list');
                
                spells.forEach(spell => {
                    const spellDiv = document.createElement('div');
                    spellDiv.className = 'spell-item';
                    spellDiv.innerHTML = `
                        <span class="spell-name">${spell.name}</span>
                        <span class="spell-school">${spell.school}</span>
                        <button class="btn btn-small" onclick="addSpellToCharacter('${spell.name}', '${className}')">Agregar</button>
                    `;
                    
                    // Agregar tooltip con información del hechizo
                    spellDiv.title = `${spell.name}\nEscuela: ${spell.school}\nTiempo de lanzamiento: ${spell.castingTime}\nAlcance: ${spell.range}\nDuración: ${spell.duration}\nComponentes: ${spell.components.join(', ')}\nRequisitos: ${spell.requirements}\n\n${spell.description}`;
                    
                    spellListDiv.appendChild(spellDiv);
                });
                
                spellLevelsDiv.appendChild(levelDiv);
            }
        });
        
        spellSection.appendChild(classSpellDiv);
    });
}

// Agregar hechizo al personaje
function addSpellToCharacter(spellName, className) {
    // Buscar el hechizo en los datos
    let spell = null;
    for (const spellId in DnDData.spells) {
        if (DnDData.spells[spellId].name === spellName) {
            spell = DnDData.spells[spellId];
            break;
        }
    }
    
    if (spell) {
        // Verificar si el hechizo ya está en el personaje
        const existingSpell = currentCharacter.spells.find(s => s.name === spellName && s.class === className);
        if (existingSpell) {
            alert('Este hechizo ya está en tu lista de hechizos para esta clase.');
            return;
        }
        
        // Agregar hechizo al personaje
        currentCharacter.spells.push({
            name: spellName,
            class: className,
            level: spell.level,
            school: spell.school,
            castingTime: spell.castingTime,
            range: spell.range,
            duration: spell.duration,
            components: spell.components,
            description: spell.description,
            requirements: spell.requirements
        });
        
        // Actualizar la interfaz
        updateCharacterSpellList();
        
        // Mostrar confirmación
        alert(`Hechizo "${spellName}" agregado a tu lista de hechizos de ${className}.`);
    }
}

// Actualizar lista de hechizos del personaje
function updateCharacterSpellList() {
    const characterSpellList = document.getElementById('characterSpellList');
    if (!characterSpellList) return;
    
    // Limpiar lista
    characterSpellList.innerHTML = '';
    
    if (currentCharacter.spells.length === 0) {
        characterSpellList.innerHTML = '<p>No tienes hechizos seleccionados.</p>';
        return;
    }
    
    // Agrupar hechizos por clase
    const spellsByClass = {};
    currentCharacter.spells.forEach(spell => {
        if (!spellsByClass[spell.class]) {
            spellsByClass[spell.class] = [];
        }
        spellsByClass[spell.class].push(spell);
    });
    
    // Crear interfaz para cada clase
    Object.keys(spellsByClass).forEach(className => {
        const classSpells = spellsByClass[className];
        const classData = DnDData.classes[className];
        
        const classDiv = document.createElement('div');
        classDiv.className = 'character-class-spells';
        classDiv.innerHTML = `
            <h4>${classData ? classData.name : className}</h4>
            <div class="character-spell-list"></div>
        `;
        
        const spellListDiv = classDiv.querySelector('.character-spell-list');
        
        classSpells.forEach(spell => {
            const spellDiv = document.createElement('div');
            spellDiv.className = 'character-spell-item';
            spellDiv.innerHTML = `
                <span class="spell-name">${spell.name}</span>
                <span class="spell-level">Nivel ${spell.level}</span>
                <span class="spell-school">${spell.school}</span>
                <button class="btn btn-small remove-btn" onclick="removeSpellFromCharacter('${spell.name}', '${spell.class}')">×</button>
            `;
            
            // Agregar tooltip con información completa del hechizo
            spellDiv.title = `${spell.name}\nEscuela: ${spell.school}\nNivel: ${spell.level}\nTiempo de lanzamiento: ${spell.castingTime}\nAlcance: ${spell.range}\nDuración: ${spell.duration}\nComponentes: ${spell.components.join(', ')}\nRequisitos: ${spell.requirements}\n\n${spell.description}`;
            
            spellListDiv.appendChild(spellDiv);
        });
        
        characterSpellList.appendChild(classDiv);
    });
}

// Remover hechizo del personaje
function removeSpellFromCharacter(spellName, className) {
    const index = currentCharacter.spells.findIndex(s => s.name === spellName && s.class === className);
    if (index > -1) {
        currentCharacter.spells.splice(index, 1);
        updateCharacterSpellList();
    }
}

// Abrir modal de hechizos
function openSpellModal() {
    const spellModal = document.getElementById('spellModal');
    if (spellModal) {
        spellModal.classList.add('show');
        updateAvailableSpells();
    }
}

// Cerrar modal de hechizos
function closeSpellModal() {
    const spellModal = document.getElementById('spellModal');
    if (spellModal) {
        spellModal.classList.remove('show');
    }
}

// Actualizar opciones de subraza
function updateSubraceOptions() {
    const raceSelect = document.getElementById('race');
    const subraceGroup = document.getElementById('subraceGroup');
    const subraceSelect = document.getElementById('subrace');
    const raceSource = document.getElementById('raceSource');
    const subraceSource = document.getElementById('subraceSource');
    
    // Limpiar opciones anteriores
    subraceSelect.innerHTML = '<option value="">Selecciona una subraza</option>';
    subraceSource.textContent = '';
    
    const selectedRace = raceSelect.value;
    if (selectedRace) {
        const race = DnDData.races[selectedRace];
        // Mostrar fuente de la raza
        raceSource.textContent = `Fuente: ${race.source}`;
        
        if (race.subraces.length > 0) {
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
        
        // Actualizar el estado del personaje
        currentCharacter.race = selectedRace;
        currentCharacter.subrace = '';
    } else {
        raceSource.textContent = '';
        subraceGroup.style.display = 'none';
        currentCharacter.race = '';
        currentCharacter.subrace = '';
    }
}

// Actualizar fuente de la subraza
function updateSubraceSource() {
    const subraceSelect = document.getElementById('subrace');
    const subraceSource = document.getElementById('subraceSource');
    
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

// Actualizar opciones de subclase
function updateSubclassOptions(classSelect) {
    const classEntry = classSelect.closest('.class-entry');
    const subclassGroup = classEntry.querySelector('.subclass-group');
    const subclassSelect = classEntry.querySelector('.subclass-select');
    
    // Limpiar opciones anteriores
    subclassSelect.innerHTML = '<option value="">Selecciona una subclase</option>';
    
    const selectedClass = classSelect.value;
    if (selectedClass && DnDData.classes[selectedClass].subclasses.length > 0) {
        subclassGroup.style.display = 'block';
        
        DnDData.classes[selectedClass].subclasses.forEach(subclassKey => {
            const subclass = DnDData.subclasses[subclassKey];
            const option = document.createElement('option');
            option.value = subclassKey;
            option.textContent = subclass.name;
            subclassSelect.appendChild(option);
        });
    } else {
        subclassGroup.style.display = 'none';
    }
}

// Agregar nueva clase para multiclass
function addClass() {
    const classesContainer = document.getElementById('classesContainer');
    const newClassEntry = document.createElement('div');
    newClassEntry.className = 'class-entry';
    
    newClassEntry.innerHTML = `
        <div class="form-group">
            <label>Clase:</label>
            <select class="class-select" onchange="updateSubclassOptions(this)">
                <option value="">Selecciona una clase</option>
                ${Object.keys(DnDData.classes).map(classKey => 
                    `<option value="${classKey}">${DnDData.classes[classKey].name}</option>`
                ).join('')}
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
        <button type="button" class="btn btn-small" onclick="removeClass(this)">-</button>
    `;
    
    classesContainer.appendChild(newClassEntry);
}

// Remover clase
function removeClass(button) {
    const classEntry = button.closest('.class-entry');
    if (document.querySelectorAll('.class-entry').length > 1) {
        classEntry.remove();
    }
}

// Agregar equipamiento
function addEquipment(type) {
    const modal = document.getElementById('equipmentModal');
    const equipmentOptions = document.getElementById('equipmentOptions');
    const equipmentSearch = document.getElementById('equipmentSearch');
    
    // Limpiar búsqueda anterior
    equipmentSearch.value = '';
    
    // Mostrar equipamiento del tipo seleccionado
    const equipmentList = DnDData.getEquipmentByType(type);
    displayEquipmentOptions(equipmentList, type);
    
    modal.classList.add('show');
}

// Buscar y mostrar equipamiento
function searchAndDisplayEquipment(query) {
    const equipmentOptions = document.getElementById('equipmentOptions');
    if (!equipmentOptions) return;
    
    const results = DnDData.searchEquipment(query);
    // Para búsquedas generales, no pasamos tipo específico
    displayEquipmentOptions(results, null);
}

// Mostrar opciones de equipamiento
function displayEquipmentOptions(equipmentList, type = null) {
    const equipmentOptions = document.getElementById('equipmentOptions');
    if (!equipmentOptions) return;
    
    equipmentOptions.innerHTML = '';
    
    if (!equipmentList || equipmentList.length === 0) {
        equipmentOptions.innerHTML = '<p class="no-results">No se encontraron resultados</p>';
        return;
    }
    
    equipmentList.forEach(item => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'equipment-option';
        optionDiv.onclick = () => selectEquipment(item, type);
        
        let description = '';
        if (item.type === 'weapon') {
            description = `${item.category} - ${item.damage} ${item.damageType} - ${item.properties.join(', ')}`;
        } else if (item.type === 'armor') {
            description = `${item.category} - CA ${item.armorClass} - ${item.properties.join(', ')}`;
        } else {
            description = item.description || item.category;
        }
        
        optionDiv.innerHTML = `
            <h4>${item.name}</h4>
            <p>${description}</p>
        `;
        
        equipmentOptions.appendChild(optionDiv);
    });
}

// Seleccionar equipamiento
function selectEquipment(item, type) {
    const equipmentType = type || item.type;
    
    // Mapear tipos a IDs correctos del HTML
    let listId;
    switch(equipmentType) {
        case 'weapon':
            listId = 'weaponsList'; // Con 's' como en el HTML
            break;
        case 'armor':
            listId = 'armorList';
            break;
        case 'item':
            listId = 'itemsList';
            break;
        default:
            listId = equipmentType + 'List';
    }
    
    const equipmentList = document.getElementById(listId);
    
    // Verificar que el elemento existe
    if (!equipmentList) {
        console.error(`Elemento con ID '${listId}' no encontrado`);
        alert('Error: No se pudo encontrar la lista de equipamiento. Por favor, recarga la página.');
        return;
    }
    
    const equipmentItem = document.createElement('div');
    equipmentItem.className = 'equipment-item';
    equipmentItem.innerHTML = `
        <span>${item.name}</span>
        <button class="remove-btn" onclick="removeEquipment(this, '${equipmentType}')">×</button>
    `;
    
    equipmentList.appendChild(equipmentItem);
    
    // Agregar al estado del personaje
    if (!currentCharacter.equipment[equipmentType + 's']) {
        currentCharacter.equipment[equipmentType + 's'] = [];
    }
    currentCharacter.equipment[equipmentType + 's'].push(item);
    
    closeEquipmentModal();
}

// Remover equipamiento
function removeEquipment(button, type) {
    const equipmentItem = button.closest('.equipment-item');
    if (!equipmentItem) return;
    
    const itemName = equipmentItem.querySelector('span').textContent;
    
    // Remover del estado del personaje
    if (currentCharacter.equipment[type + 's']) {
        const equipmentArray = currentCharacter.equipment[type + 's'];
        const index = equipmentArray.findIndex(item => item.name === itemName);
        if (index > -1) {
            equipmentArray.splice(index, 1);
        }
    }
    
    equipmentItem.remove();
}

// Agregar equipamiento homebrew
function addHomebrewEquipment() {
    const name = document.getElementById('homebrewName').value;
    const type = document.getElementById('homebrewType').value;
    const description = document.getElementById('homebrewDescription').value;
    
    if (!name || !type || !description) {
        alert('Por favor completa todos los campos del equipamiento homebrew');
        return;
    }
    
    const homebrewItem = {
        name: name,
        type: type,
        description: description,
        category: 'Homebrew'
    };
    
    // Agregar al estado del personaje
    if (!currentCharacter.homebrewEquipment) {
        currentCharacter.homebrewEquipment = [];
    }
    currentCharacter.homebrewEquipment.push(homebrewItem);
    
    // Agregar a la interfaz
    const equipmentList = document.getElementById(type + 'List');
    if (!equipmentList) {
        console.error(`Elemento con ID '${type}List' no encontrado`);
        alert('Error: No se pudo encontrar la lista de equipamiento. Por favor, recarga la página.');
        return;
    }
    
    const equipmentItem = document.createElement('div');
    equipmentItem.className = 'equipment-item';
    equipmentItem.innerHTML = `
        <span>${name} (Homebrew)</span>
        <button class="remove-btn" onclick="removeHomebrewEquipment(this, '${type}')">×</button>
    `;
    
    equipmentList.appendChild(equipmentItem);
    
    // Limpiar formulario
    document.getElementById('homebrewName').value = '';
    document.getElementById('homebrewDescription').value = '';
}

// Remover equipamiento homebrew
function removeHomebrewEquipment(button, type) {
    const equipmentItem = button.closest('.equipment-item');
    if (!equipmentItem) return;
    
    const itemName = equipmentItem.querySelector('span').textContent.replace(' (Homebrew)', '');
    
    // Remover del estado del personaje
    if (currentCharacter.homebrewEquipment) {
        const index = currentCharacter.homebrewEquipment.findIndex(item => item.name === itemName);
        if (index > -1) {
            currentCharacter.homebrewEquipment.splice(index, 1);
        }
    }
    
    equipmentItem.remove();
}

// Cerrar modal de equipamiento
function closeEquipmentModal() {
    const modal = document.getElementById('equipmentModal');
    modal.classList.remove('show');
}

// Generar personaje
function generateCharacter() {
    // Recopilar datos del formulario
    currentCharacter.name = document.getElementById('characterName').value;
    currentCharacter.playerName = document.getElementById('playerName').value;
    currentCharacter.background = document.getElementById('background').value;
    currentCharacter.alignment = document.getElementById('alignment').value;
    currentCharacter.race = document.getElementById('race').value;
    currentCharacter.subrace = document.getElementById('subrace').value;
    
    // Recopilar clases
    currentCharacter.classes = [];
    const classEntries = document.querySelectorAll('.class-entry');
    classEntries.forEach(entry => {
        const classSelect = entry.querySelector('.class-select');
        const levelInput = entry.querySelector('.level-input');
        const subclassSelect = entry.querySelector('.subclass-select');
        
        if (classSelect.value) {
            currentCharacter.classes.push({
                name: classSelect.value,
                level: parseInt(levelInput.value) || 1,
                subclass: subclassSelect.value || null
            });
        }
    });
    
    // Recopilar atributos
    const attributes = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
    attributes.forEach(attr => {
        currentCharacter.attributes[attr] = parseInt(document.getElementById(attr).value) || 10;
    });
    
    // Validar datos requeridos
    if (!currentCharacter.name || !currentCharacter.race || currentCharacter.classes.length === 0) {
        alert('Por favor completa al menos el nombre, raza y una clase');
        return;
    }
    
    // Mostrar vista previa
    displayCharacterPreview();
}

// Mostrar vista previa del personaje
function displayCharacterPreview() {
    const previewSection = document.getElementById('characterPreview');
    const characterSheet = document.getElementById('characterSheet');
    
    // Calcular nivel total
    const totalLevel = currentCharacter.classes.reduce((sum, cls) => sum + cls.level, 0);
    
    // Calcular puntos de vida base
    let baseHP = 0;
    currentCharacter.classes.forEach(cls => {
        const classData = DnDData.getClassData(cls.name);
        if (classData) {
            baseHP += classData.hitDie + DnDData.calculateModifier(currentCharacter.attributes.con);
        }
    });
    
    // Calcular CA base
    let baseAC = 10 + DnDData.calculateModifier(currentCharacter.attributes.dex);
    
    // Aplicar bonificaciones de armadura
    currentCharacter.equipment.armor.forEach(armor => {
        if (armor.armorClass) {
            baseAC = armor.armorClass + DnDData.calculateModifier(currentCharacter.attributes.dex);
        }
    });
    
    // Aplicar bonificaciones de escudo
    const shield = currentCharacter.equipment.armor.find(a => a.category === 'Escudo');
    if (shield) {
        baseAC += 2;
    }
    
    characterSheet.innerHTML = `
        <div class="character-header">
            <div class="character-name">${currentCharacter.name}</div>
            <div class="character-details">
                ${currentCharacter.race} ${currentCharacter.subrace ? `(${DnDData.subraces[currentCharacter.subrace]?.name})` : ''} 
                ${currentCharacter.classes.map(cls => `${DnDData.classes[cls.name]?.name} ${cls.level}`).join(' / ')} 
                Nivel ${totalLevel}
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
                    const modifier = DnDData.calculateModifier(value);
                    return `<div class="stat-item">
                        <span class="stat-label">${getAttributeName(attr)}</span>
                        <span class="stat-value">${value} (${modifier >= 0 ? '+' : ''}${modifier})</span>
                    </div>`;
                }).join('')}
            </div>
            
            <div class="stat-section">
                <h3>Combat</h3>
                <div class="stat-item">
                    <span class="stat-label">Puntos de Vida</span>
                    <span class="stat-value">${baseHP}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Clase de Armadura</span>
                    <span class="stat-value">${baseAC}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Iniciativa</span>
                    <span class="stat-value">${DnDData.calculateModifier(currentCharacter.attributes.dex) >= 0 ? '+' : ''}${DnDData.calculateModifier(currentCharacter.attributes.dex)}</span>
                </div>
            </div>
            
            <div class="stat-section">
                <h3>Equipamiento</h3>
                ${currentCharacter.equipment.weapons.length > 0 ? 
                    `<div class="stat-item">
                        <span class="stat-label">Armas</span>
                        <span class="stat-value">${currentCharacter.equipment.weapons.map(w => w.name).join(', ')}</span>
                    </div>` : ''
                }
                ${currentCharacter.equipment.armor.length > 0 ? 
                    `<div class="stat-item">
                        <span class="stat-label">Armadura</span>
                        <span class="stat-value">${currentCharacter.equipment.armor.map(a => a.name).join(', ')}</span>
                    </div>` : ''
                }
                ${currentCharacter.equipment.items.length > 0 ? 
                    `<div class="stat-item">
                        <span class="stat-label">Objetos</span>
                        <span class="stat-value">${currentCharacter.equipment.items.map(i => i.name).join(', ')}</span>
                    </div>` : ''
                }
            </div>
        </div>
    `;
    
    previewSection.style.display = 'block';
}

// Obtener nombre del atributo
function getAttributeName(attr) {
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

// Guardar personaje
async function saveCharacter() {
    if (!currentCharacter.name) {
        alert('Primero genera un personaje para poder guardarlo');
        return;
    }
    
    try {
        let response;
        if (currentCharacter.id) {
            // Actualizar personaje existente
            response = await fetch(`${API_BASE_URL}/characters/${currentCharacter.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(currentCharacter)
            });
        } else {
            // Crear nuevo personaje
            response = await fetch(`${API_BASE_URL}/characters`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(currentCharacter)
            });
        }
        
        if (response.ok) {
            const result = await response.json();
            if (!currentCharacter.id) {
                currentCharacter.id = result.character_id;
            }
            alert(`Personaje ${currentCharacter.name} guardado exitosamente`);
            updateCharacterList();
        } else {
            const error = await response.json();
            alert(`Error al guardar: ${error.error}`);
        }
    } catch (error) {
        alert(`Error de conexión: ${error.message}`);
    }
}

// Cargar personaje
async function loadCharacter() {
    try {
        const response = await fetch(`${API_BASE_URL}/characters`);
        if (response.ok) {
            const characters = await response.json();
            if (characters.length === 0) {
                alert('No hay personajes guardados');
                return;
            }
            
            // Mostrar lista de personajes para seleccionar
            const characterNames = characters.map(char => char.name).join('\n');
            const selectedName = prompt(`Personajes disponibles:\n${characterNames}\n\nIngresa el nombre del personaje a cargar:`);
            
            if (!selectedName) return;
            
            const selectedCharacter = characters.find(char => char.name === selectedName);
            if (!selectedCharacter) {
                alert('Personaje no encontrado');
                return;
            }
            
            // Cargar personaje completo
            const charResponse = await fetch(`${API_BASE_URL}/characters/${selectedCharacter.id}`);
            if (charResponse.ok) {
                currentCharacter = await charResponse.json();
                loadCharacterIntoForm();
                alert(`Personaje ${selectedName} cargado exitosamente`);
            } else {
                alert('Error al cargar el personaje');
            }
        } else {
            alert('Error al obtener la lista de personajes');
        }
    } catch (error) {
        alert(`Error de conexión: ${error.message}`);
    }
}

// Cargar personaje en el formulario
function loadCharacterIntoForm() {
    // Cargar información básica
    document.getElementById('characterName').value = currentCharacter.name;
    document.getElementById('playerName').value = currentCharacter.playerName;
    document.getElementById('background').value = currentCharacter.background;
    document.getElementById('alignment').value = currentCharacter.alignment;
    
    // Cargar raza y subraza
    document.getElementById('race').value = currentCharacter.race;
    updateSubraceOptions();
    if (currentCharacter.subrace) {
        document.getElementById('subrace').value = currentCharacter.subrace;
    }
    
    // Cargar atributos
    Object.entries(currentCharacter.attributes).forEach(([attr, value]) => {
        document.getElementById(attr).value = value;
    });
    updateAttributeModifiers();
    
    // Cargar clases
    loadClassesIntoForm();
    
    // Cargar equipamiento
    loadEquipmentIntoForm();
}

// Cargar clases en el formulario
function loadClassesIntoForm() {
    const classesContainer = document.getElementById('classesContainer');
    classesContainer.innerHTML = '';
    
    currentCharacter.classes.forEach((cls, index) => {
        if (index === 0) {
            // Primera clase ya existe en el HTML
            const classSelect = document.querySelector('.class-select');
            const levelInput = document.querySelector('.level-input');
            const subclassSelect = document.querySelector('.subclass-select');
            
            classSelect.value = cls.name;
            levelInput.value = cls.level;
            updateSubclassOptions(classSelect);
            if (cls.subclass) {
                subclassSelect.value = cls.subclass;
            }
        } else {
            // Agregar clases adicionales
            addClass();
            const newEntry = classesContainer.lastElementChild;
            const classSelect = newEntry.querySelector('.class-select');
            const levelInput = newEntry.querySelector('.level-input');
            const subclassSelect = newEntry.querySelector('.subclass-select');
            
            classSelect.value = cls.name;
            levelInput.value = cls.level;
            updateSubclassOptions(classSelect);
            if (cls.subclass) {
                subclassSelect.value = cls.subclass;
            }
        }
    });
}

// Cargar equipamiento en el formulario
function loadEquipmentIntoForm() {
    // Limpiar listas existentes
    ['weapons', 'armor', 'items'].forEach(type => {
        const list = document.getElementById(type + 'List');
        list.innerHTML = '';
    });
    
    // Cargar equipamiento
    Object.entries(currentCharacter.equipment).forEach(([type, items]) => {
        const list = document.getElementById(type + 'List');
        items.forEach(item => {
            const equipmentItem = document.createElement('div');
            equipmentItem.className = 'equipment-item';
            equipmentItem.innerHTML = `
                <span>${item.name}${item.isHomebrew ? ' (Homebrew)' : ''}</span>
                <button class="remove-btn" onclick="removeEquipment(this, '${type.slice(0, -1)}')">×</button>
            `;
            list.appendChild(equipmentItem);
        });
    });
}

// Exportar personaje a JSON
async function exportCharacter() {
    if (!currentCharacter.id) {
        alert('Primero guarda el personaje para poder exportarlo');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/characters/export/${currentCharacter.id}`);
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `character_${currentCharacter.name}.json`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            alert('Personaje exportado exitosamente');
        } else {
            alert('Error al exportar el personaje');
        }
    } catch (error) {
        alert(`Error de conexión: ${error.message}`);
    }
}

// Listar personajes guardados
async function listCharacters() {
    try {
        const response = await fetch(`${API_BASE_URL}/characters`);
        if (response.ok) {
            const characters = await response.json();
            if (characters.length === 0) {
                alert('No hay personajes guardados');
                return;
            }
            
            let message = 'Personajes guardados:\n\n';
            characters.forEach((char, index) => {
                const classes = char.classes.map(cls => `${cls.name} ${cls.level}`).join(' / ');
                message += `${index + 1}. ${char.name} (${char.race})\n`;
                message += `   Clases: ${classes}\n`;
                message += `   Creado: ${new Date(char.created).toLocaleDateString()}\n\n`;
            });
            
            alert(message);
        } else {
            alert('Error al obtener la lista de personajes');
        }
    } catch (error) {
        alert(`Error de conexión: ${error.message}`);
    }
}

// Actualizar lista de personajes (para uso interno)
async function updateCharacterList() {
    // Esta función se puede usar para actualizar la UI cuando se guardan personajes
    console.log('Lista de personajes actualizada');
}

// Función para generar personaje aleatorio (bonus)
function generateRandomCharacter() {
    const randomNames = ['Aragorn', 'Legolas', 'Gimli', 'Gandalf', 'Frodo', 'Sam', 'Merry', 'Pippin'];
    const randomRaces = Object.keys(DnDData.races);
    const randomClasses = Object.keys(DnDData.classes);
    
    currentCharacter.name = randomNames[Math.floor(Math.random() * randomNames.length)];
    currentCharacter.race = randomRaces[Math.floor(Math.random() * randomRaces.length)];
    currentCharacter.classes = [{
        name: randomClasses[Math.floor(Math.random() * randomClasses.length)],
        level: Math.floor(Math.random() * 20) + 1,
        subclass: null
    }];
    
    // Atributos aleatorios (4d6 drop lowest)
    Object.keys(currentCharacter.attributes).forEach(attr => {
        currentCharacter.attributes[attr] = roll4d6DropLowest();
    });
    
    loadCharacterIntoForm();
    generateCharacter();
}

// Función para tirar 4d6 y descartar el más bajo
function roll4d6DropLowest() {
    const rolls = [];
    for (let i = 0; i < 4; i++) {
        rolls.push(Math.floor(Math.random() * 6) + 1);
    }
    rolls.sort((a, b) => b - a);
    return rolls[0] + rolls[1] + rolls[2];
}

// Exportar personaje a PDF (Ficha completa D&D 5e)
function exportToPDF() {
    // Verificar que jsPDF esté disponible
    if (typeof window.jspdf === 'undefined') {
        alert('Error: La librería PDF no está disponible. Por favor, recarga la página.');
        return;
    }
    
    // Verificar que hay un personaje generado
    if (!currentCharacter.name || !currentCharacter.race || currentCharacter.classes.length === 0) {
        alert('Por favor genera un personaje antes de exportar a PDF.');
        return;
    }
    
    try {
        // Crear nuevo documento PDF en orientación horizontal (landscape)
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('landscape', 'mm', 'a4');
        
        // Configuración de estilos
        const titleFontSize = 16;
        const subtitleFontSize = 12;
        const normalFontSize = 10;
        const smallFontSize = 8;
        
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;
        const margin = 15;
        
        // Función para dibujar un rectángulo con borde
        const drawBox = (x, y, width, height, fillColor = null) => {
            if (fillColor) {
                doc.setFillColor(fillColor[0], fillColor[1], fillColor[2]);
                doc.rect(x, y, width, height, 'F');
            }
            doc.rect(x, y, width, height);
        };
        
        // Función para dibujar texto con borde
        const drawTextWithBorder = (text, x, y, options = {}) => {
            const { fontSize = normalFontSize, fontStyle = 'normal', align = 'left', maxWidth = null } = options;
            doc.setFontSize(fontSize);
            doc.setFont('helvetica', fontStyle);
            
            if (maxWidth) {
                text = doc.splitTextToSize(text, maxWidth);
            }
            
            doc.text(text, x, y, { align });
        };
        
        // Función para dibujar una sección
        const drawSection = (title, x, y, width, height) => {
            // Título de la sección
            drawTextWithBorder(title, x + 2, y + 5, { fontSize: subtitleFontSize, fontStyle: 'bold' });
            
            // Borde de la sección
            doc.setDrawColor(0, 0, 0);
            doc.setLineWidth(0.5);
            drawBox(x, y, width, height);
            
            return { x: x + 2, y: y + 8, width: width - 4, height: height - 8 };
        };
        
        // PÁGINA 1: INFORMACIÓN BÁSICA Y ATRIBUTOS
        
        // Título principal
        drawTextWithBorder('HOJA DE PERSONAJE D&D 5e', pageWidth / 2, 20, { 
            fontSize: titleFontSize, 
            fontStyle: 'bold', 
            align: 'center' 
        });
        
        // Información básica del personaje (izquierda)
        const basicInfo = drawSection('INFORMACIÓN BÁSICA', margin, 35, 80, 40);
        let currentY = basicInfo.y;
        
        const raceName = currentCharacter.race ? DnDData.races[currentCharacter.race]?.name || currentCharacter.race : 'Sin especificar';
        const subraceName = currentCharacter.subrace ? DnDData.subraces[currentCharacter.subrace]?.name || currentCharacter.subrace : '';
        
        drawTextWithBorder(`Nombre: ${currentCharacter.name || 'Sin nombre'}`, basicInfo.x, currentY);
        currentY += 5;
        drawTextWithBorder(`Jugador: ${currentCharacter.playerName || 'Sin especificar'}`, basicInfo.x, currentY);
        currentY += 5;
        drawTextWithBorder(`Raza: ${raceName}${subraceName ? ` (${subraceName})` : ''}`, basicInfo.x, currentY);
        currentY += 5;
        
        // Clases y niveles
        const classInfo = currentCharacter.classes.map(cls => {
            const className = DnDData.classes[cls.name]?.name || cls.name;
            return `${className} ${cls.level}`;
        }).join(' / ');
        drawTextWithBorder(`Clases: ${classInfo}`, basicInfo.x, currentY);
        currentY += 5;
        
        if (currentCharacter.background) {
            const backgroundName = DnDData.backgrounds[currentCharacter.background]?.name || currentCharacter.background;
            drawTextWithBorder(`Trasfondo: ${backgroundName}`, basicInfo.x, currentY);
            currentY += 5;
        }
        
        if (currentCharacter.alignment) {
            drawTextWithBorder(`Alineamiento: ${currentCharacter.alignment}`, basicInfo.x, currentY);
        }
        
        // Atributos (centro)
        const attributes = drawSection('ATRIBUTOS', 110, 35, 120, 40);
        currentY = attributes.y;
        
        const attrData = [
            { key: 'str', name: 'FUERZA', abbr: 'FUE' },
            { key: 'dex', name: 'DESTREZA', abbr: 'DES' },
            { key: 'con', name: 'CONSTITUCIÓN', abbr: 'CON' },
            { key: 'int', name: 'INTELIGENCIA', abbr: 'INT' },
            { key: 'wis', name: 'SABIDURÍA', abbr: 'SAB' },
            { key: 'cha', name: 'CARISMA', abbr: 'CAR' }
        ];
        
        attrData.forEach((attr, index) => {
            const x = attributes.x + (index % 3) * 38;
            const y = attributes.y + Math.floor(index / 3) * 12;
            
            const value = currentCharacter.attributes[attr.key] || 10;
            const modifier = DnDData.calculateAttributeModifierWithRace(value, currentCharacter.race, currentCharacter.subrace);
            const modifierText = modifier >= 0 ? `+${modifier}` : `${modifier}`;
            
            // Dibujar círculo para el valor
            doc.circle(x + 15, y + 3, 8);
            drawTextWithBorder(value.toString(), x + 15, y + 5, { align: 'center', fontSize: 8 });
            
            // Nombre del atributo
            drawTextWithBorder(attr.name, x + 25, y + 2, { fontSize: 8, fontStyle: 'bold' });
            drawTextWithBorder(attr.abbr, x + 25, y + 6, { fontSize: 6 });
            
            // Modificador
            drawTextWithBorder(modifierText, x + 25, y + 10, { fontSize: 8, fontStyle: 'bold' });
        });
        
        // Información adicional (derecha)
        const additionalInfo = drawSection('INFORMACIÓN ADICIONAL', 250, 35, 80, 40);
        currentY = additionalInfo.y;
        
        // Calcular nivel total
        const totalLevel = currentCharacter.classes.reduce((sum, cls) => sum + cls.level, 0);
        drawTextWithBorder(`Nivel Total: ${totalLevel}`, additionalInfo.x, currentY);
        currentY += 5;
        
        // Calcular puntos de experiencia (aproximado)
        const xpLevels = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
        const currentXP = totalLevel > 0 && totalLevel <= 20 ? xpLevels[totalLevel - 1] : 0;
        drawTextWithBorder(`XP: ${currentXP.toLocaleString()}`, additionalInfo.x, currentY);
        currentY += 5;
        
        // Proficiencia
        const proficiencyBonus = Math.floor((totalLevel - 1) / 4) + 2;
        drawTextWithBorder(`Bonus Proficiencia: +${proficiencyBonus}`, additionalInfo.x, currentY);
        currentY += 5;
        
        // Iniciativa
        const dexMod = DnDData.calculateAttributeModifierWithRace(currentCharacter.attributes.dex || 10, currentCharacter.race, currentCharacter.subrace);
        drawTextWithBorder(`Iniciativa: ${dexMod >= 0 ? '+' : ''}${dexMod}`, additionalInfo.x, currentY);
        
        // Habilidades (segunda fila)
        const skills = drawSection('HABILIDADES', margin, 85, 120, 35);
        currentY = skills.y;
        
        const skillList = [
            { name: 'Acrobacias', attr: 'dex' },
            { name: 'Atletismo', attr: 'str' },
            { name: 'Engañar', attr: 'cha' },
            { name: 'Historia', attr: 'int' },
            { name: 'Intimidar', attr: 'cha' },
            { name: 'Investigación', attr: 'int' },
            { name: 'Medicina', attr: 'wis' },
            { name: 'Naturaleza', attr: 'int' },
            { name: 'Percepción', attr: 'wis' },
            { name: 'Persuasión', attr: 'cha' },
            { name: 'Religión', attr: 'int' },
            { name: 'Sigilo', attr: 'dex' },
            { name: 'Supervivencia', attr: 'wis' },
            { name: 'Trato con Animales', attr: 'wis' },
            { name: 'Arcanos', attr: 'int' },
            { name: 'Interpretación', attr: 'cha' },
            { name: 'Juego de Manos', attr: 'dex' },
            { name: 'Perspicacia', attr: 'wis' }
        ];
        
        skillList.forEach((skill, index) => {
            const x = skills.x + (index % 6) * 19;
            const y = skills.y + Math.floor(index / 6) * 8;
            
            const attrMod = DnDData.calculateAttributeModifierWithRace(
                currentCharacter.attributes[skill.attr] || 10, 
                currentCharacter.race, 
                currentCharacter.subrace
            );
            
            // Checkbox para proficiencia (simulado)
            doc.rect(x, y, 3, 3);
            
            // Nombre de la habilidad
            drawTextWithBorder(skill.name, x + 5, y + 2, { fontSize: 6 });
            
            // Modificador
            const modifierText = attrMod >= 0 ? `+${attrMod}` : `${attrMod}`;
            drawTextWithBorder(modifierText, x + 5, y + 6, { fontSize: 6 });
        });
        
        // Combate (derecha)
        const combat = drawSection('COMBATE', 250, 85, 120, 35);
        currentY = combat.y;
        
        // Clase de Armadura
        let ac = 10; // Base
        if (currentCharacter.equipment.armor && currentCharacter.equipment.armor.length > 0) {
            const armor = currentCharacter.equipment.armor[0];
            if (armor.type === 'light' || armor.type === 'medium' || armor.type === 'heavy') {
                ac = armor.ac || 10;
            }
        }
        if (currentCharacter.equipment.armor && currentCharacter.equipment.armor.length > 0) {
            const armor = currentCharacter.equipment.armor[0];
            if (armor.type === 'light') {
                ac += dexMod;
            } else if (armor.type === 'medium') {
                ac += Math.min(dexMod, 2);
            }
        } else {
            ac += dexMod; // Sin armadura
        }
        
        drawTextWithBorder(`Clase de Armadura: ${ac}`, combat.x, currentY);
        currentY += 5;
        
        // Puntos de Golpe
        const conMod = DnDData.calculateAttributeModifierWithRace(currentCharacter.attributes.con || 10, currentCharacter.race, currentCharacter.subrace);
        const baseHP = currentCharacter.classes.reduce((sum, cls) => {
            const classData = DnDData.classes[cls.name];
            const hitDie = classData ? parseInt(classData.hitDie) : 8;
            return sum + (hitDie + conMod) * cls.level;
        }, 0);
        
        drawTextWithBorder(`Puntos de Golpe: ${baseHP}`, combat.x, currentY);
        currentY += 5;
        
        // Velocidad
        let speed = 30; // Base humana
        if (currentCharacter.race && DnDData.races[currentCharacter.race]) {
            speed = DnDData.races[currentCharacter.race].speed || 30;
        }
        drawTextWithBorder(`Velocidad: ${speed} pies`, combat.x, currentY);
        currentY += 5;
        
        // Resistencia a daño
        const resistances = [];
        if (currentCharacter.race && DnDData.races[currentCharacter.race].damageResistances) {
            resistances.push(...DnDData.races[currentCharacter.race].damageResistances);
        }
        if (resistances.length > 0) {
            drawTextWithBorder(`Resistencias: ${resistances.join(', ')}`, combat.x, currentY);
        }
        
        // Equipamiento (tercera fila)
        const equipment = drawSection('EQUIPAMIENTO', margin, 130, 200, 40);
        currentY = equipment.y;
        
        // Armas
        if (currentCharacter.equipment.weapons && currentCharacter.equipment.weapons.length > 0) {
            drawTextWithBorder('Armas:', equipment.x, currentY);
            currentY += 5;
            currentCharacter.equipment.weapons.forEach(weapon => {
                const weaponText = `${weapon.name} (${weapon.damage || '1d4'})`;
                drawTextWithBorder(weaponText, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
            currentY += 2;
        }
        
        // Armadura
        if (currentCharacter.equipment.armor && currentCharacter.equipment.armor.length > 0) {
            drawTextWithBorder('Armadura:', equipment.x, currentY);
            currentY += 5;
            currentCharacter.equipment.armor.forEach(armor => {
                drawTextWithBorder(armor.name, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
            currentY += 2;
        }
        
        // Objetos
        if (currentCharacter.equipment.items && currentCharacter.equipment.items.length > 0) {
            drawTextWithBorder('Objetos:', equipment.x, currentY);
            currentY += 5;
            currentCharacter.equipment.items.forEach(item => {
                drawTextWithBorder(item.name, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
        }
        
        // Hechizos (derecha)
        if (currentCharacter.spells && currentCharacter.spells.length > 0) {
            const spells = drawSection('HECHIZOS', 250, 130, 120, 40);
            currentY = spells.y;
            
            // Agrupar por nivel
            const spellsByLevel = {};
            currentCharacter.spells.forEach(spell => {
                if (!spellsByLevel[spell.level]) {
                    spellsByLevel[spell.level] = [];
                }
                spellsByLevel[spell.level].push(spell);
            });
            
            Object.keys(spellsByLevel).sort((a, b) => parseInt(a) - parseInt(b)).forEach(level => {
                drawTextWithBorder(`Nivel ${level}:`, spells.x, currentY, { fontSize: 8, fontStyle: 'bold' });
                currentY += 4;
                
                spellsByLevel[level].forEach(spell => {
                    drawTextWithBorder(spell.name, spells.x + 5, currentY, { fontSize: 6 });
                    currentY += 3;
                });
                currentY += 2;
            });
        }
        
        // PÁGINA 2: DETALLES ADICIONALES
        
        doc.addPage('landscape');
        
        // Título de la segunda página
        drawTextWithBorder('DETALLES DEL PERSONAJE - PÁGINA 2', pageWidth / 2, 20, { 
            fontSize: titleFontSize, 
            fontStyle: 'bold', 
            align: 'center' 
        });
        
        // Rasgos raciales
        if (currentCharacter.race && DnDData.races[currentCharacter.race]) {
            const racialTraits = drawSection('RASGOS RACIALES', margin, 35, 180, 60);
            currentY = racialTraits.y;
            
            const race = DnDData.races[currentCharacter.race];
            
            if (race.traits) {
                race.traits.forEach(trait => {
                    drawTextWithBorder(`• ${trait.name}: ${trait.description}`, racialTraits.x, currentY, { 
                        fontSize: 8, 
                        maxWidth: racialTraits.width - 5 
                    });
                    currentY += 8;
                });
            }
            
            if (race.abilities) {
                drawTextWithBorder('Habilidades raciales:', racialTraits.x, currentY);
                currentY += 5;
                race.abilities.forEach(ability => {
                    drawTextWithBorder(`• ${ability}`, racialTraits.x + 5, currentY, { fontSize: 8 });
                    currentY += 4;
                });
            }
        }
        
        // Rasgos de clase
        const classFeatures = drawSection('RASGOS DE CLASE', 200, 35, 180, 60);
        currentY = classFeatures.y;
        
        currentCharacter.classes.forEach(cls => {
            const classData = DnDData.classes[cls.name];
            if (classData) {
                drawTextWithBorder(`${classData.name} Nivel ${cls.level}:`, classFeatures.x, currentY, { 
                    fontSize: 8, 
                    fontStyle: 'bold' 
                });
                currentY += 5;
                
                if (classData.features && classData.features[cls.level]) {
                    classData.features[cls.level].forEach(feature => {
                        drawTextWithBorder(`• ${feature}`, classFeatures.x + 5, currentY, { 
                            fontSize: 7, 
                            maxWidth: classFeatures.width - 10 
                        });
                        currentY += 6;
                    });
                }
                currentY += 3;
            }
        });
        
        // Trasfondo
        if (currentCharacter.background && DnDData.backgrounds[currentCharacter.background]) {
            const background = drawSection('TRASFONDO', margin, 105, 180, 40);
            currentY = background.y;
            
            const bgData = DnDData.backgrounds[currentCharacter.background];
            drawTextWithBorder(bgData.name, background.x, currentY, { fontSize: 10, fontStyle: 'bold' });
            currentY += 6;
            
            if (bgData.description) {
                drawTextWithBorder(bgData.description, background.x, currentY, { 
                    fontSize: 8, 
                    maxWidth: background.width - 5 
                });
            }
        }
        
        // Equipamiento homebrew
        if (currentCharacter.homebrewEquipment && currentCharacter.homebrewEquipment.length > 0) {
            const homebrew = drawSection('EQUIPAMIENTO HOMEBREW', 200, 105, 180, 40);
            currentY = homebrew.y;
            
            currentCharacter.homebrewEquipment.forEach(item => {
                drawTextWithBorder(`• ${item.name} (${item.type})`, homebrew.x, currentY, { fontSize: 8 });
                currentY += 5;
                
                if (item.description) {
                    drawTextWithBorder(item.description, homebrew.x + 5, currentY, { 
                        fontSize: 7, 
                        maxWidth: homebrew.width - 10 
                    });
                    currentY += 6;
                }
            });
        }
        
        // Notas del jugador
        const notes = drawSection('NOTAS DEL JUGADOR', margin, 155, pageWidth - (margin * 2), 40);
        currentY = notes.y;
        
        drawTextWithBorder('Aquí puedes escribir notas sobre tu personaje, historia, objetivos, etc.', 
            notes.x, currentY, { fontSize: 8, fontStyle: 'italic' });
        
        // Pie de página
        const totalPages = doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(smallFontSize);
            doc.setFont('helvetica', 'italic');
            doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
            doc.text(`Generado el ${new Date().toLocaleDateString('es-ES')}`, margin, pageHeight - 10);
        }
        
        // Guardar el PDF
        const fileName = `${currentCharacter.name || 'personaje'}_DnD5e_Ficha.pdf`;
        doc.save(fileName);
        
        alert('Ficha de personaje exportada a PDF exitosamente!');
        
    } catch (error) {
        console.error('Error al generar PDF:', error);
        alert('Error al generar el PDF. Por favor, intenta de nuevo.');
    }
}
