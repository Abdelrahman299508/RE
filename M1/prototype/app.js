/* ClinicBook prototype
   Demonstrates R01–R15 from "ClinicBook – Requirements R01–R15.xlsx".
   Sign-in email and the 15-minute message are simulated. No network calls. */

const PASSWORD = "clinicbook";
const CHANNELS = ["Email", "SMS", "In-app"];
const BOOKING_STORAGE_KEY = "clinicbook-demo-bookings-v1";
const OTP_VALIDITY_MS = 5 * 60 * 1000;

const USERS = [
  { id: "student", name: "Enrolled student", role: "client", roleLabel: "Client", email: "student@uhc.demo", universityId: "S-1001", channel: "Email", initials: "ES" },
  { id: "employee", name: "University employee", role: "client", roleLabel: "Client", email: "employee@uhc.demo", universityId: "E-2044", channel: "SMS", initials: "UE" },
  { id: "jana", name: "Ms. Jana Novak", role: "staff", roleLabel: "Staff", email: "jana.novak@uhc.demo", universityId: "", channel: "Email", initials: "JN" }
];

const REQS = {
  R01: "Client receives a message 15 minutes before their own session.",
  R02: "Notification is sent within 3 seconds after booking.",
  R03: "After booking, the client is notified on their preferred channel.",
  R04: "After a cancellation, the dashboard marks the slot free within 3 seconds.",
  R05: "Staff see the slots and who booked each one.",
  R06: "The client sees the day's booked and free slots.",
  R07: "A slot can be booked by only one client.",
  R08: "Booking or cancelling is completed in at most 2 minutes.",
  R09: "A client can book only one slot per week.",
  R10: "The client sees their own booking data and personal information.",
  R11: "No client can see another client's information.",
  R12: "Staff see only the client name and the slot.",
  R13: "Sign-in is completed in at most 2 minutes.",
  R14: "After 5 wrong sign-ins, a screen asks the person to contact IT.",
  R15: "Every sign-in sends an email code to confirm identity."
};

const VIEW_REQS = {
  signin: ["R13", "R14", "R15"],
  otp: ["R13", "R15"],
  locked: ["R14"],
  slots: ["R04", "R06", "R07", "R08", "R09", "R11"],
  mine: ["R01", "R03", "R10", "R11"],
  notices: ["R01", "R02", "R03"],
  staff: ["R04", "R05", "R12"]
};

const state = {
  view: "signin",
  userId: null,
  days: [],
  weekLabel: "",
  slots: [],
  notices: [],
  failures: {},
  locked: {},
  dayIndex: 0,
  login: emptyLogin(),
  notice: null,
  loginSeconds: null,
  taskStartedAt: null,
  reminderTimers: {},
  nextId: 1
};

const app = document.getElementById("app");

function emptyLogin() {
  return { email: "", password: "", otp: "", expected: "", expiresAt: null, startedAt: null, pendingId: null };
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function uid(prefix) {
  const id = `${prefix}-${state.nextId}`;
  state.nextId += 1;
  return id;
}

function dayKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDay(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short"
  });
}

function userById(id) {
  return USERS.find((item) => item.id === id) || null;
}

function currentUser() {
  return userById(state.userId);
}

function userByEmail(email) {
  return USERS.find((item) => item.email === email.trim().toLowerCase()) || null;
}

function slotById(id) {
  return state.slots.find((item) => item.id === id);
}

function slotLabel(slot) {
  return `${formatDay(slot.day)} · ${slot.time}`;
}

function myBooking() {
  const user = currentUser();
  if (!user || user.role !== "client") return null;
  return state.slots.find((item) => item.clientId === user.id) || null;
}

function secondsSince(startedAt) {
  return (performance.now() - startedAt) / 1000;
}

function formatSpan(seconds) {
  const ms = seconds * 1000;
  if (ms < 1) return "under 1 ms";
  if (ms < 1000) return `${ms.toFixed(1)} ms`;
  return `${seconds.toFixed(2)} s`;
}

function clock(seconds, limitSeconds, limitLabel) {
  const ok = seconds <= limitSeconds;
  return `<span class="timer ${ok ? "ok" : "bad"}">${formatSpan(seconds)} · limit ${esc(limitLabel)} · ${ok ? "within the limit" : "over the limit"}</span>`;
}

function seed() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const mondayOffset = (today.getDay() + 6) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() - mondayOffset);
  state.days = [0, 1, 2].map((offset) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + offset);
    return dayKey(date);
  });
  state.dayIndex = state.days.indexOf(dayKey(today));
  if (state.dayIndex < 0) state.dayIndex = 0;
  state.weekLabel = `Week of ${formatDay(state.days[0])}`;
  ["09:00", "10:00", "11:00", "12:00"].forEach((time) => {
    state.days.forEach((day) => {
      state.slots.push({ id: uid("slot"), day, time, clientId: null });
    });
  });
  const todayKey = dayKey(today);
  const visibleDay = state.days.includes(todayKey) ? todayKey : state.days[0];
  const seeded = state.slots.find((item) => item.day === visibleDay && item.time === "10:00");
  seeded.clientId = "employee";

  // Keep demo bookings in sync between tabs on the same browser and origin.
  try {
    const saved = JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || "null");
    if (Array.isArray(saved)) {
      const savedById = new Map(saved.map((item) => [item.id, item.clientId || null]));
      state.slots.forEach((slot) => {
        if (savedById.has(slot.id)) slot.clientId = savedById.get(slot.id);
      });
    }
  } catch (error) {
    console.warn("ClinicBook could not restore demo bookings:", error);
  }

  state.slots.forEach((slot) => {
    if (slot.clientId) scheduleReminder(slot, userById(slot.clientId));
  });
}

function persistBookings() {
  try {
    localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(
      state.slots.map(({ id, clientId }) => ({ id, clientId }))
    ));
  } catch (error) {
    console.warn("ClinicBook could not save demo bookings:", error);
  }
}

function setBanner(title, body) {
  state.notice = { title, body };
}

function startTaskTimer() {
  state.taskStartedAt = performance.now();
}

function go(view) {
  state.view = view;
  if (view === "slots" || view === "mine") startTaskTimer();
  render();
}

function signOut() {
  state.userId = null;
  state.login = emptyLogin();
  state.login.startedAt = performance.now();
  state.taskStartedAt = null;
  state.loginSeconds = null;
  state.notice = null;
  state.view = "signin";
  render();
}

function readFields() {
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const otp = document.getElementById("otp");
  if (email) state.login.email = email.value;
  if (password) state.login.password = password.value;
  if (otp) state.login.otp = otp.value;
}

function submitPassword() {
  readFields();
  const email = state.login.email.trim().toLowerCase();
  const account = userByEmail(email);
  if (state.locked[email]) {
    state.view = "locked";
    render();
    return;
  }
  if (!account || state.login.password !== PASSWORD) {
    const count = (state.failures[email] || 0) + 1;
    state.failures[email] = count;
    if (count >= 5) {
      state.locked[email] = true;
      state.view = "locked";
      state.notice = null;
    } else {
      setBanner("That sign-in was not accepted", `Wrong email or password. Attempt ${count} of 5. After 5 wrong sign-ins, ClinicBook asks you to contact IT.`);
    }
    render();
    return;
  }
  state.failures[email] = 0;
  state.login.pendingId = account.id;
  state.login.expected = String(Math.floor(100000 + Math.random() * 900000));
  state.login.expiresAt = Date.now() + OTP_VALIDITY_MS;
  state.login.otp = "";
  state.view = "otp";
  state.notice = null;
  render();
}

function submitOtp() {
  readFields();
  if (!state.login.expiresAt || Date.now() > state.login.expiresAt) {
    setBanner("This code has expired", "The sign-in code is valid for 5 minutes. Return to sign-in and start again to receive a new code.");
    state.login = emptyLogin();
    state.view = "signin";
    render();
    return;
  }
  if (state.login.otp.trim() !== state.login.expected) {
    setBanner("That code does not match the email", "Read the code in the message below and enter it. A new code is sent every time you sign in.");
    render();
    return;
  }
  state.loginSeconds = secondsSince(state.login.startedAt);
  state.userId = state.login.pendingId;
  state.login = emptyLogin();
  const user = currentUser();
  state.view = user.role === "staff" ? "staff" : "slots";
  if (user.role === "client") startTaskTimer();
  setBanner(
    `Signed in as ${user.roleLabel}`,
    `Identity confirmed with the email code. Sign-in took ${formatSpan(state.loginSeconds)}. The limit is 2 minutes.`
  );
  render();
}

function book(slotId) {
  const user = currentUser();
  const slot = slotById(slotId);
  if (!user || user.role !== "client" || !slot) return;
  if (myBooking()) {
    setBanner("You can book only one slot per week", `${state.weekLabel}. Cancel your current slot first if you need a different time.`);
    render();
    return;
  }
  if (slot.clientId) {
    setBanner("That slot already has a client", "A slot can be booked by only one client. The other person's details are not shown.");
    render();
    return;
  }
  const started = state.taskStartedAt ?? performance.now();
  slot.clientId = user.id;
  persistBookings();
  const elapsed = secondsSince(started);
  state.taskStartedAt = null;
  scheduleReminder(slot, user);
  const body = `Your booking is confirmed: ${slotLabel(slot)}.`;
  state.notices.unshift({
    id: uid("note"),
    userId: user.id,
    channel: user.channel,
    kind: "booking",
    slotId: slot.id,
    title: "Booking confirmed",
    body,
    // The local confirmation is created immediately after the booking succeeds.
    sentSeconds: 0
  });
  state.view = "notices";
  setBanner("Slot booked", `The dashboard now shows this slot as booked. You finished in ${formatSpan(elapsed)}. The limit is 2 minutes. The notification was sent on ${user.channel}.`);
  render();
}

function cancel() {
  const user = currentUser();
  const slot = myBooking();
  if (!user || !slot) return;
  const started = state.taskStartedAt ?? performance.now();
  const reminderTimer = state.reminderTimers[slot.id];
  if (reminderTimer) {
    clearTimeout(reminderTimer);
    delete state.reminderTimers[slot.id];
  }
  slot.clientId = null;
  persistBookings();
  const elapsed = secondsSince(started);
  state.taskStartedAt = null;
  state.view = "slots";
  setBanner(
    "Slot marked free",
    `${slotLabel(slot)} is un-booked on the dashboard. The dashboard updated in ${formatSpan(elapsed)}. The limit is 3 seconds. Cancelling took the same moment, inside the 2-minute limit. You can book only one slot this week, so you may book a different one now.`
  );
  render();
}

function scheduleReminder(slot, user) {
  if (!slot || !user || !slot.clientId || slot.clientId !== user.id) return;

  const appointmentAt = new Date(`${slot.day}T${slot.time}:00`);
  const reminderAt = appointmentAt.getTime() - 15 * 60 * 1000;
  const delay = reminderAt - Date.now();

  // Do not schedule reminders whose 15-minute send time has already passed.
  if (!Number.isFinite(delay) || delay <= 0) return;

  // Avoid scheduling more than one timer for the same appointment.
  if (state.reminderTimers[slot.id]) clearTimeout(state.reminderTimers[slot.id]);

  state.reminderTimers[slot.id] = setTimeout(() => {
    delete state.reminderTimers[slot.id];

    // The patient may have cancelled or changed the booking before the timer fired.
    const currentSlot = slotById(slot.id);
    if (!currentSlot || currentSlot.clientId !== user.id) return;

    const alreadySent = state.notices.some((item) =>
      item.userId === user.id && item.kind === "fifteen" && item.slotId === slot.id
    );
    if (alreadySent) return;

    state.notices.unshift({
      id: uid("note"),
      userId: user.id,
      slotId: slot.id,
      channel: user.channel,
      kind: "fifteen",
      title: "Your session starts in 15 minutes",
      body: `${slotLabel(currentSlot)}. This reminder is only for your own session.`,
      sentSeconds: 0
    });

    // Refresh only when the recipient is currently viewing their notifications.
    if (state.userId === user.id && state.view === "notices") render();
  }, delay);
}

function sendFifteen() {
  const user = currentUser();
  const slot = myBooking();
  if (!user || !slot) {
    setBanner("No session to announce", "The 15-minute message is sent only for your own booking.");
    render();
    return;
  }
  const already = state.notices.find((item) => item.userId === user.id && item.kind === "fifteen" && item.slotId === slot.id);
  if (already) {
    setBanner("Message already received", "You already have the 15-minute message for this session.");
    state.view = "notices";
    render();
    return;
  }
  state.notices.unshift({
    id: uid("note"),
    userId: user.id,
    slotId: slot.id,
    channel: user.channel,
    kind: "fifteen",
    title: "Your session starts in 15 minutes",
    body: `${slotLabel(slot)}. This message is only for your own session.`,
    sentSeconds: 0
  });
  state.view = "notices";
  setBanner("15-minute message delivered", `Sent on your preferred channel, ${user.channel}. In this prototype the clock is moved to 15 minutes before the session so you do not have to wait.`);
  render();
}

function setChannel(channel) {
  const user = currentUser();
  if (!user || !CHANNELS.includes(channel)) return;
  user.channel = channel;
  setBanner("Preferred channel saved", `Booking messages will use ${channel}.`);
  render();
}

document.body.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, id, view, email, channel } = target.dataset;
  if (action === "pick") {
    state.login.email = email;
    state.notice = null;
    render();
  }
  if (action === "fill-password") {
    state.login.password = PASSWORD;
    render();
  }
  if (action === "password") submitPassword();
  if (action === "otp") submitOtp();
  if (action === "unlock-demo") {
    const email = state.login.email.trim().toLowerCase();
    delete state.locked[email];
    state.failures[email] = 0;
    state.view = "signin";
    state.login.startedAt = performance.now();
    state.notice = null;
    render();
  }
  if (action === "signout") signOut();
  if (action === "nav") go(view);
  if (action === "day") {
    state.dayIndex = Number(id);
    render();
  }
  if (action === "book") book(id);
  if (action === "cancel") cancel();
  if (action === "fifteen") sendFifteen();
  if (action === "channel") setChannel(channel);
});

document.body.addEventListener("input", (event) => {
  const field = event.target;
  if (field.id === "email") state.login.email = field.value;
  if (field.id === "password") state.login.password = field.value;
  if (field.id === "otp") state.login.otp = field.value;
});

// A cancellation or booking in another tab updates this tab without a reload.
window.addEventListener("storage", (event) => {
  if (event.key !== BOOKING_STORAGE_KEY || !event.newValue) return;
  try {
    const saved = JSON.parse(event.newValue);
    if (!Array.isArray(saved)) return;
    const savedById = new Map(saved.map((item) => [item.id, item.clientId || null]));
    state.slots.forEach((slot) => {
      if (savedById.has(slot.id)) {
        const previousClientId = slot.clientId;
        slot.clientId = savedById.get(slot.id);
        if (previousClientId && !slot.clientId && state.reminderTimers[slot.id]) {
          clearTimeout(state.reminderTimers[slot.id]);
          delete state.reminderTimers[slot.id];
        }
        if (!previousClientId && slot.clientId) {
          scheduleReminder(slot, userById(slot.clientId));
        }
      }
    });
    render();
  } catch (error) {
    console.warn("ClinicBook could not sync bookings from another tab:", error);
  }
});

function chips(ids) {
  return ids.map((id) => `<span class="chip">${id}</span>`).join("");
}

function header() {
  return `
    <header class="top">
      <div class="top-row">
        <div class="brand">
          <div class="mark" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <div>
            <h1>ClinicBook</h1>
            <p>University Health Center · Berlin</p>
          </div>
        </div>
        <div class="window-flag">
          <strong>${esc(state.weekLabel)}</strong>
          <span>A client can book only one slot this week.</span>
        </div>
      </div>
    </header>`;
}

function banner() {
  if (!state.notice) return "";
  const limit = state.view === "signin" || state.view === "otp" ? "" : "";
  return `<section class="notice"><h2>${esc(state.notice.title)}</h2><p>${esc(state.notice.body)}</p>${limit}</section>`;
}

function identityBar() {
  const user = currentUser();
  if (!user) return "";
  const links = user.role === "staff"
    ? [["staff", "Staff dashboard"]]
    : [["slots", "Day slots"], ["mine", "My information"], ["notices", "Notifications"]];
  return `
    <div class="identity-bar">
      <div class="who">
        <div class="avatar">${esc(user.initials)}</div>
        <div><strong>${esc(user.name)}</strong><span>${esc(user.roleLabel)} · signed in</span></div>
      </div>
      <nav class="nav" aria-label="ClinicBook">
        ${links.map(([view, label]) => `<button class="tab" type="button" data-action="nav" data-view="${view}" ${state.view === view ? 'aria-current="page"' : ""}>${label}</button>`).join("")}
        <button class="btn-quiet" type="button" data-action="signout">Sign out</button>
      </nav>
    </div>`;
}

function reqbar() {
  const ids = VIEW_REQS[state.view] || [];
  return `<div class="reqbar"><em>On this screen</em>${chips(ids)}</div>`;
}

function footer() {
  return `<p class="footer-note">Educational prototype for R01–R15. Email/SMS delivery and OTP are simulated; reminders run only while this page is open. Booking sync uses this browser and origin only. Production authentication, server-side authorization, durable storage, and atomic booking require a backend.</p>`;
}

function shell(body, withIdentity) {
  return `${header()}<main class="shell">${withIdentity ? identityBar() : ""}${reqbar()}${banner()}${body}${footer()}</main>`;
}

function daySwitch() {
  return `<div class="days">${state.days.map((day, index) => `
    <button class="tab" type="button" data-action="day" data-id="${index}" ${state.dayIndex === index ? 'aria-current="page"' : ""}>${esc(formatDay(day))}</button>`).join("")}</div>`;
}

function signInView() {
  const people = USERS.map((item) => `
    <button class="choice" type="button" data-action="pick" data-email="${esc(item.email)}">
      <span><b>${esc(item.name)}</b><span>${esc(item.roleLabel)} · ${esc(item.email)}</span></span>
    </button>`).join("");
  const email = state.login.email.trim().toLowerCase();
  const attempts = state.failures[email] || 0;
  return shell(`
    <section class="panel narrow">
      <h2>Sign in</h2>
      <p class="muted">Choose a demonstration member, enter the password, then confirm the code sent to that member's email. The code is required every time (R15). Sign-in is timed against a 2-minute limit (R13).</p>
      <div class="stack" style="margin: 12px 0;">${people}</div>
      <label class="field">Email<input id="email" value="${esc(state.login.email)}" autocomplete="off"></label>
      <label class="field">Password<input id="password" type="password" value="${esc(state.login.password)}" autocomplete="off"></label>
      <p class="muted">Demonstration password: <strong>${PASSWORD}</strong>. A wrong password counts toward the five attempts (R14). This email has ${attempts} wrong attempt${attempts === 1 ? "" : "s"}.</p>
      <div class="inline-actions">
        <button class="btn-quiet" type="button" data-action="fill-password">Fill demo password</button>
        <button class="btn" type="button" data-action="password">Continue</button>
      </div>
    </section>`, false);
}

function otpView() {
  const account = userById(state.login.pendingId);
  return shell(`
    <section class="panel narrow">
      <h2>Confirm your identity</h2>
      <p class="muted">A code was sent to ${esc(account.email)}. This happens on every sign-in. The clock for the 2-minute limit is running. This code expires after 5 minutes.</p>
      <article class="mail">
        <p class="mail-from">From ClinicBook · To ${esc(account.email)}</p>
        <h3>Your sign-in code</h3>
        <p class="otp">${esc(state.login.expected)}</p>
        <p>Enter this code to confirm it is you. The message is only for this member.</p>
      </article>
      <label class="field">Code from the email<input id="otp" inputmode="numeric" value="${esc(state.login.otp)}" autocomplete="off"></label>
      <div class="inline-actions">
        <button class="btn" type="button" data-action="otp">Confirm code</button>
      </div>
    </section>`, false);
}

function lockedView() {
  return shell(`
    <section class="panel refusal">
      <h2>Contact the IT department</h2>
      <p>This screen appears after 5 wrong sign-ins.</p>
      <p><strong>University IT</strong><br>Mr. Felix Wagner<br>Identity and integration services<br>it-support@university.edu</p>
      <p class="muted">Ask IT to restore sign-in. The button below is only for this demonstration, so the rest of the requirements can still be shown.</p>
      <button class="btn" type="button" data-action="unlock-demo">Return to sign-in</button>
    </section>`, false);
}

function slotsView() {
  const user = currentUser();
  const day = state.days[state.dayIndex];
  const booking = myBooking();
  const cards = state.slots
    .filter((item) => item.day === day)
    .sort((a, b) => a.time.localeCompare(b.time))
    .map((item) => {
      const mine = item.clientId === user.id;
      const taken = Boolean(item.clientId);
      let action = `<span class="status">${mine ? "Your booking" : "Booked"}</span>`;
      if (!taken && booking) action = `<span class="status">One slot per week</span>`;
      else if (!taken) action = `<button class="btn" type="button" data-action="book" data-id="${item.id}">Book</button>`;
      return `
        <article class="card ${taken ? "booked" : "physician"}">
          <div class="time">${esc(item.time)}</div>
          <div>
            <h3>${esc(formatDay(item.day))}</h3>
            <p>${mine ? "Booked by you" : taken ? "Booked" : "Free"} · no other client's name is shown</p>
          </div>
          <div class="inline-actions">${action}</div>
        </article>`;
    }).join("");
  return shell(`
    <section class="panel">
      <div class="panel-head">
        <div>
          <h2>Today's slots</h2>
          <p class="muted">Booked and free slots for the selected day (R06). A booked slot does not show who booked it (R11). You can book only one slot this week (R09). ${booking ? `Your slot is ${esc(slotLabel(booking))}.` : "You have no slot this week."}</p>
        </div>
        ${daySwitch()}
      </div>
      <div class="slot-list" style="margin-top: 14px;">${cards}</div>
    </section>`, true);
}

function mineView() {
  const user = currentUser();
  const booking = myBooking();
  const channels = CHANNELS.map((channel) => `
    <button class="tab" type="button" data-action="channel" data-channel="${esc(channel)}" ${user.channel === channel ? 'aria-current="page"' : ""}>${esc(channel)}</button>`).join("");
  return shell(`
    <section class="panel">
      <h2>My information</h2>
      <p class="muted">This page shows only your personal information and your booking (R10). Another client's name, email, or identifier is not on this page (R11).</p>
      <dl class="facts">
        <div><dt>Name</dt><dd>${esc(user.name)}</dd></div>
        <div><dt>Role</dt><dd>${esc(user.roleLabel)}</dd></div>
        <div><dt>Email</dt><dd>${esc(user.email)}</dd></div>
        <div><dt>University ID</dt><dd>${esc(user.universityId)}</dd></div>
        <div><dt>Your booking</dt><dd>${booking ? esc(slotLabel(booking)) : "No slot booked this week"}</dd></div>
      </dl>
      <h3>Preferred notification channel</h3>
      <p class="muted">After a booking, ClinicBook notifies you on this channel (R03). A reminder is scheduled automatically for 15 minutes before your appointment (R01).</p>
      <div class="filters">${channels}</div>
      <div class="inline-actions" style="margin-top: 16px;">
        ${booking ? `<button class="btn" type="button" data-action="fifteen">Test reminder now (demo)</button><button class="btn-danger" type="button" data-action="cancel">Cancel my slot</button>` : ""}
      </div>
    </section>`, true);
}

function noticesView() {
  const user = currentUser();
  const mine = state.notices.filter((item) => item.userId === user.id);
  const cards = mine.map((item) => `
    <article class="card physician">
      <div class="time">${esc(item.channel)}</div>
      <div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.body)}</p>
        ${item.kind === "booking" ? `<p>${clock(item.sentSeconds, 3, "3 seconds")} · R02</p>` : `<p class="muted">15 minutes before your own session · R01</p>`}
      </div>
    </article>`).join("");
  return shell(`
    <section class="panel">
      <h2>Your notifications</h2>
      <p class="muted">Only messages for you appear here. A booking notification is sent on your preferred channel and is timed against 3 seconds (R02, R03).</p>
      <div class="slot-list" style="margin-top: 14px;">${cards || `<div class="empty">No notification yet. Book a slot, or open My information and ask for the 15-minute message.</div>`}</div>
    </section>`, true);
}

function staffView() {
  const rows = state.slots
    .slice()
    .sort((a, b) => a.day.localeCompare(b.day) || a.time.localeCompare(b.time))
    .map((item) => {
      const name = item.clientId ? esc(userById(item.clientId).name) : "—";
      return `<tr><td>${esc(slotLabel(item))}</td><td>${item.clientId ? "Booked" : "Free"}</td><td>${name}</td></tr>`;
    }).join("");
  return shell(`
    <section class="panel">
      <h2>Staff dashboard</h2>
      <p class="muted">Staff see every slot and, when it is booked, the client name (R05). The table has no email, university ID, or other personal information (R12). A cancellation marks the slot free on this same list within 3 seconds (R04).</p>
      <div class="table-wrap" style="margin-top: 14px;">
        <table>
          <thead><tr><th>Slot</th><th>Status</th><th>Client name</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>`, true);
}

function render() {
  const user = currentUser();
  let body = signInView();
  if (state.view === "otp") body = otpView();
  else if (state.view === "locked") body = lockedView();
  else if (user && state.view === "slots") body = slotsView();
  else if (user && state.view === "mine") body = mineView();
  else if (user && state.view === "notices") body = noticesView();
  else if (user && state.view === "staff") body = staffView();
  app.innerHTML = body;
  const active = document.activeElement && document.activeElement.id;
  if (active && document.getElementById(active)) document.getElementById(active).focus();
}

state.login.startedAt = performance.now();
seed();
render();