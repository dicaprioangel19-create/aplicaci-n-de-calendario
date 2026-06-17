 // ======================================
// LIFEOS - DATOS INICIALES
// ======================================

const defaultAutomations = [

    {
        id: 1,

        name: "Asearme",

        category: "Salud",

        recurrenceType: "daily",

        days: [],

        startTime: "05:00",

        endTime: "05:20",

        active: true
    },

    {
        id: 2,

        name: "Preparar desayuno",

        category: "Salud",

        recurrenceType: "daily",

        days: [],

        startTime: "05:20",

        endTime: "05:50",

        active: true
    },

    {
        id: 3,

        name: "Botar basura",

        category: "Hogar",

        recurrenceType: "weekly",

        days: ["monday"],

        startTime: "17:00",

        endTime: "17:10",

        active: true
    },

    {
        id: 4,

        name: "Iglesia",

        category: "Espiritual",

        recurrenceType: "weekly",

        days: ["saturday"],

        startTime: "09:00",

        endTime: "12:00",

        active: true
    },

    {
        id: 5,

        name: "Mercado",

        category: "Hogar",

        recurrenceType: "biweekly",

        days: ["monday"],

        startTime: "09:00",

        endTime: "11:00",

        active: true
    },

    {
        id: 6,

        name: "Gimnasio",

        category: "Salud",

        recurrenceType: "weekA",

        days: ["monday", "wednesday", "friday"],

        startTime: "18:00",

        endTime: "19:30",

        active: true
    },

    {
        id: 7,

        name: "Gimnasio",

        category: "Salud",

        recurrenceType: "weekB",

        days: ["tuesday", "thursday", "saturday"],

        startTime: "18:00",

        endTime: "19:30",

        active: true
    }

];

// ======================================
// PROYECTOS INICIALES
// ======================================

const defaultProjects = [

    {
        id: 1,

        name: "Convertirme en Asistente Virtual",

        priority: "Alta",

        estimatedHours: 100,

        status: "En progreso"
    },

    {
        id: 2,

        name: "Aprender Inglés",

        priority: "Alta",

        estimatedHours: 500,

        status: "Activo"
    },

    {
        id: 3,

        name: "Crear Portafolio",

        priority: "Media",

        estimatedHours: 40,

        status: "Pendiente"
    }

];

// ======================================
// DÍAS DE LA SEMANA
// ======================================

const dayNames = {

    sunday: "Domingo",

    monday: "Lunes",

    tuesday: "Martes",

    wednesday: "Miércoles",

    thursday: "Jueves",

    friday: "Viernes",

    saturday: "Sábado"

};

// ======================================
// CATEGORÍAS
// ======================================

const categories = [

    "Salud",

    "Trabajo",

    "Hogar",

    "Finanzas",

    "Espiritual",

    "Desarrollo Personal"

];

// ======================================
// TIPOS DE RECURRENCIA
// ======================================

const recurrenceTypes = [

    {
        value: "daily",
        label: "Diario"
    },

    {
        value: "weekly",
        label: "Semanal"
    },

    {
        value: "biweekly",
        label: "Cada 15 días"
    },

    {
        value: "weekA",
        label: "Semana A"
    },

    {
        value: "weekB",
        label: "Semana B"
    }

];