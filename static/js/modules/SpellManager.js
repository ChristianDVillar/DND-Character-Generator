/**
 * Módulo para manejar hechizos
 */
class SpellManager {
    constructor(character) {
        this.character = character;
    }

    // Abrir modal de hechizos
    openSpellModal() {
        const spellModal = document.getElementById('spellModal');
        if (spellModal) {
            spellModal.classList.add('show');
            this.updateAvailableSpells();
        }
    }

    // Cerrar modal de hechizos
    closeSpellModal() {
        const spellModal = document.getElementById('spellModal');
        if (spellModal) {
            spellModal.classList.remove('show');
        }
    }

    // Actualizar hechizos disponibles
    updateAvailableSpells() {
        const availableSpells = this.getAvailableSpells();
        this.updateSpellInterface(availableSpells);
    }

    // Obtener hechizos disponibles para el personaje
    getAvailableSpells() {
        const availableSpells = {};
        
        // Obtener clases directamente del formulario si el personaje no las tiene
        let classes = this.character.classes;
        if (!classes || classes.length === 0) {
            classes = this.getClassesFromForm();
        }
        
        console.log('Character classes:', this.character.classes);
        console.log('Form classes:', classes);
        
        classes.forEach(classEntry => {
            const className = classEntry.name;
            const classLevel = classEntry.level;
            
            console.log(`Processing class: ${className}, level: ${classLevel}, subclass: ${classEntry.subclass}`);
            
            // Si es una subclase, usar la clase principal para buscar hechizos
            let mainClassName = className;
            if (classEntry.subclass) {
                // Buscar la clase principal que contiene esta subclase
                for (const [classKey, classData] of Object.entries(DnDData.classes)) {
                    if (classData.subclasses && classData.subclasses.includes(classEntry.subclass)) {
                        mainClassName = classKey;
                        console.log(`Found main class: ${mainClassName} for subclass: ${classEntry.subclass}`);
                        break;
                    }
                }
            }
            
            // Verificar si la clase puede usar hechizos (todas las clases pueden usar hechizos en D&D 5e)
            const spells = this.getSpellsByClassAndLevel(mainClassName, classLevel);
            console.log(`Found ${spells.length} spells for class ${mainClassName} at level ${classLevel}`);
            
            if (spells.length > 0) {
                // Usar el nombre de la clase principal para agrupar hechizos
                const displayName = classEntry.subclass ? `${className} (${classEntry.subclass})` : className;
                availableSpells[displayName] = spells;
            }
        });
        
        console.log('Available spells:', availableSpells);
        return availableSpells;
    }

    // Obtener clases directamente del formulario
    getClassesFromForm() {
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

    // Obtener hechizos por clase y nivel
    getSpellsByClassAndLevel(className, level) {
        const spells = [];
        
        // Buscar hechizos que la clase puede usar
        Object.keys(DnDData.spells).forEach(spellKey => {
            const spell = DnDData.spells[spellKey];
            
            // Verificar si la clase puede usar este hechizo
            if (spell.classes && spell.classes.includes(className)) {
                // Verificar si el nivel del personaje es suficiente
                if (spell.level <= level) {
                    spells.push({
                        name: spellKey,
                        level: spell.level,
                        class: className,
                        ...spell
                    });
                }
            }
        });
        
        // Ordenar por nivel y luego por nombre
        spells.sort((a, b) => {
            if (a.level !== b.level) {
                return a.level - b.level;
            }
            return a.name.localeCompare(b.name);
        });
        
        return spells;
    }

    // Actualizar interfaz de hechizos
    updateSpellInterface(availableSpells) {
        const spellSection = document.getElementById('spellSection');
        if (!spellSection) return;
        
        spellSection.innerHTML = '';
        
        Object.keys(availableSpells).forEach(className => {
            const classSpells = availableSpells[className];
            
            if (classSpells.length > 0) {
                const classHeader = document.createElement('h4');
                // Extraer el nivel de la clase del formulario
                const formClasses = this.getClassesFromForm();
                const classEntry = formClasses.find(c => {
                    if (className.includes('(') && className.includes(')')) {
                        // Si es "Mago (conjuración)", buscar por "Mago"
                        const mainClassName = className.split(' (')[0];
                        return c.name === mainClassName;
                    } else {
                        return c.name === className;
                    }
                });
                const classLevel = classEntry ? classEntry.level : 1;
                
                classHeader.textContent = `${className} (Nivel ${classLevel})`;
                classHeader.className = 'spell-class-header';
                spellSection.appendChild(classHeader);
                
                classSpells.forEach(spell => {
                    const spellDiv = document.createElement('div');
                    spellDiv.className = 'spell-option';
                    spellDiv.innerHTML = `
                        <span class="spell-name">${spell.name}</span>
                        <span class="spell-level">Nivel ${spell.level}</span>
                        <span class="spell-class">${spell.class}</span>
                    `;
                    
                    // Agregar tooltip con descripción
                    if (spell.description) {
                        spellDiv.title = spell.description;
                    }
                    
                    spellDiv.onclick = () => this.addSpellToCharacter(spell.name, spell.class);
                    spellSection.appendChild(spellDiv);
                });
            }
        });
        
        // Si no hay hechizos disponibles, mostrar mensaje
        if (Object.keys(availableSpells).length === 0 || 
            Object.values(availableSpells).every(spells => spells.length === 0)) {
            spellSection.innerHTML = '<p class="no-spells">No hay hechizos disponibles para las clases seleccionadas.</p>';
        }
    }

    // Agregar hechizo al personaje
    addSpellToCharacter(spellName, className) {
        if (!this.character.spells) {
            this.character.spells = [];
        }
        
        // Verificar si ya tiene el hechizo
        const existingSpell = this.character.spells.find(s => s.name === spellName && s.class === className);
        if (existingSpell) {
            Utils.showNotification('Ya tienes este hechizo', 'warning');
            return;
        }
        
        // Agregar el hechizo
        const spell = DnDData.spells[spellName];
        if (spell) {
            this.character.spells.push({
                name: spellName,
                class: className,
                level: spell.level || 0,
                school: spell.school || '',
                castingTime: spell.castingTime || '',
                range: spell.range || '',
                components: spell.components || [],
                duration: spell.duration || '',
                description: spell.description || ''
            });
            
            this.updateCharacterSpellList();
            Utils.showNotification(`Hechizo ${spellName} agregado`, 'success');
        }
    }

    // Actualizar lista de hechizos del personaje
    updateCharacterSpellList() {
        const characterSpellList = document.getElementById('characterSpellList');
        if (!characterSpellList) return;
        
        characterSpellList.innerHTML = '';
        
        if (!this.character.spells || this.character.spells.length === 0) {
            characterSpellList.innerHTML = '<p class="no-spells">No tienes hechizos seleccionados.</p>';
            return;
        }
        
        // Agrupar por clase
        const spellsByClass = {};
        this.character.spells.forEach(spell => {
            if (!spellsByClass[spell.class]) {
                spellsByClass[spell.class] = [];
            }
            spellsByClass[spell.class].push(spell);
        });
        
        Object.keys(spellsByClass).forEach(className => {
            const classSpells = spellsByClass[className];
            
            const classHeader = document.createElement('h4');
            classHeader.textContent = className;
            classHeader.className = 'spell-class-header';
            characterSpellList.appendChild(classHeader);
            
            classSpells.forEach(spell => {
                const spellDiv = document.createElement('div');
                spellDiv.className = 'character-spell';
                spellDiv.innerHTML = `
                    <span class="spell-name">${spell.name}</span>
                    <span class="spell-level">Nivel ${spell.level}</span>
                    <button class="remove-spell-btn" onclick="spellManager.removeSpellFromCharacter('${spell.name}', '${spell.class}')">×</button>
                `;
                
                // Agregar tooltip con descripción
                if (spell.description) {
                    spellDiv.title = spell.description;
                }
                
                characterSpellList.appendChild(spellDiv);
            });
        });
    }

    // Remover hechizo del personaje
    removeSpellFromCharacter(spellName, className) {
        if (!this.character.spells) return;
        
        const spellIndex = this.character.spells.findIndex(s => s.name === spellName && s.class === className);
        if (spellIndex !== -1) {
            this.character.spells.splice(spellIndex, 1);
            this.updateCharacterSpellList();
            Utils.showNotification(`Hechizo ${spellName} removido`, 'success');
        }
    }
}

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpellManager;
} else {
    window.SpellManager = SpellManager;
}
