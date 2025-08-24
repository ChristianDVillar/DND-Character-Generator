/**
 * Módulo para calcular estadísticas de combate
 */
class CombatCalculator {
    constructor(character) {
        this.character = character;
    }

    // Calcular Clase de Armadura
    calculateArmorClass() {
        let ac = 10; // Base
        
        // Aplicar modificador de Destreza
        const dexMod = this.character.getAttributeModifierWithRace('dex');
        ac += dexMod;
        
        // Aplicar armadura equipada
        if (this.character.equipment.armor && this.character.equipment.armor.length > 0) {
            const armor = this.character.equipment.armor[0];
            
            if (armor.type === 'light') {
                // Armadura ligera: CA base + modificador de Destreza
                ac = (armor.ac || 10) + dexMod;
            } else if (armor.type === 'medium') {
                // Armadura media: CA base + modificador de Destreza (máximo +2)
                ac = (armor.ac || 10) + Math.min(dexMod, 2);
            } else if (armor.type === 'heavy') {
                // Armadura pesada: CA base (sin modificador de Destreza)
                ac = armor.ac || 10;
            }
        }
        
        // Aplicar escudo
        const shield = this.character.equipment.armor.find(a => a.category === 'Escudo');
        if (shield) {
            ac += 2;
        }
        
        return Math.max(ac, 1); // Mínimo 1
    }

    // Calcular Puntos de Golpe
    calculateHitPoints() {
        let totalHP = 0;
        
        this.character.classes.forEach(cls => {
            const classData = window.DnDData.classes[cls.name];
            if (classData) {
                const hitDie = parseInt(classData.hitDie) || 8;
                const conMod = this.character.getAttributeModifierWithRace('con');
                const classHP = (hitDie + conMod) * cls.level;
                totalHP += Math.max(classHP, cls.level); // Mínimo 1 por nivel
            }
        });
        
        return Math.max(totalHP, 1);
    }

    // Calcular Iniciativa
    calculateInitiative() {
        return this.character.getAttributeModifierWithRace('dex');
    }

    // Calcular Percepción Pasiva
    calculatePassivePerception() {
        const wisMod = this.character.getAttributeModifierWithRace('wis');
        return 10 + wisMod;
    }

    // Calcular Velocidad
    calculateSpeed() {
        let speed = 30; // Base humana
        
        if (this.character.race && window.DnDData.races[this.character.race]) {
            speed = window.DnDData.races[this.character.race].speed || 30;
        }
        
        return speed;
    }

    // Calcular Dados de Golpe
    calculateHitDice() {
        return this.character.classes.map(cls => {
            const classData = window.DnDData.classes[cls.name];
            const hitDie = classData ? classData.hitDie : '1d8';
            return `${cls.level}${hitDie}`;
        }).join(', ');
    }

    // Calcular Resistencia a Daño
    calculateDamageResistances() {
        const resistances = [];
        
        if (this.character.race && window.DnDData.races[this.character.race]) {
            const race = window.DnDData.races[this.character.race];
            if (race.damageResistances) {
                resistances.push(...race.damageResistances);
            }
        }
        
        if (this.character.subrace && window.DnDData.subraces[this.character.subrace]) {
            const subrace = window.DnDData.subraces[this.character.subrace];
            if (subrace.damageResistances) {
                resistances.push(...subrace.damageResistances);
            }
        }
        
        return [...new Set(resistances)]; // Eliminar duplicados
    }

    // Calcular todas las estadísticas de combate
    calculateAllCombatStats() {
        return {
            armorClass: this.calculateArmorClass(),
            hitPoints: this.calculateHitPoints(),
            initiative: this.calculateInitiative(),
            passivePerception: this.calculatePassivePerception(),
            speed: this.calculateSpeed(),
            hitDice: this.calculateHitDice(),
            damageResistances: this.calculateDamageResistances(),
            proficiencyBonus: this.character.proficiencyBonus
        };
    }
}

// Exportar la clase
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CombatCalculator;
} else {
    window.CombatCalculator = CombatCalculator;
}
