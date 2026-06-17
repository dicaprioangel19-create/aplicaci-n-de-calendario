// ======================================
// LIFEOS PROJECTS MANAGER
// ======================================

// ======================================
// INIT
// ======================================

function initializeProjects() {

    console.log(
        "Projects Manager iniciado"
    );

}

// ======================================
// GET ALL PROJECTS
// ======================================

function getAllProjects() {

    return getProjects();

}

// ======================================
// GET PROJECT BY ID
// ======================================

function getProjectById(id) {

    const projects =
        getProjects();

    return projects.find(
        project => {

            return project.id === id;

        }
    );

}

// ======================================
// CREATE PROJECT
// ======================================

function createProject(
    name,
    priority = "Media"
) {

    const project = {

        id: generateId(),

        name,

        priority,

        estimatedHours: 0,

        status: "Activo",

        createdAt:
            new Date().toISOString()

    };

    addProject(
        project
    );

    return project;

}

// ======================================
// UPDATE PROJECT
// ======================================

function editProject(
    id,
    data
) {

    updateProject(
        id,
        data
    );

}

// ======================================
// DELETE PROJECT
// ======================================

function removeProject(
    id
) {

    deleteProject(
        id
    );

}

// ======================================
// PROJECT STATS
// ======================================

function getProjectStats() {

    const projects =
        getProjects();

    return {

        total:
            projects.length,

        active:
            projects.filter(
                project =>
                    project.status ===
                    "Activo"
            ).length,

        completed:
            projects.filter(
                project =>
                    project.status ===
                    "Completado"
            ).length

    };

}

// ======================================
// SEARCH PROJECTS
// ======================================

function searchProjects(
    searchText
) {

    const projects =
        getProjects();

    return projects.filter(
        project => {

            return project.name
                .toLowerCase()
                .includes(
                    searchText.toLowerCase()
                );

        }
    );

}

// ======================================
// FILTER BY PRIORITY
// ======================================

function filterProjectsByPriority(
    priority
) {

    const projects =
        getProjects();

    return projects.filter(
        project => {

            return (
                project.priority ===
                priority
            );

        }
    );

}

// ======================================
// FILTER BY STATUS
// ======================================

function filterProjectsByStatus(
    status
) {

    const projects =
        getProjects();

    return projects.filter(
        project => {

            return (
                project.status ===
                status
            );

        }
    );

}

// ======================================
// COMPLETE PROJECT
// ======================================

function completeProject(
    id
) {

    updateProject(
        id,
        {
            status:
                "Completado"
        }
    );

}

// ======================================
// REOPEN PROJECT
// ======================================

function reopenProject(
    id
) {

    updateProject(
        id,
        {
            status:
                "Activo"
        }
    );

}

// ======================================
// TOTAL ESTIMATED HOURS
// ======================================

function getTotalEstimatedHours() {

    const projects =
        getProjects();

    return projects.reduce(
        (
            total,
            project
        ) => {

            return (
                total +
                (
                    project.estimatedHours || 0
                )
            );

        },
        0
    );

}

// ======================================
// DEBUG
// ======================================

function debugProjects() {

    console.log(
        "PROJECTS:"
    );

    console.table(
        getProjects()
    );

    console.log(
        "STATS:"
    );

    console.log(
        getProjectStats()
    );

}

// ======================================
// AUTO START
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeProjects();

    }
);