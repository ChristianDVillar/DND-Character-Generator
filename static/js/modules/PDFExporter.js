/**
 * Módulo para exportar personajes a PDF
 */
class PDFExporter {
    constructor(character) {
        this.character = character;
        this.doc = null;
        this.pageWidth = 0;
        this.pageHeight = 0;
        this.margin = 15;
        
        // Configuración de estilos
        this.fontSizes = {
            title: 16,
            subtitle: 12,
            normal: 10,
            small: 8
        };
    }

    // Verificar disponibilidad de jsPDF
    checkAvailability() {
        if (typeof window.jspdf === 'undefined') {
            throw new Error('La librería PDF no está disponible. Por favor, recarga la página.');
        }
    }

    // Verificar que el personaje sea válido
    validateCharacter() {
        if (!this.character.isValid()) {
            const errors = this.character.getValidationErrors();
            throw new Error(`Personaje inválido: ${errors.join(', ')}`);
        }
    }

    // Inicializar documento PDF
    initializeDocument() {
        const { jsPDF } = window.jspdf;
        this.doc = new jsPDF('landscape', 'mm', 'a4');
        this.pageWidth = this.doc.internal.pageSize.width;
        this.pageHeight = this.doc.internal.pageSize.height;
    }

    // Función para dibujar un rectángulo con borde
    drawBox(x, y, width, height, fillColor = null) {
        if (fillColor) {
            this.doc.setFillColor(fillColor[0], fillColor[1], fillColor[2]);
            this.doc.rect(x, y, width, height, 'F');
        }
        this.doc.rect(x, y, width, height);
    }

    // Función para dibujar texto con borde
    drawTextWithBorder(text, x, y, options = {}) {
        const { fontSize = this.fontSizes.normal, fontStyle = 'normal', align = 'left', maxWidth = null } = options;
        
        this.doc.setFontSize(fontSize);
        this.doc.setFont('helvetica', fontStyle);
        
        if (maxWidth) {
            text = this.doc.splitTextToSize(text, maxWidth);
        }
        
        this.doc.text(text, x, y, { align });
    }

    // Función para dibujar una sección
    drawSection(title, x, y, width, height) {
        // Título de la sección
        this.drawTextWithBorder(title, x + 2, y + 5, { 
            fontSize: this.fontSizes.subtitle, 
            fontStyle: 'bold' 
        });
        
        // Borde de la sección
        this.doc.setDrawColor(0, 0, 0);
        this.doc.setLineWidth(0.5);
        this.drawBox(x, y, width, height);
        
        return { x: x + 2, y: y + 8, width: width - 4, height: height - 8 };
    }

    // Dibujar página 1: Información básica y atributos
    drawPage1() {
        // Título principal
        this.drawTextWithBorder('HOJA DE PERSONAJE D&D 5e', this.pageWidth / 2, 20, { 
            fontSize: this.fontSizes.title, 
            fontStyle: 'bold', 
            align: 'center' 
        });

        // Información básica del personaje
        this.drawBasicInfo();
        
        // Atributos
        this.drawAttributes();
        
        // Información adicional
        this.drawAdditionalInfo();
        
        // Habilidades
        this.drawSkills();
        
        // Combate
        this.drawCombat();
        
        // Equipamiento
        this.drawEquipment();
        
        // Hechizos
        this.drawSpells();
    }

    // Dibujar información básica
    drawBasicInfo() {
        const basicInfo = this.drawSection('INFORMACIÓN BÁSICA', this.margin, 35, 80, 40);
        let currentY = basicInfo.y;
        
        const raceName = this.character.race ? 
            window.DnDData.races[this.character.race]?.name || this.character.race : 
            'Sin especificar';
        const subraceName = this.character.subrace ? 
            window.DnDData.subraces[this.character.subrace]?.name || this.character.subrace : '';
        
        this.drawTextWithBorder(`Nombre: ${this.character.name}`, basicInfo.x, currentY);
        currentY += 5;
        this.drawTextWithBorder(`Jugador: ${this.character.playerName || 'Sin especificar'}`, basicInfo.x, currentY);
        currentY += 5;
        this.drawTextWithBorder(`Raza: ${raceName}${subraceName ? ` (${subraceName})` : ''}`, basicInfo.x, currentY);
        currentY += 5;
        
        // Clases y niveles
        const classInfo = this.character.classes.map(cls => {
            const className = window.DnDData.classes[cls.name]?.name || cls.name;
            return `${className} ${cls.level}`;
        }).join(' / ');
        this.drawTextWithBorder(`Clases: ${classInfo}`, basicInfo.x, currentY);
        currentY += 5;
        
        if (this.character.background) {
            const backgroundName = window.DnDData.backgrounds[this.character.background]?.name || this.character.background;
            this.drawTextWithBorder(`Trasfondo: ${backgroundName}`, basicInfo.x, currentY);
            currentY += 5;
        }
        
        if (this.character.alignment) {
            this.drawTextWithBorder(`Alineamiento: ${this.character.alignment}`, basicInfo.x, currentY);
        }
    }

    // Dibujar atributos
    drawAttributes() {
        const attributes = this.drawSection('ATRIBUTOS', 110, 35, 120, 40);
        let currentY = attributes.y;
        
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
            
            const value = this.character.attributes[attr.key] || 10;
            const modifier = this.character.getAttributeModifierWithRace(attr.key);
            const modifierText = modifier >= 0 ? `+${modifier}` : `${modifier}`;
            
            // Dibujar círculo para el valor
            this.doc.circle(x + 15, y + 3, 8);
            this.drawTextWithBorder(value.toString(), x + 15, y + 5, { align: 'center', fontSize: 8 });
            
            // Nombre del atributo
            this.drawTextWithBorder(attr.name, x + 25, y + 2, { fontSize: 8, fontStyle: 'bold' });
            this.drawTextWithBorder(attr.abbr, x + 25, y + 6, { fontSize: 6 });
            
            // Modificador
            this.drawTextWithBorder(modifierText, x + 25, y + 10, { fontSize: 8, fontStyle: 'bold' });
        });
    }

    // Dibujar información adicional
    drawAdditionalInfo() {
        const additionalInfo = this.drawSection('INFORMACIÓN ADICIONAL', 250, 35, 80, 40);
        let currentY = additionalInfo.y;
        
        this.drawTextWithBorder(`Nivel Total: ${this.character.totalLevel}`, additionalInfo.x, currentY);
        currentY += 5;
        
        // Calcular XP aproximado
        const xpLevels = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
        const currentXP = this.character.totalLevel > 0 && this.character.totalLevel <= 20 ? 
            xpLevels[this.character.totalLevel - 1] : 0;
        this.drawTextWithBorder(`XP: ${currentXP.toLocaleString()}`, additionalInfo.x, currentY);
        currentY += 5;
        
        this.drawTextWithBorder(`Bonus Proficiencia: +${this.character.proficiencyBonus}`, additionalInfo.x, currentY);
        currentY += 5;
        
        const dexMod = this.character.getAttributeModifierWithRace('dex');
        this.drawTextWithBorder(`Iniciativa: ${dexMod >= 0 ? '+' : ''}${dexMod}`, additionalInfo.x, currentY);
    }

    // Dibujar habilidades
    drawSkills() {
        const skills = this.drawSection('HABILIDADES', this.margin, 85, 120, 35);
        let currentY = skills.y;
        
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
            
            const attrMod = this.character.getAttributeModifierWithRace(skill.attr);
            
            // Checkbox para proficiencia
            this.doc.rect(x, y, 3, 3);
            
            // Nombre de la habilidad
            this.drawTextWithBorder(skill.name, x + 5, y + 2, { fontSize: 6 });
            
            // Modificador
            const modifierText = attrMod >= 0 ? `+${attrMod}` : `${attrMod}`;
            this.drawTextWithBorder(modifierText, x + 5, y + 6, { fontSize: 6 });
        });
    }

    // Dibujar estadísticas de combate
    drawCombat() {
        const combat = this.drawSection('COMBATE', 250, 85, 120, 35);
        let currentY = combat.y;
        
        const combatStats = new window.CombatCalculator(this.character).calculateAllCombatStats();
        
        this.drawTextWithBorder(`Clase de Armadura: ${combatStats.armorClass}`, combat.x, currentY);
        currentY += 5;
        this.drawTextWithBorder(`Puntos de Golpe: ${combatStats.hitPoints}`, combat.x, currentY);
        currentY += 5;
        this.drawTextWithBorder(`Velocidad: ${combatStats.speed} pies`, combat.x, currentY);
        currentY += 5;
        
        if (combatStats.damageResistances.length > 0) {
            this.drawTextWithBorder(`Resistencias: ${combatStats.damageResistances.join(', ')}`, combat.x, currentY);
        }
    }

    // Dibujar equipamiento
    drawEquipment() {
        const equipment = this.drawSection('EQUIPAMIENTO', this.margin, 130, 200, 40);
        let currentY = equipment.y;
        
        // Armas
        if (this.character.equipment.weapons && this.character.equipment.weapons.length > 0) {
            this.drawTextWithBorder('Armas:', equipment.x, currentY);
            currentY += 5;
            this.character.equipment.weapons.forEach(weapon => {
                const weaponText = `${weapon.name} (${weapon.damage || '1d4'})`;
                this.drawTextWithBorder(weaponText, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
            currentY += 2;
        }
        
        // Armadura
        if (this.character.equipment.armor && this.character.equipment.armor.length > 0) {
            this.drawTextWithBorder('Armadura:', equipment.x, currentY);
            currentY += 5;
            this.character.equipment.armor.forEach(armor => {
                this.drawTextWithBorder(armor.name, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
            currentY += 2;
        }
        
        // Objetos
        if (this.character.equipment.items && this.character.equipment.items.length > 0) {
            this.drawTextWithBorder('Objetos:', equipment.x, currentY);
            currentY += 5;
            this.character.equipment.items.forEach(item => {
                this.drawTextWithBorder(item.name, equipment.x + 5, currentY, { fontSize: 8 });
                currentY += 4;
            });
        }
    }

    // Dibujar hechizos
    drawSpells() {
        if (this.character.spells && this.character.spells.length > 0) {
            const spells = this.drawSection('HECHIZOS', 250, 130, 120, 40);
            let currentY = spells.y;
            
            // Agrupar por nivel
            const spellsByLevel = {};
            this.character.spells.forEach(spell => {
                if (!spellsByLevel[spell.level]) {
                    spellsByLevel[spell.level] = [];
                }
                spellsByLevel[spell.level].push(spell);
            });
            
            Object.keys(spellsByLevel).sort((a, b) => parseInt(a) - parseInt(b)).forEach(level => {
                this.drawTextWithBorder(`Nivel ${level}:`, spells.x, currentY, { fontSize: 8, fontStyle: 'bold' });
                currentY += 4;
                
                spellsByLevel[level].forEach(spell => {
                    this.drawTextWithBorder(spell.name, spells.x + 5, currentY, { fontSize: 6 });
                    currentY += 3;
                });
                currentY += 2;
            });
        }
    }

    // Dibujar página 2: Detalles adicionales
    drawPage2() {
        this.doc.addPage('landscape');
        
        // Título de la segunda página
        this.drawTextWithBorder('DETALLES DEL PERSONAJE - PÁGINA 2', this.pageWidth / 2, 20, { 
            fontSize: this.fontSizes.title, 
            fontStyle: 'bold', 
            align: 'center' 
        });
        
        // Rasgos raciales
        this.drawRacialTraits();
        
        // Rasgos de clase
        this.drawClassFeatures();
        
        // Trasfondo
        this.drawBackground();
        
        // Equipamiento homebrew
        this.drawHomebrewEquipment();
        
        // Notas del jugador
        this.drawPlayerNotes();
        
        // Pie de página
        this.drawPageFooter();
    }

    // Dibujar rasgos raciales
    drawRacialTraits() {
        if (this.character.race && window.DnDData.races[this.character.race]) {
            const racialTraits = this.drawSection('RASGOS RACIALES', this.margin, 35, 180, 60);
            let currentY = racialTraits.y;
            
            const race = window.DnDData.races[this.character.race];
            
            if (race.traits) {
                race.traits.forEach(trait => {
                    this.drawTextWithBorder(`• ${trait.name}: ${trait.description}`, racialTraits.x, currentY, { 
                        fontSize: 8, 
                        maxWidth: racialTraits.width - 5 
                    });
                    currentY += 8;
                });
            }
            
            if (race.abilities) {
                this.drawTextWithBorder('Habilidades raciales:', racialTraits.x, currentY);
                currentY += 5;
                race.abilities.forEach(ability => {
                    this.drawTextWithBorder(`• ${ability}`, racialTraits.x + 5, currentY, { fontSize: 8 });
                    currentY += 4;
                });
            }
        }
    }

    // Dibujar rasgos de clase
    drawClassFeatures() {
        const classFeatures = this.drawSection('RASGOS DE CLASE', 200, 35, 180, 60);
        let currentY = classFeatures.y;
        
        this.character.classes.forEach(cls => {
            const classData = window.DnDData.classes[cls.name];
            if (classData) {
                this.drawTextWithBorder(`${classData.name} Nivel ${cls.level}:`, classFeatures.x, currentY, { 
                    fontSize: 8, 
                    fontStyle: 'bold' 
                });
                currentY += 5;
                
                if (classData.features && classData.features[cls.level]) {
                    classData.features[cls.level].forEach(feature => {
                        this.drawTextWithBorder(`• ${feature}`, classFeatures.x + 5, currentY, { 
                            fontSize: 7, 
                            maxWidth: classFeatures.width - 10 
                        });
                        currentY += 6;
                    });
                }
                currentY += 3;
            }
        });
    }

    // Dibujar trasfondo
    drawBackground() {
        if (this.character.background && window.DnDData.backgrounds[this.character.background]) {
            const background = this.drawSection('TRASFONDO', this.margin, 105, 180, 40);
            let currentY = background.y;
            
            const bgData = window.DnDData.backgrounds[this.character.background];
            this.drawTextWithBorder(bgData.name, background.x, currentY, { fontSize: 10, fontStyle: 'bold' });
            currentY += 6;
            
            if (bgData.description) {
                this.drawTextWithBorder(bgData.description, background.x, currentY, { 
                    fontSize: 8, 
                    maxWidth: background.width - 5 
                });
            }
        }
    }

    // Dibujar equipamiento homebrew
    drawHomebrewEquipment() {
        if (this.character.homebrewEquipment && this.character.homebrewEquipment.length > 0) {
            const homebrew = this.drawSection('EQUIPAMIENTO HOMEBREW', 200, 105, 180, 40);
            let currentY = homebrew.y;
            
            this.character.homebrewEquipment.forEach(item => {
                this.drawTextWithBorder(`• ${item.name} (${item.type})`, homebrew.x, currentY, { fontSize: 8 });
                currentY += 5;
                
                if (item.description) {
                    this.drawTextWithBorder(item.description, homebrew.x + 5, currentY, { 
                        fontSize: 7, 
                        maxWidth: homebrew.width - 10 
                    });
                    currentY += 6;
                }
            });
        }
    }

    // Dibujar notas del jugador
    drawPlayerNotes() {
        const notes = this.drawSection('NOTAS DEL JUGADOR', this.margin, 155, this.pageWidth - (this.margin * 2), 40);
        let currentY = notes.y;
        
        this.drawTextWithBorder('Aquí puedes escribir notas sobre tu personaje, historia, objetivos, etc.', 
            notes.x, currentY, { fontSize: 8, fontStyle: 'italic' });
    }

    // Dibujar pie de página
    drawPageFooter() {
        const totalPages = this.doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            this.doc.setPage(i);
            this.doc.setFontSize(this.fontSizes.small);
            this.doc.setFont('helvetica', 'italic');
            this.doc.text(`Página ${i} de ${totalPages}`, this.pageWidth - this.margin, this.pageHeight - 10, { align: 'right' });
            this.doc.text(`Generado el ${new Date().toLocaleDateString('es-ES')}`, this.margin, this.pageHeight - 10);
        }
    }

    // Exportar a PDF
    export() {
        try {
            // Verificaciones
            this.checkAvailability();
            this.validateCharacter();
            
            // Inicializar documento
            this.initializeDocument();
            
            // Dibujar páginas
            this.drawPage1();
            this.drawPage2();
            
            // Guardar PDF
            const fileName = `${this.character.name || 'personaje'}_DnD5e_Ficha.pdf`;
            this.doc.save(fileName);
            
            return { success: true, fileName };
            
        } catch (error) {
            console.error('Error al generar PDF:', error);
            throw error;
        }
    }
}

// Exportar la clase
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PDFExporter;
} else {
    window.PDFExporter = PDFExporter;
}
