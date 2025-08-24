// Datos completos de D&D 5e

// Razas y Subrazas de todas las expansiones
const races = {
    // Player's Handbook (PHB)
    "humano": {
        name: "Humano",
        subraces: [],
        abilityScoreIncrease: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
        traits: ["Versatilidad Humana", "Idioma Adicional"],
        source: "PHB"
    },
    "elfo": {
        name: "Elfo",
        subraces: ["alto-elfo", "elfo-del-bosque", "elfo-oscuro"],
        abilityScoreIncrease: { dex: 2 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico"],
        source: "PHB"
    },
    "enano": {
        name: "Enano",
        subraces: ["enano-de-colinas", "enano-de-montaña"],
        abilityScoreIncrease: { con: 2 },
        traits: ["Visión en la Oscuridad", "Resistencia a Veneno", "Idioma Enano", "Entrenamiento con Armas"],
        source: "PHB"
    },
    "mediano": {
        name: "Mediano",
        subraces: ["mediano-pies-ligeros", "mediano-robusto"],
        abilityScoreIncrease: { dex: 2 },
        traits: ["Visión en la Oscuridad", "Afortunado", "Valiente", "Agilidad Natural"],
        source: "PHB"
    },
    "draconido": {
        name: "Draconido",
        subraces: [],
        abilityScoreIncrease: { str: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Daño", "Aliento", "Idioma Dracónico"],
        source: "PHB"
    },
    "gnomo": {
        name: "Gnomo",
        subraces: ["gnomo-de-los-bosques", "gnomo-de-las-rocas"],
        abilityScoreIncrease: { int: 2 },
        traits: ["Visión en la Oscuridad", "Astuto", "Idioma Gnómico"],
        source: "PHB"
    },
    "semielfo": {
        name: "Semielfo",
        subraces: [],
        abilityScoreIncrease: { cha: 2, str: 1, dex: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico"],
        source: "PHB"
    },
    "semiorco": {
        name: "Semiorco",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Intimidación", "Resistencia a Veneno", "Idioma Orco"],
        source: "PHB"
    },
    "tiefling": {
        name: "Tiefling",
        subraces: [],
        abilityScoreIncrease: { int: 1, cha: 2 },
        traits: ["Visión en la Oscuridad", "Resistencia al Fuego", "Idioma Infernal"],
        source: "PHB"
    },

    // Elemental Evil Player's Companion (EEPC)
    "aarakocra": {
        name: "Aarakocra",
        subraces: [],
        abilityScoreIncrease: { dex: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Vuelo", "Garras", "Idioma Aarakocra"],
        source: "EEPC"
    },
    "genasi": {
        name: "Genasi",
        subraces: ["genasi-del-aire", "genasi-de-la-tierra", "genasi-del-fuego", "genasi-del-agua"],
        abilityScoreIncrease: { con: 2 },
        traits: ["Visión en la Oscuridad", "Resistencia Elemental", "Idioma Primordial"],
        source: "EEPC"
    },
    "goliath": {
        name: "Goliath",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia al Frío", "Poderoso", "Idioma Gigante"],
        source: "EEPC"
    },

    // Volo's Guide to Monsters (VGM)
    "aasimar": {
        name: "Aasimar",
        subraces: ["aasimar-protegido", "aasimar-scourge", "aasimar-fallen"],
        abilityScoreIncrease: { cha: 2 },
        traits: ["Visión en la Oscuridad", "Resistencia a Necrótico y Radiante", "Idioma Celestial"],
        source: "VGM"
    },
    "bugbear": {
        name: "Bugbear",
        subraces: [],
        abilityScoreIncrease: { str: 2, dex: 1 },
        traits: ["Visión en la Oscuridad", "Sigiloso", "Largo Alcance", "Idioma Goblin"],
        source: "VGM"
    },
    "firbolg": {
        name: "Firbolg",
        subraces: [],
        abilityScoreIncrease: { wis: 2, str: 1 },
        traits: ["Visión en la Oscuridad", "Ocultación", "Idioma Gigante", "Idioma Élfico"],
        source: "VGM"
    },
    "goblin": {
        name: "Goblin",
        subraces: [],
        abilityScoreIncrease: { dex: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Sigiloso", "Idioma Goblin"],
        source: "VGM"
    },
    "hobgoblin": {
        name: "Hobgoblin",
        subraces: [],
        abilityScoreIncrease: { con: 2, int: 1 },
        traits: ["Visión en la Oscuridad", "Entrenamiento Marcial", "Idioma Goblin"],
        source: "VGM"
    },
    "kenku": {
        name: "Kenku",
        subraces: [],
        abilityScoreIncrease: { dex: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Mimético", "Idioma Común", "Idioma Auran"],
        source: "VGM"
    },
    "kobold": {
        name: "Kobold",
        subraces: [],
        abilityScoreIncrease: { dex: 2, str: -2 },
        traits: ["Visión en la Oscuridad", "Táctico", "Idioma Dracónico"],
        source: "VGM"
    },
    "lizardfolk": {
        name: "Lizardfolk",
        subraces: [],
        abilityScoreIncrease: { con: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Mordisco", "Resistencia al Frío", "Idioma Dracónico"],
        source: "VGM"
    },
    "orc": {
        name: "Orc",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Agresivo", "Idioma Orco"],
        source: "VGM"
    },
    "tabaxi": {
        name: "Tabaxi",
        subraces: [],
        abilityScoreIncrease: { dex: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Garras", "Idioma Común", "Idioma Felino"],
        source: "VGM"
    },
    "triton": {
        name: "Tritón",
        subraces: [],
        abilityScoreIncrease: { str: 1, con: 1, cha: 1 },
        traits: ["Visión en la Oscuridad", "Anfibio", "Idioma Primordial"],
        source: "VGM"
    },
    "yuan-ti": {
        name: "Yuan-ti",
        subraces: [],
        abilityScoreIncrease: { int: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Veneno", "Idioma Abisal", "Idioma Dracónico"],
        source: "VGM"
    },

    // Mordenkainen's Tome of Foes (MTF)
    "eladrin": {
        name: "Eladrin",
        subraces: [],
        abilityScoreIncrease: { dex: 2, int: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico", "Teleportación"],
        source: "MTF"
    },
    "gith": {
        name: "Gith",
        subraces: ["githyanki", "githzerai"],
        abilityScoreIncrease: { int: 1 },
        traits: ["Visión en la Oscuridad", "Idioma Gith"],
        source: "MTF"
    },
    "sea-elf": {
        name: "Elfo del Mar",
        subraces: [],
        abilityScoreIncrease: { dex: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico", "Anfibio"],
        source: "MTF"
    },
    "shadar-kai": {
        name: "Shadar-kai",
        subraces: [],
        abilityScoreIncrease: { dex: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico", "Resistencia a Necrótico"],
        source: "MTF"
    },

    // Guildmaster's Guide to Ravnica (GGR)
    "centaur": {
        name: "Centauro",
        subraces: [],
        abilityScoreIncrease: { str: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Velocidad", "Idioma Sylvan"],
        source: "GGR"
    },
    "loxodon": {
        name: "Loxodon",
        subraces: [],
        abilityScoreIncrease: { con: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Olfato", "Idioma Loxodon"],
        source: "GGR"
    },
    "minotaur": {
        name: "Minotauro",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Cuernos", "Idioma Minotauro"],
        source: "GGR"
    },
    "simic": {
        name: "Simic",
        subraces: [],
        abilityScoreIncrease: { con: 2, int: 1 },
        traits: ["Visión en la Oscuridad", "Adaptación", "Idioma Simic"],
        source: "GGR"
    },
    "vedalken": {
        name: "Vedalken",
        subraces: [],
        abilityScoreIncrease: { int: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Veneno", "Idioma Vedalken"],
        source: "GGR"
    },

    // Eberron: Rising from the Last War (ERLW)
    "changeling": {
        name: "Cambiaformas",
        subraces: [],
        abilityScoreIncrease: { dex: 1, cha: 2 },
        traits: ["Visión en la Oscuridad", "Cambio de Forma", "Idioma Común"],
        source: "ERLW"
    },
    "kalashtar": {
        name: "Kalashtar",
        subraces: [],
        abilityScoreIncrease: { wis: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Doble Personalidad", "Idioma Común", "Idioma Quori"],
        source: "ERLW"
    },
    "shifter": {
        name: "Cambiaformas",
        subraces: ["beasthide", "longtooth", "swiftstride", "wildhunt"],
        abilityScoreIncrease: { dex: 1 },
        traits: ["Visión en la Oscuridad", "Cambio", "Idioma Común"],
        source: "ERLW"
    },
    "warforged": {
        name: "Warforged",
        subraces: [],
        abilityScoreIncrease: { con: 2, str: 1 },
        traits: ["Visión en la Oscuridad", "Construido para la Guerra", "Idioma Común"],
        source: "ERLW"
    },

    // Mythic Odysseys of Theros (MOT)
    "leonin": {
        name: "Leonin",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Garras", "Idioma Leonin"],
        source: "MOT"
    },
    "satyr": {
        name: "Sátiro",
        subraces: [],
        abilityScoreIncrease: { dex: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Pies de Cabra", "Idioma Sylvan"],
        source: "MOT"
    },

    // Van Richten's Guide to Ravenloft (VRGR)
    "dhampir": {
        name: "Dhampir",
        subraces: [],
        abilityScoreIncrease: { dex: 1, int: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Necrótico", "Idioma Común"],
        source: "VRGR"
    },
    "hexblood": {
        name: "Hexblood",
        subraces: [],
        abilityScoreIncrease: { con: 1, cha: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Encantamiento", "Idioma Común"],
        source: "VRGR"
    },
    "reborn": {
        name: "Renacido",
        subraces: [],
        abilityScoreIncrease: { con: 1, str: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Veneno", "Idioma Común"],
        source: "VRGR"
    },

    // Fizban's Treasury of Dragons (FTD)
    "dragonborn": {
        name: "Dragonborn",
        subraces: ["chromatic", "metallic", "gem"],
        abilityScoreIncrease: { str: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Daño", "Aliento", "Idioma Dracónico"],
        source: "FTD"
    },

    // Spelljammer: Adventures in Space (SAS)
    "astral-elf": {
        name: "Elfo Astral",
        subraces: [],
        abilityScoreIncrease: { dex: 2, int: 1 },
        traits: ["Visión en la Oscuridad", "Inmune a Encantamiento", "Trance", "Idioma Élfico", "Viajero Astral"],
        source: "SAS"
    },
    "autognome": {
        name: "Autognomo",
        subraces: [],
        abilityScoreIncrease: { int: 2, dex: 1 },
        traits: ["Visión en la Oscuridad", "Construido", "Idioma Gnómico"],
        source: "SAS"
    },
    "giff": {
        name: "Giff",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Astral", "Idioma Giff"],
        source: "SAS"
    },
    "hadozee": {
        name: "Hadozee",
        subraces: [],
        abilityScoreIncrease: { dex: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Planeador", "Idioma Hadozee"],
        source: "SAS"
    },
    "plasmoid": {
        name: "Plasmoid",
        subraces: [],
        abilityScoreIncrease: { con: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Amorfo", "Idioma Plasmoid"],
        source: "SAS"
    },
    "thri-kreen": {
        name: "Thri-kreen",
        subraces: [],
        abilityScoreIncrease: { dex: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Múltiples Brazos", "Idioma Thri-kreen"],
        source: "SAS"
    },

    // Bigby Presents: Glory of the Giants (BPG)
    "cloud-giant": {
        name: "Gigante de las Nubes",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia al Trueno", "Idioma Gigante"],
        source: "BPG"
    },
    "fire-giant": {
        name: "Gigante de Fuego",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia al Fuego", "Idioma Gigante"],
        source: "BPG"
    },
    "frost-giant": {
        name: "Gigante de Escarcha",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia al Frío", "Idioma Gigante"],
        source: "BPG"
    },
    "hill-giant": {
        name: "Gigante de Colina",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Contundente", "Idioma Gigante"],
        source: "BPG"
    },
    "stone-giant": {
        name: "Gigante de Piedra",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Cortante", "Idioma Gigante"],
        source: "BPG"
    },
    "storm-giant": {
        name: "Gigante de Tormenta",
        subraces: [],
        abilityScoreIncrease: { str: 2, con: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia al Trueno", "Idioma Gigante"],
        source: "BPG"
    },

    // Planescape: Adventures in the Multiverse (PAM)
    "ardling": {
        name: "Ardling",
        subraces: ["exalted", "heavenly", "idyllic"],
        abilityScoreIncrease: { wis: 2, cha: 1 },
        traits: ["Visión en la Oscuridad", "Resistencia a Radiante", "Idioma Celestial"],
        source: "PAM"
    },
    "githzerai": {
        name: "Githzerai",
        subraces: [],
        abilityScoreIncrease: { int: 2, wis: 1 },
        traits: ["Visión en la Oscuridad", "Mental", "Idioma Gith"],
        source: "PAM"
    }
};

const subraces = {
    // Player's Handbook (PHB)
    "alto-elfo": { name: "Alto Elfo", abilityScoreIncrease: { int: 1 }, source: "PHB" },
    "elfo-del-bosque": { name: "Elfo del Bosque", abilityScoreIncrease: { wis: 1 }, source: "PHB" },
    "elfo-oscuro": { name: "Elfo Oscuro (Drow)", abilityScoreIncrease: { cha: 1 }, source: "PHB" },
    "enano-de-colinas": { name: "Enano de Colinas", abilityScoreIncrease: { wis: 1 }, source: "PHB" },
    "enano-de-montaña": { name: "Enano de Montaña", abilityScoreIncrease: { str: 2 }, source: "PHB" },
    "mediano-pies-ligeros": { name: "Mediano Pies Ligeros", abilityScoreIncrease: { cha: 1 }, source: "PHB" },
    "mediano-robusto": { name: "Mediano Robusto", abilityScoreIncrease: { con: 1 }, source: "PHB" },
    "gnomo-de-los-bosques": { name: "Gnomo de los Bosques", abilityScoreIncrease: { dex: 1 }, source: "PHB" },
    "gnomo-de-las-rocas": { name: "Gnomo de las Rocas", abilityScoreIncrease: { con: 1 }, source: "PHB" },

    // Elemental Evil Player's Companion (EEPC)
    "genasi-del-aire": { name: "Genasi del Aire", abilityScoreIncrease: { dex: 1 }, source: "EEPC" },
    "genasi-de-la-tierra": { name: "Genasi de la Tierra", abilityScoreIncrease: { str: 1 }, source: "EEPC" },
    "genasi-del-fuego": { name: "Genasi del Fuego", abilityScoreIncrease: { int: 1 }, source: "EEPC" },
    "genasi-del-agua": { name: "Genasi del Agua", abilityScoreIncrease: { wis: 1 }, source: "EEPC" },

    // Volo's Guide to Monsters (VGM)
    "aasimar-protegido": { name: "Aasimar Protegido", abilityScoreIncrease: { wis: 1 }, source: "VGM" },
    "aasimar-scourge": { name: "Aasimar Scourge", abilityScoreIncrease: { con: 1 }, source: "VGM" },
    "aasimar-fallen": { name: "Aasimar Fallen", abilityScoreIncrease: { str: 1 }, source: "VGM" },

    // Mordenkainen's Tome of Foes (MTF)
    "githyanki": { name: "Githyanki", abilityScoreIncrease: { str: 1 }, source: "MTF" },
    "githzerai": { name: "Githzerai", abilityScoreIncrease: { wis: 1 }, source: "MTF" },

    // Eberron: Rising from the Last War (ERLW)
    "beasthide": { name: "Beasthide", abilityScoreIncrease: { con: 1 }, source: "ERLW" },
    "longtooth": { name: "Longtooth", abilityScoreIncrease: { str: 1 }, source: "ERLW" },
    "swiftstride": { name: "Swiftstride", abilityScoreIncrease: { cha: 1 }, source: "ERLW" },
    "wildhunt": { name: "Wildhunt", abilityScoreIncrease: { wis: 1 }, source: "ERLW" },

    // Fizban's Treasury of Dragons (FTD)
    "chromatic": { name: "Cromático", abilityScoreIncrease: { str: 1 }, source: "FTD" },
    "metallic": { name: "Metálico", abilityScoreIncrease: { cha: 1 }, source: "FTD" },
    "gem": { name: "Gema", abilityScoreIncrease: { int: 1 }, source: "FTD" },

    // Planescape: Adventures in the Multiverse (PAM)
    "exalted": { name: "Exaltado", abilityScoreIncrease: { str: 1 }, source: "PAM" },
    "heavenly": { name: "Celestial", abilityScoreIncrease: { dex: 1 }, source: "PAM" },
    "idyllic": { name: "Idílico", abilityScoreIncrease: { con: 1 }, source: "PAM" }
};

// Clases y Subclases
const classes = {
    "guerrero": {
        name: "Guerrero",
        hitDie: 10,
        primaryAbility: "str",
        savingThrowProficiencies: ["str", "con"],
        subclasses: ["campeón", "batallero", "maestro-de-batalla"]
    },
    "paladín": {
        name: "Paladín",
        hitDie: 10,
        primaryAbility: "str",
        savingThrowProficiencies: ["str", "cha"],
        subclasses: ["devoción", "antiguos", "venganza", "corona", "conquista", "redención"]
    },
    "ranger": {
        name: "Ranger",
        hitDie: 10,
        primaryAbility: "dex",
        savingThrowProficiencies: ["str", "dex"],
        subclasses: ["cazador", "bestia", "gloom-stalker", "horizon-walker", "monster-slayer"]
    },
    "bárbaro": {
        name: "Bárbaro",
        hitDie: 12,
        primaryAbility: "str",
        savingThrowProficiencies: ["str", "con"],
        subclasses: ["berserker", "totem", "ancestral-guardian", "storm-herald", "zealot"]
    },
    "mago": {
        name: "Mago",
        hitDie: 6,
        primaryAbility: "int",
        savingThrowProficiencies: ["int", "wis"],
        subclasses: ["abjuración", "conjuración", "adivinación", "encantamiento", "evocación", "ilusión", "nigromancia", "transmutación", "war-magic"]
    },
    "brujo": {
        name: "Brujo",
        hitDie: 8,
        primaryAbility: "cha",
        savingThrowProficiencies: ["wis", "cha"],
        subclasses: ["archfey", "fiend", "great-old-one", "undying", "hexblade", "celestial"]
    },
    "hechicero": {
        name: "Hechicero",
        hitDie: 6,
        primaryAbility: "cha",
        savingThrowProficiencies: ["con", "cha"],
        subclasses: ["draconic", "wild-magic", "storm-sorcery", "divine-soul", "shadow-magic"]
    },
    "druida": {
        name: "Druida",
        hitDie: 8,
        primaryAbility: "wis",
        savingThrowProficiencies: ["int", "wis"],
        subclasses: ["dreams", "land", "moon", "shepherd", "spores", "stars"]
    },
    "monje": {
        name: "Monje",
        hitDie: 8,
        primaryAbility: "dex",
        savingThrowProficiencies: ["str", "dex"],
        subclasses: ["open-hand", "shadow", "four-elements", "long-death", "sun-soul", "drunken-master", "kensei"]
    },
    "clérigo": {
        name: "Clérigo",
        hitDie: 8,
        primaryAbility: "wis",
        savingThrowProficiencies: ["wis", "cha"],
        subclasses: ["knowledge", "life", "light", "nature", "tempest", "trickery", "war", "death", "arcana", "forge", "grave", "order", "peace", "twilight"]
    },
    "pícaro": {
        name: "Pícaro",
        hitDie: 8,
        primaryAbility: "dex",
        savingThrowProficiencies: ["dex", "int"],
        subclasses: ["assassin", "thief", "arcane-trickster", "mastermind", "swashbuckler", "scout", "inquisitive", "phantom", "soulknife"]
    },
    "bardo": {
        name: "Bardo",
        hitDie: 8,
        primaryAbility: "cha",
        savingThrowProficiencies: ["dex", "cha"],
        subclasses: ["lore", "valor", "glamour", "whispers", "eloquence", "creation", "eloquence"]
    },
    "artificiero": {
        name: "Artificiero",
        hitDie: 8,
        primaryAbility: "int",
        savingThrowProficiencies: ["con", "int"],
        subclasses: ["alchemist", "armorer", "artillerist", "battle-smith"]
    }
};

const subclasses = {
    "campeón": { name: "Campeón", description: "Maestro del combate físico" },
    "batallero": { name: "Batallero", description: "Estratega táctico" },
    "maestro-de-batalla": { name: "Maestro de Batalla", description: "Comandante experto" },
    "devoción": { name: "Devoción", description: "Paladín de la luz y la justicia" },
    "antiguos": { name: "Antiguos", description: "Protector de la naturaleza" },
    "venganza": { name: "Venganza", description: "Justiciero implacable" },
    "cazador": { name: "Cazador", description: "Rastreador experto" },
    "bestia": { name: "Bestia", description: "Compañero de criaturas" },
    "berserker": { name: "Berserker", description: "Guerrero frenético" },
    "totem": { name: "Totem", description: "Espíritu animal" },
    "abjuración": { name: "Abjuración", description: "Protector mágico" },
    "conjuración": { name: "Conjuración", description: "Creador de criaturas" },
    "adivinación": { name: "Adivinación", description: "Vidente del futuro" },
    "encantamiento": { name: "Encantamiento", description: "Manipulador mental" },
    "evocación": { name: "Evocación", description: "Destructor elemental" },
    "ilusión": { name: "Ilusión", description: "Maestro de engaños" },
    "nigromancia": { name: "Nigromancia", description: "Señor de la muerte" },
    "transmutación": { name: "Transmutación", description: "Cambiador de formas" },
    "archfey": { name: "Archfey", description: "Pacto con seres feéricos" },
    "fiend": { name: "Fiend", description: "Pacto con demonios" },
    "great-old-one": { name: "Gran Antiguo", description: "Pacto con entidades cósmicas" },
    "draconic": { name: "Dracónico", description: "Sangre de dragón" },
    "wild-magic": { name: "Magia Salvaje", description: "Poderes caóticos" },
    "dreams": { name: "Sueños", description: "Viajero onírico" },
    "land": { name: "Tierra", description: "Conectado con la naturaleza" },
    "moon": { name: "Luna", description: "Forma cambiante" },
    "open-hand": { name: "Mano Abierta", description: "Maestro del combate desarmado" },
    "shadow": { name: "Sombra", description: "Ninja místico" },
    "knowledge": { name: "Conocimiento", description: "Erudito divino" },
    "life": { name: "Vida", description: "Sanador divino" },
    "light": { name: "Luz", description: "Purificador de la oscuridad" },
    "assassin": { name: "Asesino", description: "Matador silencioso" },
    "thief": { name: "Ladrón", description: "Maestro del sigilo" },
    "arcane-trickster": { name: "Tramposo Arcano", description: "Pícaro mágico" },
    "lore": { name: "Sabiduría", description: "Erudito musical" },
    "valor": { name: "Valor", description: "Bardo guerrero" },
    "alchemist": { name: "Alquimista", description: "Creador de pociones" },
    "armorer": { name: "Armador", description: "Maestro de armaduras" }
};

// Equipamiento
const equipment = {
    weapons: [
        { name: "Espada Corta", type: "weapon", category: "Simple", damage: "1d6", damageType: "Perforante", properties: ["Ligera", "Finesse"] },
        { name: "Espada Larga", type: "weapon", category: "Marca", damage: "1d8", damageType: "Cortante", properties: ["Versátil (1d10)"] },
        { name: "Espada de Dos Manos", type: "weapon", category: "Marca", damage: "2d6", damageType: "Cortante", properties: ["Dos Manos", "Pesada"] },
        { name: "Arco Largo", type: "weapon", category: "Marca", damage: "1d8", damageType: "Perforante", properties: ["A Distancia", "Pesado", "Dos Manos", "Aminucioso"] },
        { name: "Ballesta", type: "weapon", category: "Simple", damage: "1d10", damageType: "Perforante", properties: ["A Distancia", "Pesado", "Dos Manos", "Recarga"] },
        { name: "Daga", type: "weapon", category: "Simple", damage: "1d4", damageType: "Perforante", properties: ["Ligera", "Finesse", "Arrojadiza (20/60)"] },
        { name: "Martillo de Guerra", type: "weapon", category: "Marca", damage: "1d8", damageType: "Contundente", properties: ["Versátil (1d10)"] },
        { name: "Hacha de Batalla", type: "weapon", category: "Marca", damage: "1d8", damageType: "Cortante", properties: ["Versátil (1d10)"] }
    ],
    armor: [
        { name: "Armadura de Cuero", type: "armor", category: "Ligera", armorClass: 11, properties: ["Sin desventaja en sigilo"] },
        { name: "Armadura de Cuero Tachonado", type: "armor", category: "Ligera", armorClass: 12, properties: ["Sin desventaja en sigilo"] },
        { name: "Cota de Malla", type: "armor", category: "Media", armorClass: 16, properties: ["Desventaja en sigilo"] },
        { name: "Armadura de Placas", type: "armor", category: "Pesada", armorClass: 18, properties: ["Desventaja en sigilo", "Requiere Fuerza 15"] },
        { name: "Escudo", type: "armor", category: "Escudo", armorClass: 2, properties: ["+2 CA"] }
    ],
    items: [
        { name: "Mochila", type: "item", category: "Equipamiento", description: "Contiene 30 lb de equipo" },
        { name: "Botas de Siete Leguas", type: "item", category: "Objeto Mágico", description: "Permite teletransporte" },
        { name: "Poción de Curación", type: "item", category: "Consumible", description: "Cura 2d4+2 puntos de vida" },
        { name: "Raciones de Viaje", type: "item", category: "Consumible", description: "Comida para un día" },
        { name: "Cuerda de Seda", type: "item", category: "Equipamiento", description: "50 pies de cuerda resistente" },
        { name: "Antorcha", type: "item", category: "Equipamiento", description: "Ilumina en un radio de 20 pies" }
    ]
};

// Trasfondos
const backgrounds = {
    "acolito": { name: "Acolito", skillProficiencies: ["Religión", "Perspicacia"], languages: 2, equipment: ["Amuleto sagrado", "Ropa de viaje", "5 inciensos", "Raciones de viaje", "15 po"] },
    "artesano": { name: "Artesano", skillProficiencies: ["Perspicacia", "Persuasión"], toolProficiencies: ["Herramientas de artesano"], equipment: ["Herramientas de artesano", "Ropa de viaje", "15 po"] },
    "artista": { name: "Artista", skillProficiencies: ["Acrobacia", "Persuasión"], toolProficiencies: ["Instrumento musical"], equipment: ["Instrumento musical", "Ropa de viaje", "15 po"] },
    "charlatán": { name: "Charlatán", skillProficiencies: ["Engaño", "Sigilo"], toolProficiencies: ["Herramientas de falsificador"], equipment: ["Ropa fina", "Herramientas de falsificador", "15 po"] },
    "criminal": { name: "Criminal", skillProficiencies: ["Engaño", "Sigilo"], toolProficiencies: ["Herramientas de ladrón"], equipment: ["Ropa oscura", "Herramientas de ladrón", "15 po"] },
    "erudito": { name: "Erudito", skillProficiencies: ["Historia", "Arcano"], languages: 2, equipment: ["Libro de conocimiento", "Ropa de viaje", "15 po"] },
    "forastero": { name: "Forastero", skillProficiencies: ["Atletismo", "Supervivencia"], toolProficiencies: ["Instrumento musical"], equipment: ["Instrumento musical", "Ropa de viaje", "10 po"] },
    "héroe": { name: "Héroe", skillProficiencies: ["Atletismo", "Intimidación"], toolProficiencies: ["Herramientas de artesano"], equipment: ["Herramientas de artesano", "Ropa de viaje", "10 po"] },
    "marinero": { name: "Marinero", skillProficiencies: ["Atletismo", "Percepción"], toolProficiencies: ["Herramientas de navegante"], equipment: ["Herramientas de navegante", "Ropa de viaje", "10 po"] },
    "noble": { name: "Noble", skillProficiencies: ["Historia", "Persuasión"], languages: 1, equipment: ["Ropa fina", "Anillo de sello", "Raciones de viaje", "25 po"] },
    "sabio": { name: "Sabio", skillProficiencies: ["Historia", "Arcano"], languages: 2, equipment: ["Libro de conocimiento", "Ropa de viaje", "10 po"] },
    "soldado": { name: "Soldado", skillProficiencies: ["Atletismo", "Intimidación"], toolProficiencies: ["Herramientas de artesano"], equipment: ["Herramientas de artesano", "Ropa de viaje", "10 po"] }
};

// Función para calcular modificadores de atributos
function calculateModifier(score) {
    return Math.floor((score - 10) / 2);
}

// Función para obtener el modificador como string
function getModifierString(score) {
    const modifier = calculateModifier(score);
    return modifier >= 0 ? `+${modifier}` : `${modifier}`;
}

// Función para obtener datos de raza
function getRaceData(raceName) {
    return races[raceName] || null;
}

// Función para obtener datos de subraza
function getSubraceData(subraceName) {
    return subraces[subraceName] || null;
}

// Función para obtener datos de clase
function getClassData(className) {
    return classes[className] || null;
}

// Función para obtener datos de subclase
function getSubclassData(subclassName) {
    return subclasses[subclassName] || null;
}

// Función para obtener equipamiento por tipo
function getEquipmentByType(type) {
    return equipment[type] || [];
}

// Función para buscar equipamiento
function searchEquipment(query, type = null) {
    const results = [];
    const searchQuery = query.toLowerCase();
    
    Object.keys(equipment).forEach(category => {
        if (type && category !== type) return;
        
        equipment[category].forEach(item => {
            if (item.name.toLowerCase().includes(searchQuery) || 
                item.description?.toLowerCase().includes(searchQuery) ||
                item.category?.toLowerCase().includes(searchQuery)) {
                results.push({ ...item, category });
            }
        });
    });
    
    return results;
}

// Función para obtener datos de trasfondo
function getBackgroundData(backgroundName) {
    return backgrounds[backgroundName] || null;
}

// ===== SISTEMA DE HECHIZOS =====
const spells = {
    // Hechizos de nivel 0 (Trucos)
    "prestidigitacion": {
        name: "Prestidigitación",
        level: 0,
        school: "Transmutación",
        castingTime: "1 acción",
        range: "10 pies",
        components: ["V", "S"],
        duration: "Hasta 1 hora",
        description: "Este hechizo es un truco menor que los magos novatos usan para practicar. Realizas una de las siguientes acciones: creas un efecto sensorial instantáneo e inofensivo, enciendes o apagas una vela, una antorcha o una pequeña hoguera, limpias o ensucias un objeto no más grande que 1 pie cúbico, enfrias, calientas o condimentas hasta 1 libra de material no vivo por 1 hora, haces que aparezca un color, una pequeña marca o un símbolo en un objeto o una superficie por 1 hora, o creas un sonido no verbal instantáneo que va desde un susurro hasta un grito.",
        requirements: "Ninguno",
        classes: ["mago", "bardo", "hechicero", "brujo"]
    },
    "rayo-de-escarcha": {
        name: "Rayo de Escarcha",
        level: 0,
        school: "Evocación",
        castingTime: "1 acción",
        range: "60 pies",
        components: ["V", "S"],
        duration: "Instantáneo",
        description: "Un rayo helado azul-blanco se lanza hacia una criatura dentro del alcance. Haz un ataque de hechizo a distancia. Si aciertas, el objetivo recibe 1d8 de daño por frío.",
        requirements: "Ninguno",
        classes: ["mago", "hechicero"]
    },
    "toque-electrico": {
        name: "Toque Eléctrico",
        level: 0,
        school: "Evocación",
        castingTime: "1 acción",
        range: "5 pies",
        components: ["V", "S"],
        duration: "Instantáneo",
        description: "La electricidad salta de tu mano hacia una criatura que intentes tocar. Haz un ataque de hechizo cuerpo a cuerpo. Si aciertas, el objetivo recibe 1d8 de daño por electricidad.",
        requirements: "Ninguno",
        classes: ["mago", "hechicero"]
    },
    "mensaje": {
        name: "Mensaje",
        level: 0,
        school: "Transmutación",
        castingTime: "1 acción",
        range: "120 pies",
        components: ["V", "S", "M"],
        duration: "1 ronda",
        description: "Susurras un mensaje en el oído de una criatura dentro del alcance. La criatura oye el mensaje y puede responder de la misma manera. El hechizo puede atravesar la mayoría de las barreras, pero no puede atravesar 1 pie de piedra, 1 pulgada de metal común, una fina lámina de plomo, o 3 pies de madera o tierra.",
        requirements: "Ninguno",
        classes: ["bardo", "mago", "hechicero"]
    },
    "luz": {
        name: "Luz",
        level: 0,
        school: "Evocación",
        castingTime: "1 acción",
        range: "Tocar",
        components: ["V", "M"],
        duration: "1 hora",
        description: "Haces que un objeto que puedas ver dentro del alcance brille como una antorcha, proporcionando luz brillante en un radio de 20 pies y luz tenue en un radio adicional de 20 pies.",
        requirements: "Ninguno",
        classes: ["bardo", "clérigo", "druida", "mago", "paladín", "hechicero"]
    },

    // Hechizos de nivel 1
    "bola-de-fuego": {
        name: "Bola de Fuego",
        level: 3,
        school: "Evocación",
        castingTime: "1 acción",
        range: "150 pies",
        components: ["V", "S", "M"],
        duration: "Instantáneo",
        description: "Una luz brillante se forma en tu mano elegida, crece hasta el tamaño de una pelota de tenis y vuela hacia el objetivo que elijas y luego explota. Cada criatura en una esfera de 20 pies de radio centrada en ese punto debe hacer una tirada de salvación de Destreza. Una criatura recibe 8d6 de daño por fuego si falla la tirada de salvación, o la mitad si tiene éxito.",
        requirements: "Nivel 5 de mago, hechicero o brujo",
        classes: ["mago", "hechicero", "brujo"]
    },
    "cura-heridas-leves": {
        name: "Cura Heridas Leves",
        level: 1,
        school: "Evocación",
        castingTime: "1 acción",
        range: "Tocar",
        components: ["V", "S"],
        duration: "Instantáneo",
        description: "Una criatura que toques recupera una cantidad de puntos de golpe igual a 1d8 + tu modificador de habilidad de lanzamiento de hechizos. Este hechizo no tiene efecto sobre muertos vivientes o constructos.",
        requirements: "Nivel 1 de clérigo, druida, paladín o ranger",
        classes: ["clérigo", "druida", "paladín", "ranger"]
    },
    "detectar-magia": {
        name: "Detectar Magia",
        level: 1,
        school: "Adivinación",
        castingTime: "1 acción",
        range: "Sí mismo",
        components: ["V", "S"],
        duration: "Concentración, hasta 10 minutos",
        description: "Por la duración, percibes la presencia de magia dentro de 30 pies de ti. Si percibes magia de esta manera, puedes usar tu acción para ver una aura tenue alrededor de cualquier criatura o objeto visible que porte magia, y aprendes su escuela de magia, si la tiene.",
        requirements: "Nivel 1 de bardo, clérigo, druida, paladín, ranger, mago o hechicero",
        classes: ["bardo", "clérigo", "druida", "paladín", "ranger", "mago", "hechicero"]
    },
    "escudo": {
        name: "Escudo",
        level: 1,
        school: "Abjuración",
        castingTime: "1 reacción",
        range: "Sí mismo",
        components: ["V", "S"],
        duration: "1 ronda",
        description: "Una barrera invisible de fuerza mágica aparece y te protege hasta el inicio de tu siguiente turno, otorgándote +5 a tu CA, incluyendo contra el ataque que activó el hechizo, y te hace inmune al daño de la magia de misil mágico.",
        requirements: "Nivel 1 de mago o hechicero",
        classes: ["mago", "hechicero"]
    },
    "dormir": {
        name: "Dormir",
        level: 1,
        school: "Encantamiento",
        castingTime: "1 acción",
        range: "90 pies",
        components: ["V", "S", "M"],
        duration: "1 minuto",
        description: "Este hechizo envía criaturas a un mágico sopor. Lanza 5d8; el total es cuántos puntos de golpe de criaturas este hechizo puede afectar. Las criaturas dentro de 20 pies de un punto que elijas dentro del alcance son afectadas en orden ascendente de sus puntos de golpe actuales.",
        requirements: "Nivel 1 de bardo, mago o hechicero",
        classes: ["bardo", "mago", "hechicero"]
    },

    // Hechizos de nivel 2
    "invisibilidad": {
        name: "Invisibilidad",
        level: 2,
        school: "Ilusión",
        castingTime: "1 acción",
        range: "Tocar",
        components: ["V", "S", "M"],
        duration: "Concentración, hasta 1 hora",
        description: "Una criatura y todo lo que lleve y use se vuelven invisibles hasta que el hechizo termine. El hechizo termina para un objetivo que ataque o lance un hechizo.",
        requirements: "Nivel 3 de bardo, mago, hechicero o brujo",
        classes: ["bardo", "mago", "hechicero", "brujo"]
    },
    "sugestion": {
        name: "Sugestión",
        level: 2,
        school: "Encantamiento",
        castingTime: "1 acción",
        range: "30 pies",
        components: ["V", "M"],
        duration: "Concentración, hasta 8 horas",
        description: "Influencias a una criatura que puedas ver dentro del alcance para que siga una actividad o curso de acción que sugieras verbalmente. El hechizo termina si tú o tus compañeros hacen algo dañino para el objetivo.",
        requirements: "Nivel 3 de bardo, mago, hechicero o brujo",
        classes: ["bardo", "mago", "hechicero", "brujo"]
    },

    // Hechizos de nivel 3
    "revivir-muertos": {
        name: "Revivir Muertos",
        level: 3,
        school: "Necromancia",
        castingTime: "1 hora",
        range: "Tocar",
        components: ["V", "S", "M"],
        duration: "Instantáneo",
        description: "Tocas una criatura que haya muerto dentro del último minuto. Si la muerte de esa criatura fue causada por daño, el hechizo la cura. Si la criatura murió por otra causa, el hechizo no tiene efecto.",
        requirements: "Nivel 5 de clérigo o paladín",
        classes: ["clérigo", "paladín"]
    }
};

// Función para obtener hechizos por clase
function getSpellsByClass(className) {
    const classSpells = [];
    for (const spellId in spells) {
        const spell = spells[spellId];
        if (spell.classes.includes(className.toLowerCase())) {
            classSpells.push(spell);
        }
    }
    return classSpells.sort((a, b) => a.level - b.level);
}

// Función para obtener hechizos por nivel
function getSpellsByLevel(level) {
    const levelSpells = [];
    for (const spellId in spells) {
        const spell = spells[spellId];
        if (spell.level === level) {
            levelSpells.push(spell);
        }
    }
    return levelSpells.sort((a, b) => a.name.localeCompare(b.name));
}

// Función para buscar hechizos
function searchSpells(query) {
    const results = [];
    const searchTerm = query.toLowerCase();
    for (const spellId in spells) {
        const spell = spells[spellId];
        if (spell.name.toLowerCase().includes(searchTerm) || 
            spell.school.toLowerCase().includes(searchTerm) ||
            spell.description.toLowerCase().includes(searchTerm)) {
            results.push(spell);
        }
    }
    return results;
}

// Función para calcular modificadores de atributos con bonificaciones de raza
function calculateAttributeModifierWithRace(attributeValue, race, subrace = null) {
    let modifier = calculateModifier(attributeValue);
    
    // Aplicar bonificaciones de raza
    if (race && races[race]) {
        const raceBonus = races[race].abilityScoreIncrease[attributeValue] || 0;
        modifier += calculateModifier(raceBonus);
    }
    
    // Aplicar bonificaciones de subraza
    if (subrace && subraces[subrace]) {
        const subraceBonus = subraces[subrace].abilityScoreIncrease[attributeValue] || 0;
        modifier += calculateModifier(subraceBonus);
    }
    
    return modifier;
}

// Función para obtener todas las bonificaciones de atributos de una raza
function getRaceAttributeBonuses(race, subrace = null) {
    let bonuses = {};
    
    if (race && races[race]) {
        bonuses = { ...races[race].abilityScoreIncrease };
    }
    
    if (subrace && subraces[subrace]) {
        for (const attr in subraces[subrace].abilityScoreIncrease) {
            bonuses[attr] = (bonuses[attr] || 0) + subraces[subrace].abilityScoreIncrease[attr];
        }
    }
    
    return bonuses;
}

// Función para obtener hechizos disponibles por nivel de personaje
function getAvailableSpellsByLevel(characterLevel, className) {
    const availableSpells = {};
    
    // Determinar qué niveles de hechizos puede lanzar según la clase y nivel
    let maxSpellLevel = 0;
    if (characterLevel >= 17) maxSpellLevel = 9;
    else if (characterLevel >= 15) maxSpellLevel = 8;
    else if (characterLevel >= 13) maxSpellLevel = 7;
    else if (characterLevel >= 11) maxSpellLevel = 6;
    else if (characterLevel >= 9) maxSpellLevel = 5;
    else if (characterLevel >= 7) maxSpellLevel = 4;
    else if (characterLevel >= 5) maxSpellLevel = 3;
    else if (characterLevel >= 3) maxSpellLevel = 2;
    else if (characterLevel >= 1) maxSpellLevel = 1;
    
    // Obtener hechizos disponibles por nivel
    for (let level = 0; level <= maxSpellLevel; level++) {
        availableSpells[level] = getSpellsByLevel(level).filter(spell => 
            spell.classes.includes(className.toLowerCase())
        );
    }
    
    return availableSpells;
}

// Exportar funciones y datos
window.DnDData = {
    races,
    subraces,
    classes,
    subclasses,
    equipment,
    backgrounds,
    calculateModifier,
    getModifierString,
    getRaceData,
    getSubraceData,
    getClassData,
    getSubclassData,
    getEquipmentByType,
    searchEquipment,
    getBackgroundData,
    spells,
    getSpellsByClass,
    getSpellsByLevel,
    searchSpells,
    calculateAttributeModifierWithRace,
    getRaceAttributeBonuses,
    getAvailableSpellsByLevel
};
