# ClinicBook – University Health Center Appointment Booking System

**Course:** INCS508 – Requirements Engineering  
**Institution:** German International University (GIU)  
**Milestone:** 1  
**Submission branch:** `Itr1`  
**Project version:** 1.1

ClinicBook is a proposed online appointment booking system for the University Health Center (UHC). It is intended to reduce reception workload, make appointment booking easier for students and university employees, reduce missed appointments, and protect patient confidentiality.

This repository contains the Milestone 1 Software Requirements Specification (SRS) and the front-end prototype used to demonstrate the requirements.

## 1. Business Goals

The project addresses four business goals:

- **BG1 – Reduce reception workload:** Reduce the time reception staff spend handling appointment bookings by phone.
- **BG2 – Reduce missed appointments:** Notify patients about their appointments and remind them before their sessions.
- **BG3 – Enable self-service booking:** Allow patients to find and book suitable appointments without calling reception.
- **BG4 – Protect patient confidentiality:** Ensure patient information is only visible to users who are permitted to access it.

## 2. System Features and Requirements

The SRS defines exactly five features and fifteen uniquely identified requirements.

| Feature | Description | Requirements |
|---|---|---|
| F1 | Send notification | R01, R02, R03 |
| F2 | Dashboard of reserved and empty slots | R04, R05, R06 |
| F3 | Book or cancel a slot | R07, R08, R09 |
| F4 | Own booking information | R10, R11, R12 |
| F5 | Log in based on role | R13, R14, R15 |

Requirement types used in the SRS are **FR** (functional requirement), **NFR** (non-functional requirement), and **C** (constraint). Requirement fit criteria and traceability are documented in `M1/SRS.md`.

## 3. Repository Contents

```text
RE/
├── README.md
├── AI-USE.md
└── M1/
    ├── SRS.md
    └── prototype/
        ├── README.md
        ├── index.html
        ├── app.js
        └── styles.css
```

| Path | Purpose |
|---|---|
| `M1/SRS.md` | Software Requirements Specification, including system context, interfaces, features, requirements, fit criteria, traceability (Appendix D), analysis models, and TBD items. |
| `M1/prototype/` | Front-end prototype demonstrating selected scenarios for R01–R15. |
| `M1/prototype/README.md` | Prototype setup instructions, demonstration accounts, requirement-by-requirement demonstration guide, and known limitations. |
| `AI-USE.md` | Project AI usage declaration. |

The repository structure above describes the expected Milestone 1 layout. Ensure that every listed file is present in the submitted branch.

## 4. Running the Prototype

The prototype is a static web application. It does not require package installation or a build step.

1. Open the `M1/prototype/` folder.
2. Open `index.html` in a modern browser.

If the browser does not load the application correctly when opened directly, start a local HTTP server from inside `M1/prototype/`.

**Windows:**

```bash
py -m http.server 8765
```

**Linux / macOS:**

```bash
python3 -m http.server 8765
```

Then visit:

`http://127.0.0.1:8765/`

Stop the server with `Ctrl+C`.

For the demonstration credentials, seeded schedule, and exact steps for demonstrating each requirement, read [`M1/prototype/README.md`](M1/prototype/README.md).

## 5. Prototype Scope and Known Limitations

The prototype is a front-end demonstration. It does not implement all production integrations or guarantees described by the intended system requirements.

In particular:

- The university account service, MediDesk and the email/in-app channels are simulated; nothing is sent to a real service.
- Role checks, privacy limits and no-show permissions run in the front-end code only; backend authorization is not implemented.
- Data is saved in browser `localStorage`; tabs of the same browser refresh within 5 seconds, but browsers and users are not synchronized, so concurrent booking by real users cannot be shown.
- Only a blocked slot and an outage with queued cancellations are simulated for MediDesk; conflicts arising in MediDesk after a booking are not.
- Reminders are scheduled while the page is open; a manual trigger is also available.
- The no-show button skips the "after the start" check and the idle log-out is shortened by a button, for demonstration.
- The schedule contains three seeded days with four slots per day.

These limitations are disclosed in the SRS (Appendix C) and the prototype documentation. The prototype should be evaluated as a demonstration of selected interface behavior, not as a production-ready healthcare application.

## 6. Project Team

The team members and student IDs recorded in the SRS are:

| Team member | Student ID |
|---|---:|
| Abdallah Mahmoud | 16005009 |
| Mahmoud Mohamed Sayed | 16008447 |
| Steven Elias | 7002846 |
| Aly Sadek | 10000486 |
| Abdelrahman Hamdy | 10005705 |

GitHub contribution history should be used to verify each member's repository contributions. The prototype author information currently supplied for the prototype identifies:

| Prototype author | Student ID | GitHub username |
|---|---:|---|
| Abdelrahman Hamdy | 10005705 | `Abdelrahman299508` |
| Abdallah Mahmoud | 16005009 | `AbdallahMahmoud2006` |
| Steven Elias | 7002846 | `stevenraouf`|
| Aly Sadek | 10000486 | `AlyHady16` |
| Mahmoud Mohamed Sayed | 16008447 | `m5645m` |
## 7. Submission Notes

- The submission branch for Milestone 1 is `Itr1`.
- Confirm that the latest `M1/SRS.md`, both README files, prototype source files, and `AI-USE.md` are committed and pushed to that branch.
- Confirm that the submitted SRS and prototype documentation describe the same prototype version.
- Confirm that each team member has made the contribution required by the course instructions.
- Review the repository on GitHub after pushing; do not rely only on the local working copy.

---

**Project:** ClinicBook – University Health Center Appointment Booking System  
**Course:** INCS508 – Requirements Engineering  
**Milestone:** 1
