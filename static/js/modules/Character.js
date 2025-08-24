/**
 * Módulo para manejar el estado del personaje
 */
class Character {
    constructor() {
        this.reset();
    }

    reset() {
        this.id = null;
        this.name = '';
        this.playerName = '';
        this.background = '';
        this.alignment = '';
        this.race = '';
        this.subrace = '';
        this.classes = [];
        this.attributes = {
            str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10
        };
        this.equipment = {
            weapons: [],
            armor: [],
            items: []
        };
        this.homebrewEquipment = [];
        this.spells = [];
        this.inspiration = false;
    }

    // Getters para cálculos derivados
    get totalLevel() {
        return this.classes.reduce((sum, cls) => sum + cls.level, 0);
    }

    get proficiencyBonus() {
        return Math.floor((this.totalLevel - 1) / 4) + 2;
    }

    getAttributeModifier(attribute) {
        const value = this.attributes[attribute] || 10;
        return Math.floor((value - 10) / 2);
    }

    getAttributeModifierWithRace(attribute) {
        let modifier = this.getAttributeModifier(attribute);
        
        // Aplicar bonificaciones raciales
        if (this.race && window.DnDData.races[this.race]) {
            const raceBonus = window.DnDData.races[this.race].abilityScoreIncrease[attribute] || 0;
            modifier += Math.floor(raceBonus / 2);
        }
        
        if (this.subrace && window.DnDData.subraces[this.subrace]) {
            const subraceBonus = window.DnDData.subraces[this.subrace].abilityScoreIncrease[attribute] || 0;
            modifier += Math.floor(subraceBonus / 2);
        }
        
        return modifier;
    }

    // Métodos para validación
    isValid() {
        return this.name && this.race && this.classes.length > 0;
    }

    getValidationErrors() {
        const errors = [];
        
        if (!this.name) errors.push('El nombre es requerido');
        if (!this.race) errors.push('La raza es requerida');
        if (this.classes.length === 0) errors.push('Al menos una clase es requerida');
        
        return errors;
    }

    // Métodos para equipamiento
    addEquipment(item, type) {
        if (!this.equipment[type + 's']) {
            this.equipment[type + 's'] = [];
        }
        this.equipment[type + 's'].push(item);
    }

    removeEquipment(itemName, type) {
        const equipmentArray = this.equipment[type + 's'];
        if (equipmentArray) {
            const index = equipmentArray.findIndex(item => item.name === itemName);
            if (index > -1) {
                equipmentArray.splice(index, 1);
                return true;
            }
        }
        return false;
    }

    // Métodos para hechizos
    addSpell(spell, className) {
        const existingSpell = this.spells.find(s => 
            s.name === spell.name && s.class === className
        );
        
        if (!existingSpell) {
            this.spells.push({
                ...spell,
                class: className
            });
            return true;
        }
        return false;
    }

    removeSpell(spellName, className) {
        const index = this.spells.findIndex(s => 
            s.name === spellName && s.class === className
        );
        
        if (index > -1) {
            this.spells.splice(index, 1);
            return true;
        }
        return false;
    }

    // Métodos para serialización
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            playerName: this.playerName,
            background: this.background,
            alignment: this.alignment,
            race: this.race,
            subrace: this.subrace,
            classes: this.classes,
            attributes: this.attributes,
            equipment: this.equipment,
            homebrewEquipment: this.homebrewEquipment,
            spells: this.spells,
            inspiration: this.inspiration,
            created: new Date().toISOString()
        };
    }

    fromJSON(data) {
        Object.assign(this, data);
        return this;
    }
}

// Exportar la clase
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Character;
} else {
    window.Character = Character;
}
