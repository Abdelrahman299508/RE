# ClinicBook – Prototype

## 1. Project Overview

ClinicBook is a front-end prototype of an online appointment booking system for the University Health Center (UHC).

The prototype demonstrates the five features and fifteen requirements defined in the Milestone 1 Software Requirements Specification (SRS).

| Feature | Description | Requirements |
|---|---|---|
| F1 | Send notification | R01, R02, R03 |
| F2 | Dashboard of reserved and empty slots | R04, R05, R06 |
| F3 | Book or cancel a slot | R07, R08, R09 |
| F4 | Own booking information | R10, R11, R12 |
| F5 | Log in based on role | R13, R14, R15 |

This is a demonstration prototype, not a production system. It uses predefined demonstration accounts and in-memory browser state.

## 2. Project Structure

```text
prototype/
├── index.html
├── app.js
├── styles.css
└── README.md
```

- `index.html`: Main application page.
- `app.js`: Application logic, demonstration accounts, booking operations, notifications, and login behavior.
- `styles.css`: Application layout and styling.
- `README.md`: Setup instructions and demonstration guide.

## 3. Requirements and Setup

### Requirements

- A modern web browser such as Google Chrome, Microsoft Edge, Firefox, or Safari.
- Python 3 is optional and is only needed if the local HTTP server method is used.

No dependencies, package installation, or build process are required.

### Method 1: Open directly

1. Open the prototype folder.
2. Double-click `index.html`.
3. The ClinicBook sign-in page should appear.

### Method 2: Run using a local HTTP server

If the browser does not load the application correctly when opening the file directly:

1. Open a terminal or command prompt inside the prototype folder.
2. Run one of the following commands:

**Windows:**
```bash
py -m http.server 8765
```

**Linux / macOS:**
```bash
python3 -m http.server 8765
```

3. Open the following address in your browser:

`http://127.0.0.1:8765/`

To stop the server, return to the terminal and press `Ctrl + C`.

## 4. Demonstration Accounts

The prototype contains three predefined accounts.

| User | Email | Role |
|---|---|---|
| Enrolled student | student@uhc.demo | Client |
| University employee | employee@uhc.demo | Client |
| Jana Novak | jana.novak@uhc.demo | Staff (reception demonstration) |

**Password for all accounts:**
```text
clinicbook
```

### Login procedure

1. Select a demonstration account or enter its email manually.
2. Enter the common password.
3. Select Continue.
4. A simulated email containing a six-digit OTP will appear.
5. Enter the displayed OTP.
6. Select Confirm code.

A new simulated OTP is generated for every successful password submission.

## 5. Initial Demonstration Data

The prototype automatically generates its demonstration schedule when the application starts.

- Three consecutive days are displayed, starting from Monday of the current calendar week.
- Four appointment times are generated per day: 09:00, 10:00, 11:00, and 12:00.
- One existing booking is assigned to the university employee account at 10:00 on the first displayed day.
- All other slots are initially free.
- The demonstration data is stored in browser memory.

The schedule is limited to three days and does not represent a complete production appointment calendar.

## 6. Requirement Demonstration Guide

### F1 – Send Notification

**R01 – Fifteen-minute reminder**

1. Sign in using a client account.
2. Open My information.
3. Make sure the account has a booking.
4. Select Receive the 15-minute message.
5. Open Notifications to view the generated reminder.

The reminder is manually triggered for demonstration purposes. It is not automatically scheduled.

**R02 – Booking notification within three seconds**

1. Sign in as a client without an existing booking.
2. Open Day slots.
3. Select an available slot and book it.
4. Open Notifications.
5. Observe the booking confirmation and displayed timing.

The notification is recorded locally. No external notification provider is contacted.

**R03 – Preferred notification channel**

1. Open My information.
2. Select Email, SMS, or In-app.
3. Book an available slot.
4. Open Notifications.
5. Observe the selected channel displayed with the booking notification.

### F2 – Dashboard of Reserved and Empty Slots

**R04 – Dashboard update after cancellation**

1. Sign in as a client with an existing booking.
2. Open My information.
3. Select Cancel my slot.
4. Observe the slot becoming free in the local application state.

The prototype does not synchronize changes across separate browsers or users.

**R05 – Staff schedule dashboard**

1. Sign out of the client account.
2. Sign in using `jana.novak@uhc.demo`.
3. Open the Staff dashboard.
4. Observe the appointment slots, their booking status, and the names of patients who booked them.

The prototype demonstrates a reception staff account only. It does not include a separate clinician account or clinician-specific schedule.

**R06 – Patient view of available slots**

1. Sign in using either client account.
2. Open Day slots.
3. Select the displayed days.
4. Observe the booked and free slots.

The patient can see whether a slot is booked but cannot see another patient's name.

### F3 – Book or Cancel a Slot

**R07 – Prevent double booking**

1. Sign in as a client.
2. Open Day slots.
3. Locate an already booked slot.
4. Attempt to book an available slot if necessary, then attempt to book an occupied slot.

The application refuses booking an occupied slot. Concurrent booking between separate users is not tested or guaranteed.

**R08 – Booking and cancellation within two minutes**

1. Sign in as a client.
2. Open Day slots.
3. Book an available slot.
4. Observe the displayed action timing.
5. Open My information and cancel the booking.
6. Observe the cancellation confirmation and timing.

The prototype measures the individual booking and cancellation actions, not the complete user journey from opening the page.

**R09 – One booking per calendar week**

1. Sign in as a client without an existing booking.
2. Book one available slot.
3. Attempt to book another available slot.
4. Observe that the second booking is refused.
5. Open My information and cancel the existing booking.
6. Return to Day slots and attempt another booking.

The prototype demonstrates the one-booking-per-week rule using its three seeded days.

### F4 – Own Booking Information

**R10 – View personal information**

1. Sign in as a client.
2. Open My information.
3. Observe the displayed name, role, email, university ID, and booking information.

**R11 – Patient data privacy**

1. Sign in as a client.
2. Open Day slots.
3. Observe that other patients' names are not displayed.
4. Open My information and inspect the displayed personal information.

Privacy is demonstrated at the interface level only. There is no backend authorization or direct-request security implementation.

**R12 – Limited staff information**

1. Sign in using `jana.novak@uhc.demo`.
2. Open the Staff dashboard.
3. Inspect the booking table.

The dashboard displays the appointment slot, booking status, and patient name. It does not display the patient's email or university ID.

### F5 – Log In Based on Role

**R13 – Login within two minutes**

1. Sign out if already logged in.
2. Select a demonstration account.
3. Enter the correct password.
4. Enter the simulated OTP.
5. Observe the login timing displayed after authentication.

The timer measures the period from successful password submission to OTP confirmation, rather than the complete login journey from initially opening the login screen.

**R14 – Lock after five incorrect attempts**

1. Return to the sign-in page.
2. Enter an account email.
3. Enter an incorrect password.
4. Repeat until five consecutive incorrect attempts have been made.
5. Observe the Contact the IT department screen.

The Return to sign-in button is provided only for demonstration purposes. It simulates an unlock and does not represent an actual IT authorization process.

**R15 – One-time password authentication**

1. Enter valid demonstration credentials.
2. Select Continue.
3. Observe the simulated email panel containing the generated OTP.
4. Enter the displayed code.
5. Select Confirm code to complete authentication.

The OTP is generated and displayed locally. No actual email is sent.

## 7. Important Prototype Limitations

The following limitations apply to the current implementation:

1. **Authentication:** The application uses predefined mock accounts and does not connect to the university authentication service.
2. **OTP delivery:** OTP messages are simulated in the browser; no actual email is sent.
3. **Notifications:** Booking notifications are local records. Email and SMS providers are not integrated.
4. **Reminders:** The fifteen-minute reminder is manually triggered rather than automatically scheduled.
5. **Data persistence:** Application data is stored in browser memory. It is not saved in a database and resets when the application is restarted.
6. **Dashboard synchronization:** Updates are local to the current browser session and are not synchronized across separate users or browsers.
7. **Concurrent booking:** The prototype checks whether a slot is occupied but does not guarantee safe concurrent booking.
8. **Schedule:** Only three days and four appointment times per day are generated.
9. **Privacy:** Patient and staff data restrictions are demonstrated through the user interface only; backend access control is not implemented.
10. **Timing:** The displayed timers measure individual actions rather than complete user journeys.
11. **Staff roles:** Only a reception demonstration account is provided. A separate clinician account and clinician-specific schedule are not implemented.
12. **Rescheduling:** There is no dedicated appointment-rescheduling function.
13. **MediDesk:** No actual MediDesk integration is implemented.

These limitations distinguish the current prototype from the complete ClinicBook system described in the SRS.

## 8. Final Notes

- Use the demonstration accounts and password provided in Section 4.
- Follow the requirement demonstration guide to inspect the implemented scenarios.
- The application is intended for Milestone 1 evaluation and does not represent a production-ready healthcare system.
