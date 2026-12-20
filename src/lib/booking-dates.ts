const DAY = 24 * 60 * 60 * 1000;
const BANGLADESH_OFFSET = 6 * 60 * 60 * 1000; // Bangladesh time is UTC+6

// Tomorrow's date in Bangladesh as "YYYY-MM-DD": the earliest day an event can be booked for.
// The API uses the same rule. The server page works it out once and gives it to the form,
// so the server and the browser can never disagree about what "tomorrow" is.
export const tomorrowInBangladesh = () => new Date(Date.now() + BANGLADESH_OFFSET + DAY).toISOString().slice(0, 10);
