// ======================================
// LIFEOS TIMELINE
// ======================================

// ======================================
// INIT
// ======================================

function initializeTimeline() {

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    updateDashboard(
        dateInput.value
    );

    dateInput.addEventListener(
        "change",
        event => {

            updateDashboard(
                event.target.value
            );

        }
    );

}

// ======================================
// DASHBOARD UPDATE
// ======================================

function updateDashboard(
    dateString
) {

    if (!dateString)
        return;

    const activities =
        getActivitiesForDate(
            dateString
        );

    renderActivities(
        activities
    );

    renderTimeline(
        activities
    );

    updateStats(
        activities
    );

}

// ======================================
// ACTIVITIES
// ======================================

function renderActivities(
    activities
) {

    const container =
        document.getElementById(
            "activitiesList"
        );

    if (!container)
        return;

    container.innerHTML = "";

    if (
        activities.length === 0
    ) {

        container.innerHTML = `
            <p class="empty-message">
                No hay actividades para esta fecha.
            </p>
        `;

        return;

    }

    activities.forEach(
        activity => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "timeline-item";

            item.innerHTML = `
                <strong>
                    ${activity.name}
                </strong>
                <br>
                ${activity.startTime}
                -
                ${activity.endTime}
            `;

            container.appendChild(
                item
            );

        }
    );

}

// ======================================
// TIMELINE
// ======================================

function renderTimeline(
    activities
) {

    const container =
        document.getElementById(
            "timelineContainer"
        );

    if (!container)
        return;

    container.innerHTML = "";

    if (
        activities.length === 0
    ) {

        container.innerHTML = `
            <p class="empty-message">
                No hay eventos para mostrar.
            </p>
        `;

        return;

    }

    activities.forEach(
        activity => {

            const row =
                document.createElement(
                    "div"
                );

            row.className =
                "timeline-item";

            row.innerHTML = `
                <strong>
                    ${activity.startTime}
                </strong>

                &nbsp;•&nbsp;

                ${activity.name}

                <br>

                <small>
                    Finaliza:
                    ${activity.endTime}
                </small>
            `;

            container.appendChild(
                row
            );

        }
    );

}

// ======================================
// STATS
// ======================================

function updateStats(
    activities
) {

    const occupiedElement =
        document.getElementById(
            "occupiedTime"
        );

    const freeElement =
        document.getElementById(
            "freeTime"
        );

    if (
        !occupiedElement ||
        !freeElement
    )
        return;

    const occupiedMinutes =
        calculateOccupiedMinutes(
            activities
        );

    const freeMinutes =
        calculateFreeMinutes(
            occupiedMinutes
        );

    occupiedElement.textContent =
        formatMinutes(
            occupiedMinutes
        );

    freeElement.textContent =
        formatMinutes(
            freeMinutes
        );

}

// ======================================
// REFRESH
// ======================================

function refreshDashboard() {

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    updateDashboard(
        dateInput.value
    );

}

// ======================================
// TODAY
// ======================================

function goToToday() {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    dateInput.value =
        today;

    updateDashboard(
        today
    );

}

// ======================================
// NEXT DAY
// ======================================

function nextDay() {

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    const current =
        new Date(
            dateInput.value
        );

    current.setDate(
        current.getDate() + 1
    );

    const newDate =
        current
            .toISOString()
            .split("T")[0];

    dateInput.value =
        newDate;

    updateDashboard(
        newDate
    );

}

// ======================================
// PREVIOUS DAY
// ======================================

function previousDay() {

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    const current =
        new Date(
            dateInput.value
        );

    current.setDate(
        current.getDate() - 1
    );

    const newDate =
        current
            .toISOString()
            .split("T")[0];

    dateInput.value =
        newDate;

    updateDashboard(
        newDate
    );

}

// ======================================
// DEBUG
// ======================================

function debugTimeline() {

    const dateInput =
        document.getElementById(
            "selectedDate"
        );

    if (!dateInput)
        return;

    const activities =
        getActivitiesForDate(
            dateInput.value
        );

    console.log(
        "Fecha:",
        dateInput.value
    );

    console.log(
        "Actividades:",
        activities
    );

}

// ======================================
// AUTO START
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeTimeline();

    }
);