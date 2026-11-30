# ClinicBook – University Health Center Appointment Booking System

**Course:** INCS508 – Requirements Engineering  
**Institution:** German International University (GIU)  
**Milestone:** 1  
**Submission branch:** `Itr1`  
**Project version:** 1.0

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
| `M1/SRS.md` | Software Requirements Specification, including system context, interfaces, features, requirements, fit criteria, traceability, analysis models, and TBD items. |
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

- It uses predefined demonstration accounts rather than university authentication.
- OTP messages are displayed in a simulated email panel; no actual email is sent.
- Booking notifications are local records; external email and SMS providers are not integrated.
- The fifteen-minute reminder is manually triggered rather than automatically scheduled.
- Application data is held in browser memory and is not persisted in a database.
- Dashboard changes are not synchronized across separate browsers or users.
- Concurrent booking is not tested or guaranteed.
- The schedule contains three seeded days with four appointment times per day.
- Privacy restrictions are demonstrated in the interface only; backend authorization is not implemented.
- Timing displays measure individual actions rather than complete user journeys.
- The prototype has a reception demonstration account but no separate clinician account or clinician-specific schedule.
- Appointment rescheduling is not implemented.
- MediDesk integration is not implemented.

These limitations are disclosed in the SRS traceability table and prototype documentation. The prototype should be evaluated as a demonstration of selected interface behavior, not as a production-ready healthcare application.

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
