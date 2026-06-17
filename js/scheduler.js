// ======================================
// LIFEOS SCHEDULER ENGINE
// ======================================

// ======================================
// PUBLIC FUNCTION
// ======================================

function getActivitiesForDate(dateString) {

    const automations = getAutomations();

    const activities = [];

    automations.forEach(automation => {

        if (!automation.active) return;

        const applies = automationAppliesToDate(
            automation,
            dateString
        );

        if (applies) {

            activities.push({
                ...automation
            });

        }

    });

    activities.sort((a, b) => {

        return a.startTime.localeCompare(
            b.startTime
        );

    });

    return activities;

}

// ======================================
// MAIN EVALUATOR
// ======================================

function automationAppliesToDate(
    automation,
    dateString
) {

    switch (automation.recurrenceType) {

        case "daily":
            return true;

        case "weekly":
            return matchesWeekDay(
                automation,
                dateString
            );

        case "biweekly":
            return matchesBiweekly(
                automation,
                dateString
            );

        case "weekA":
            return matchesWeekA(
                automation,
                dateString
            );

        case "weekB":
            return matchesWeekB(
                automation,
                dateString
            );

        default:
            return false;

    }

}

// ======================================
// DAILY
// ======================================

function matchesDaily() {

    return true;

}

// ======================================
// WEEKLY
// ======================================

function matchesWeekDay(
    automation,
    dateString
) {

    const dayName = getDayName(
        dateString
    );

    return automation.days.includes(
        dayName
    );

}

// ======================================
// BIWEEKLY
// ======================================

function matchesBiweekly(
    automation,
    dateString
) {

    const dayMatches =
        matchesWeekDay(
            automation,
            dateString
        );

    if (!dayMatches) return false;

    const selectedDate =
        new Date(dateString);

    const referenceDate =
        new Date("2026-01-05");

    const differenceMs =
        selectedDate - referenceDate;

    const differenceDays =
        Math.floor(
            differenceMs /
            (1000 * 60 * 60 * 24)
        );

    const weeksPassed =
        Math.floor(
            differenceDays / 7
        );

    return weeksPassed % 2 === 0;

}

// ======================================
// WEEK A
// ======================================

function matchesWeekA(
    automation,
    dateString
) {

    const weekType =
        getWeekType(
            dateString
        );

    if (weekType !== "A")
        return false;

    return matchesWeekDay(
        automation,
        dateString
    );

}

// ======================================
// WEEK B
// ======================================

function matchesWeekB(
    automation,
    dateString
) {

    const weekType =
        getWeekType(
            dateString
        );

    if (weekType !== "B")
        return false;

    return matchesWeekDay(
        automation,
        dateString
    );

}

// ======================================
// WEEK TYPE
// ======================================

function getWeekType(
    dateString
) {

    const selectedDate =
        new Date(dateString);

    const referenceDate =
        new Date("2026-01-05");

    const differenceMs =
        selectedDate - referenceDate;

    const differenceDays =
        Math.floor(
            differenceMs /
            (1000 * 60 * 60 * 24)
        );

    const weekNumber =
        Math.floor(
            differenceDays / 7
        );

    return weekNumber % 2 === 0
        ? "A"
        : "B";

}

// ======================================
// DAY NAME
// ======================================

function getDayName(
    dateString
) {

    const date =
        new Date(dateString);

    const dayIndex =
        date.getDay();

    const dayMap = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"
    ];

    return dayMap[dayIndex];

}

// ======================================
// TOTAL OCCUPIED MINUTES
// ======================================

function calculateOccupiedMinutes(
    activities
) {

    let totalMinutes = 0;

    activities.forEach(activity => {

        totalMinutes +=
            getDurationMinutes(
                activity.startTime,
                activity.endTime
            );

    });

    return totalMinutes;

}

// ======================================
// DURATION
// ======================================

function getDurationMinutes(
    startTime,
    endTime
) {

    const start =
        convertTimeToMinutes(
            startTime
        );

    const end =
        convertTimeToMinutes(
            endTime
        );

    return end - start;

}

// ======================================
// TIME TO MINUTES
// ======================================

function convertTimeToMinutes(
    timeString
) {

    const [hours, minutes] =
        timeString.split(":");

    return (
        parseInt(hours) * 60 +
        parseInt(minutes)
    );

}

// ======================================
// MINUTES TO TEXT
// ======================================

function formatMinutes(
    totalMinutes
) {

    const hours =
        Math.floor(
            totalMinutes / 60
        );

    const minutes =
        totalMinutes % 60;

    return `${hours}h ${minutes}m`;

}

// ======================================
// FREE TIME
// ======================================

function calculateFreeMinutes(
    occupiedMinutes
) {

    const dayStart =
        convertTimeToMinutes(
            "05:00"
        );

    const dayEnd =
        convertTimeToMinutes(
            "22:00"
        );

    const totalDayMinutes =
        dayEnd - dayStart;

    return totalDayMinutes -
        occupiedMinutes;

}

// ======================================
// BUILD TIMELINE
// ======================================

function generateTimelineData(
    activities
) {

    const timeline = [];

    activities.forEach(activity => {

        timeline.push({

            type: "activity",

            title: activity.name,

            startTime:
                activity.startTime,

            endTime:
                activity.endTime

        });

    });

    return timeline;

}

// ======================================
// DEBUG
// ======================================

function testScheduler() {

    const today =
        new Date()
        .toISOString()
        .split("T")[0];

    const activities =
        getActivitiesForDate(
            today
        );

    console.log(
        "Fecha:",
        today
    );

    console.log(
        "Actividades:",
        activities
    );

}