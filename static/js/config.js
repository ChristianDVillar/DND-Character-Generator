/**
 * Configuración centralizada de la aplicación
 */
const APP_CONFIG = {
    // Configuración de la API
    API: {
        BASE_URL: 'http://localhost:5000/api',
        TIMEOUT: 10000,
        RETRY_ATTEMPTS: 3
    },
    
    // Configuración de la UI
    UI: {
        DEBOUNCE_DELAY: 300,
        THROTTLE_DELAY: 100,
        ANIMATION_DURATION: 300,
        NOTIFICATION_DURATION: 3000
    },
    
    // Configuración del personaje
    CHARACTER: {
        MAX_CLASSES: 5,
        MAX_LEVEL: 20,
        DEFAULT_ATTRIBUTE_VALUE: 10,
        MIN_ATTRIBUTE_VALUE: 1,
        MAX_ATTRIBUTE_VALUE: 20
    },
    
    // Configuración de equipamiento
    EQUIPMENT: {
        MAX_WEAPONS: 10,
        MAX_ARMOR: 5,
        MAX_ITEMS: 20,
        MAX_HOMEBREW: 10
    },
    
    // Configuración de hechizos
    SPELLS: {
        MAX_SPELLS_PER_CLASS: 50,
        MAX_SPELL_LEVEL: 9
    },
    
    // Configuración de PDF
    PDF: {
        PAGE_SIZE: 'a4',
        ORIENTATION: 'landscape',
        MARGIN: 15,
        FONT_SIZES: {
            title: 16,
            subtitle: 12,
            normal: 10,
            small: 8
        }
    },
    
    // Configuración de validación
    VALIDATION: {
        MIN_NAME_LENGTH: 2,
        MAX_NAME_LENGTH: 50,
        MIN_PLAYER_NAME_LENGTH: 2,
        MAX_PLAYER_NAME_LENGTH: 50
    },
    
    // Configuración de almacenamiento
    STORAGE: {
        LOCAL_STORAGE_KEY: 'dnd_characters',
    },
    
    // Configuración de rendimiento
    PERFORMANCE: {
        BATCH_SIZE: 100,
        CACHE_SIZE: 1000,
        DEBOUNCE_DELAY: 300
    },
    
    // Configuración de errores
    ERRORS: {
        SHOW_DETAILS: true,
        LOG_TO_CONSOLE: true,
        SHOW_NOTIFICATIONS: true
    },
    
    // Configuración de desarrollo
    DEVELOPMENT: {
        DEBUG_MODE: false,
        LOG_LEVEL: 'info', // 'debug', 'info', 'warn', 'error'
        ENABLE_PROFILING: false
    }
};

// Configuración específica por entorno
const ENV_CONFIG = {
    development: {
        ...APP_CONFIG,
        DEVELOPMENT: {
            ...APP_CONFIG.DEVELOPMENT,
            DEBUG_MODE: true,
            LOG_LEVEL: 'debug'
        }
    },
    production: {
        ...APP_CONFIG,
        DEVELOPMENT: {
            ...APP_CONFIG.DEVELOPMENT,
            DEBUG_MODE: false,
            LOG_LEVEL: 'error'
        },
        ERRORS: {
            ...APP_CONFIG.ERRORS,
            SHOW_DETAILS: false
        }
    }
};

// Determinar entorno
const getEnvironment = () => {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return 'development';
    }
    return 'production';
};

// Configuración activa
const ACTIVE_CONFIG = ENV_CONFIG[getEnvironment()];

// Función para obtener configuración
const getConfig = (path) => {
    const keys = path.split('.');
    let value = ACTIVE_CONFIG;
    
    for (const key of keys) {
        if (value && typeof value === 'object' && key in value) {
            value = value[key];
        } else {
            return undefined;
        }
    }
    
    return value;
};

// Función para establecer configuración
const setConfig = (path, value) => {
    const keys = path.split('.');
    let current = ACTIVE_CONFIG;
    
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!(key in current) || typeof current[key] !== 'object') {
            current[key] = {};
        }
        current = current[key];
    }
    
    current[keys[keys.length - 1]] = value;
};

// Función para validar configuración
const validateConfig = () => {
    const requiredPaths = [
        'API.BASE_URL',
        'CHARACTER.MAX_CLASSES',
        'CHARACTER.MAX_LEVEL',
        'UI.DEBOUNCE_DELAY'
    ];
    
    const errors = [];
    
    requiredPaths.forEach(path => {
        if (getConfig(path) === undefined) {
            errors.push(`Configuración requerida faltante: ${path}`);
        }
    });
    
    if (errors.length > 0) {
        console.error('Errores de configuración:', errors);
        return false;
    }
    
    return true;
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        APP_CONFIG,
        ENV_CONFIG,
        ACTIVE_CONFIG,
        getConfig,
        setConfig,
        validateConfig,
        getEnvironment
    };
} else {
    window.Config = {
        APP_CONFIG,
        ENV_CONFIG,
        ACTIVE_CONFIG,
        getConfig,
        setConfig,
        validateConfig,
        getEnvironment
    };
    
    // Configuración global para compatibilidad
    window.CONFIG = ACTIVE_CONFIG;
}
