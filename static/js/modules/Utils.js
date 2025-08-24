/**
 * Módulo de utilidades comunes
 */
class Utils {
    // Generar ID único
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Validar email
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Formatear número con separadores de miles
    static formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // Capitalizar primera letra
    static capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    // Generar nombre aleatorio
    static generateRandomName() {
        const names = [
            'Aragorn', 'Legolas', 'Gimli', 'Gandalf', 'Frodo', 'Sam', 'Merry', 'Pippin',
            'Boromir', 'Faramir', 'Éowyn', 'Éomer', 'Théoden', 'Denethor', 'Galadriel',
            'Elrond', 'Arwen', 'Celeborn', 'Treebeard', 'Tom Bombadil', 'Goldberry'
        ];
        return names[Math.floor(Math.random() * names.length)];
    }

    // Tirar dados
    static rollDice(notation) {
        const match = notation.match(/(\d+)d(\d+)([+-]\d+)?/);
        if (!match) return 0;
        
        const numDice = parseInt(match[1]);
        const dieSize = parseInt(match[2]);
        const modifier = match[3] ? parseInt(match[3]) : 0;
        
        let total = 0;
        for (let i = 0; i < numDice; i++) {
            total += Math.floor(Math.random() * dieSize) + 1;
        }
        
        return total + modifier;
    }

    // Tirar 4d6 y descartar el más bajo
    static roll4d6DropLowest() {
        const rolls = [];
        for (let i = 0; i < 4; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }
        rolls.sort((a, b) => b - a);
        return rolls[0] + rolls[1] + rolls[2];
    }

    // Generar array de atributos aleatorios
    static generateRandomAttributes() {
        return {
            str: this.roll4d6DropLowest(),
            dex: this.roll4d6DropLowest(),
            con: this.roll4d6DropLowest(),
            int: this.roll4d6DropLowest(),
            wis: this.roll4d6DropLowest(),
            cha: this.roll4d6DropLowest()
        };
    }

    // Calcular modificador de atributo
    static calculateModifier(attributeValue) {
        return Math.floor((attributeValue - 10) / 2);
    }

    // Calcular modificador con bonificaciones raciales
    static calculateAttributeModifierWithRace(attributeValue, race, subrace = null) {
        let modifier = this.calculateModifier(attributeValue);
        
        // Aplicar bonificaciones raciales
        if (race && window.DnDData.races[race]) {
            const raceBonus = window.DnDData.races[race].abilityScoreIncrease || {};
            Object.keys(raceBonus).forEach(attr => {
                if (attr in modifier) {
                    modifier[attr] += Math.floor(raceBonus[attr] / 2);
                }
            });
        }
        
        if (subrace && window.DnDData.subraces[subrace]) {
            const subraceBonus = window.DnDData.subraces[subrace].abilityScoreIncrease || {};
            Object.keys(subraceBonus).forEach(attr => {
                if (attr in modifier) {
                    modifier[attr] += Math.floor(subraceBonus[attr] / 2);
                }
            });
        }
        
        return modifier;
    }

    // Obtener bonificaciones de atributos de raza
    static getRaceAttributeBonuses(race, subrace = null) {
        const bonuses = {};
        
        if (race && window.DnDData.races[race]) {
            Object.assign(bonuses, window.DnDData.races[race].abilityScoreIncrease || {});
        }
        
        if (subrace && window.DnDData.subraces[subrace]) {
            Object.assign(bonuses, window.DnDData.subraces[subrace].abilityScoreIncrease || {});
        }
        
        return bonuses;
    }

    // Debounce function para optimizar búsquedas
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle function para limitar frecuencia de ejecución
    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Deep clone object
    static deepClone(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => this.deepClone(item));
        if (typeof obj === 'object') {
            const clonedObj = {};
            for (const key in obj) {
                if (obj.hasOwnProperty(key)) {
                    clonedObj[key] = this.deepClone(obj[key]);
                }
            }
            return clonedObj;
        }
    }

    // Validar objeto requerido
    static validateRequired(obj, requiredFields) {
        const errors = [];
        requiredFields.forEach(field => {
            if (!obj[field] || obj[field].toString().trim() === '') {
                errors.push(`El campo '${field}' es requerido`);
            }
        });
        return errors;
    }

    // Sanitizar string para HTML
    static sanitizeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Formatear fecha
    static formatDate(date, locale = 'es-ES') {
        return new Date(date).toLocaleDateString(locale, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Calcular edad
    static calculateAge(birthDate) {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    }

    // Generar hash simple
    static simpleHash(str) {
        let hash = 0;
        if (str.length === 0) return hash;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash;
    }

    // Verificar si es móvil
    static isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    // Verificar si es tablet
    static isTablet() {
        return /iPad|Android(?!.*Mobile)/i.test(navigator.userAgent);
    }

    // Verificar si es desktop
    static isDesktop() {
        return !this.isMobile() && !this.isTablet();
    }

    // Obtener tamaño de pantalla
    static getScreenSize() {
        return {
            width: window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth,
            height: window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight
        };
    }

    // Verificar si está en modo oscuro
    static isDarkMode() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    // Copiar al portapapeles
    static async copyToClipboard(text) {
        try {
            if (navigator.clipboard) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                // Fallback para navegadores antiguos
                const textArea = document.createElement('textarea');
                textArea.value = text;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            }
        } catch (err) {
            console.error('Error al copiar al portapapeles:', err);
            return false;
        }
    }

    // Descargar archivo
    static downloadFile(content, fileName, contentType = 'text/plain') {
        const blob = new Blob([content], { type: contentType });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    }

    // Mostrar notificación
    static showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos básicos
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Colores según tipo
        const colors = {
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FF9800',
            error: '#F44336'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        
        // Agregar CSS para animación
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Auto-remover después del tiempo especificado
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
        
        return notification;
    }
}

// Exportar la clase
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
} else {
    window.Utils = Utils;
}
