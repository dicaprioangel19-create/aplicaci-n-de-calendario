// ======================================
// LIFEOS ROUTINES MANAGER
// ======================================

// ======================================
// LOAD TABLE
// ======================================

function loadAutomationTable() {

    const tableBody =
        document.getElementById(
            "automationTableBody"
        );

    if (!tableBody) return;

    const automations =
        getAutomations();

    tableBody.innerHTML = "";

    if (automations.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No hay automatizaciones
                </td>
            </tr>
        `;

        return;

    }

    automations.forEach(
        automation => {

            const row =
                createAutomationRow(
                    automation
                );

            tableBody.appendChild(
                row
            );

        }
    );

}

// ======================================
// CREATE ROW
// ======================================

function createAutomationRow(
    automation
) {

    const tr =
        document.createElement(
            "tr"
        );

    tr.innerHTML = `

        <td>
            ${automation.name}
        </td>

        <td>
            ${automation.category}
        </td>

        <td>
            ${formatDays(
                automation.days
            )}
        </td>

        <td>
            ${automation.startTime}
        </td>

        <td>
            ${automation.endTime}
        </td>

        <td>
            ${
                automation.active
                    ? "✅"
                    : "❌"
            }
        </td>

        <td>

            <button
                class="delete-btn"
                onclick="deleteAutomationById(${automation.id})"
            >
                Eliminar
            </button>

        </td>

    `;

    return tr;

}

// ======================================
// DAYS FORMAT
// ======================================

function formatDays(
    days
) {

    if (!days)
        return "-";

    if (
        days.length === 0
    )
        return "Diario";

    return days.join(
        ", "
    );

}

// ======================================
// DELETE
// ======================================

function deleteAutomationById(
    id
) {

    const confirmed =
        confirm(
            "¿Eliminar automatización?"
        );

    if (!confirmed)
        return;

    deleteAutomation(
        id
    );

    loadAutomationTable();

}

// ======================================
// CREATE AUTOMATION
// ======================================

function createAutomation() {

    const name =
        prompt(
            "Nombre:"
        );

    if (
        !name ||
        name.trim() === ""
    )
        return;

    const category =
        prompt(
            "Categoría:"
        ) || "General";

    const startTime =
        prompt(
            "Hora inicio (HH:MM)"
        ) || "08:00";

    const endTime =
        prompt(
            "Hora fin (HH:MM)"
        ) || "09:00";

    const automation = {

        id: generateId(),

        name,

        category,

        recurrenceType:
            "daily",

        days: [],

        startTime,

        endTime,

        active: true

    };

    addAutomation(
        automation
    );

    loadAutomationTable();

}

// ======================================
// BUTTON EVENT
// ======================================

function initializeAutomationButton() {

    const button =
        document.getElementById(
            "addAutomationBtn"
        );

    if (!button)
        return;

    button.addEventListener(
        "click",
        () => {

            createAutomation();

        }
    );

}

// ======================================
// INIT
// ======================================

function initializeRoutines() {

    loadAutomationTable();

    initializeAutomationButton();

}

// ======================================
// RELOAD
// ======================================

function refreshAutomations() {

    loadAutomationTable();

}

// ======================================
// SEARCH
// ======================================

function searchAutomation(
    searchText
) {

    const automations =
        getAutomations();

    return automations.filter(
        automation => {

            return automation.name
                .toLowerCase()
                .includes(
                    searchText.toLowerCase()
                );

        }
    );

}

// ======================================
// FILTER BY CATEGORY
// ======================================

function filterByCategory(
    category
) {

    const automations =
        getAutomations();

    return automations.filter(
        automation => {

            return (
                automation.category ===
                category
            );

        }
    );

}

// ======================================
// GET BY ID
// ======================================

function getAutomationById(
    id
) {

    const automations =
        getAutomations();

    return automations.find(
        automation => {

            return (
                automation.id === id
            );

        }
    );

}