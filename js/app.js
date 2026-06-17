// =========================
// LIFEOS APP
// =========================

document.addEventListener("DOMContentLoaded", () => {

    initializeApp();

});

// =========================
// INIT
// =========================

function initializeApp() {

    initializeDate();

    initializeSidebar();

    initializeNavigation();

    initializeRoutines();

    initializeTimeline();

    console.log("LifeOS iniciado correctamente");

}

// =========================
// DATE
// =========================

function initializeDate() {

    const dateInput = document.getElementById("selectedDate");

    if (!dateInput) return;

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    dateInput.value = `${year}-${month}-${day}`;

}

// =========================
// SIDEBAR
// =========================

function initializeSidebar() {

    const menuToggle = document.getElementById("menuToggle");

    const sidebar = document.getElementById("sidebar");

    const mainContent = document.querySelector(".main-content");

    if (!menuToggle || !sidebar || !mainContent) return;

    let isOpen = true;

    menuToggle.addEventListener("click", () => {

        if (window.innerWidth <= 768) {

            sidebar.classList.toggle("mobile-open");

            return;

        }

        isOpen = !isOpen;

        if (isOpen) {

            sidebar.classList.remove("closed");

            mainContent.classList.remove("full");

        } else {

            sidebar.classList.add("closed");

            mainContent.classList.add("full");

        }

    });

}

// =========================
// NAVIGATION
// =========================

function initializeNavigation() {

    const navButtons = document.querySelectorAll(".nav-item");

    const dashboardPage = document.getElementById("dashboardPage");

    const notionPage = document.getElementById("notionPage");

    navButtons.forEach(button => {

        button.addEventListener("click", () => {

            navButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const page = button.dataset.page;

            dashboardPage.classList.remove("active-page");
            notionPage.classList.remove("active-page");

            if (page === "dashboard") {

                dashboardPage.classList.add("active-page");

            }

            if (page === "notion") {

                notionPage.classList.add("active-page");

            }

        });

    });

}

// =========================
// FUTURE MODULES
// =========================

// Estas funciones quedarán listas
// para las próximas fases.

// Automations
function loadAutomations() {

    console.log("Cargar automatizaciones");

}

// Calendar
function generateCalendar() {

    console.log("Generar calendario");

}

// Timeline
function generateTimeline() {

    console.log("Generar timeline");

}

// Free Time
function calculateFreeTime() {

    console.log("Calcular tiempo libre");

}

// Projects
function loadProjects() {

    console.log("Cargar proyectos");

}