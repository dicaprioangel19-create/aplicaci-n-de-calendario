// ======================================
// LIFEOS STORAGE MANAGER
// ======================================

const STORAGE_KEYS = {
    AUTOMATIONS: "lifeos_automations",
    PROJECTS: "lifeos_projects"
};

// ======================================
// INITIALIZE STORAGE
// ======================================

function initializeStorage() {

    initializeAutomations();

    initializeProjects();

    console.log("Storage inicializado");

}

// ======================================
// AUTOMATIONS
// ======================================

function initializeAutomations() {

    const existingData = localStorage.getItem(
        STORAGE_KEYS.AUTOMATIONS
    );

    if (!existingData) {

        saveAutomations(defaultAutomations);

        console.log(
            "Automatizaciones iniciales cargadas"
        );

    }

}

function getAutomations() {

    const data = localStorage.getItem(
        STORAGE_KEYS.AUTOMATIONS
    );

    if (!data) return [];

    try {

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "Error leyendo automatizaciones",
            error
        );

        return [];

    }

}

function saveAutomations(automations) {

    localStorage.setItem(
        STORAGE_KEYS.AUTOMATIONS,
        JSON.stringify(automations)
    );

}

function addAutomation(automation) {

    const automations = getAutomations();

    automations.push(automation);

    saveAutomations(automations);

}

function updateAutomation(id, updatedAutomation) {

    const automations = getAutomations();

    const updatedList = automations.map(item => {

        if (item.id === id) {

            return {
                ...item,
                ...updatedAutomation
            };

        }

        return item;

    });

    saveAutomations(updatedList);

}

function deleteAutomation(id) {

    const automations = getAutomations();

    const filtered = automations.filter(item => {

        return item.id !== id;

    });

    saveAutomations(filtered);

}

// ======================================
// PROJECTS
// ======================================

function initializeProjects() {

    const existingData = localStorage.getItem(
        STORAGE_KEYS.PROJECTS
    );

    if (!existingData) {

        saveProjects(defaultProjects);

        console.log(
            "Proyectos iniciales cargados"
        );

    }

}

function getProjects() {

    const data = localStorage.getItem(
        STORAGE_KEYS.PROJECTS
    );

    if (!data) return [];

    try {

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "Error leyendo proyectos",
            error
        );

        return [];

    }

}

function saveProjects(projects) {

    localStorage.setItem(
        STORAGE_KEYS.PROJECTS,
        JSON.stringify(projects)
    );

}

function addProject(project) {

    const projects = getProjects();

    projects.push(project);

    saveProjects(projects);

}

function updateProject(id, updatedProject) {

    const projects = getProjects();

    const updatedList = projects.map(project => {

        if (project.id === id) {

            return {
                ...project,
                ...updatedProject
            };

        }

        return project;

    });

    saveProjects(updatedList);

}

function deleteProject(id) {

    const projects = getProjects();

    const filtered = projects.filter(project => {

        return project.id !== id;

    });

    saveProjects(filtered);

}

// ======================================
// GENERATE ID
// ======================================

function generateId() {

    return Date.now() +
        Math.floor(Math.random() * 1000);

}

// ======================================
// RESET STORAGE
// ======================================

function resetStorage() {

    localStorage.removeItem(
        STORAGE_KEYS.AUTOMATIONS
    );

    localStorage.removeItem(
        STORAGE_KEYS.PROJECTS
    );

    initializeStorage();

    console.log(
        "Storage reiniciado"
    );

}

// ======================================
// DEBUG HELPERS
// ======================================

function showStorageData() {

    console.log(
        "AUTOMATIONS:",
        getAutomations()
    );

    console.log(
        "PROJECTS:",
        getProjects()
    );

}

// ======================================
// STARTUP
// ======================================

initializeStorage();