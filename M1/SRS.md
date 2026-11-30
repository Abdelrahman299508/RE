# Software Requirements Specification
## for ClinicBook

**Version 1.0 (draft for Milestone 1)**
Prepared by: `Abdallah Mahmoud-16005009, Mahmoud Mohamed Sayed-16008447, Steven Elias-7002846, Aly Sadek-10000486, Abdelrahman Hamdy-10005705`
Organization: University Health Center (UHC) project – Requirements Engineering (INCS508)
Date created: 30 November 2026

---

## Table of Contents

1. Introduction
2. Overall Description
3. External Interface Requirements
4. Internal System Features (F1–F5, R01–R15)
5. Nonfunctional Requirements
6. Other Requirements
7. Traceability Table
- Appendix A: Glossary
- Appendix B: Analysis Models
- Appendix C: To Be Determined List

## Revision History

| Name | Date | Reason for changes | Version |
|---|---|---|---|
| `Abdallah Mahmoud-16005009, Mahmoud Mohamed Sayed-16008447, Steven Elias-7002846, Aly Sadek-10000486, Abdelrahman Hamdy-10005705` | 2026-11-30 | First complete draft: 5 features, 15 requirements | 1.0 |

---

## 1. Introduction

### 1.1 Purpose
This SRS specifies the software requirements of **ClinicBook**, release 1.0 (Milestone 1): an online appointment booking system for the University Health Center (UHC). It covers the whole product at requirements level: exactly five features (F1–F5) and fifteen requirements (R01–R15).

### 1.2 Document Conventions
- Every requirement has a unique ID (**R01–R15**), belongs to exactly **one** feature, and is typed **FR** (functional), **NFR** (non-functional) or **C** (constraint).
- Requirements use "shall" for mandatory behaviour and are written following the PDRE criteria: clear, necessary, feasible, testable, not duplicated.
- Each requirement carries a **fit criterion** stating how it will be verified.
- All features are mandatory for release 1.0; priority (High/Medium) only orders them for implementation. A feature's priority applies to its requirements.
- `TBD` marks information not yet decided; each is tracked in Appendix C.

### 1.3 Intended Audience and Reading Suggestions
| Reader | Read first |
|---|---|
| Course instructors / graders | Section 7 (traceability), then Section 4 |
| Developers (prototype) | Sections 2, 3, then 4 |
| Testers | Section 4 (fit criteria), Section 5 |
| UHC stakeholders (reception, clinicians, data protection officer) | Sections 1.4, 2.2, 2.3, 5.3 |

Section 2 gives context, Section 3 the interfaces, Section 4 the features and their requirements, Section 5 cross-cutting quality rules (by reference to the requirements, not repeated), Section 7 links requirements to features, case source and prototype.

### 1.4 Product Scope
Today patients can book only by phone in a short morning window or by walking in. This overloads the phone line, ties up reception and leads to many missed appointments. ClinicBook lets students and staff book and cancel appointments themselves, shows reception and clinicians the schedule, reminds patients before their session, and protects patient privacy. It must work together with MediDesk, the UHC's existing system.

Objectives from the case study: BG1 reduce reception phone-booking time; BG2 reduce missed appointments; BG3 let patients find and book suitable appointments without calling; BG4 protect patient confidentiality at least as well as today. The feature-to-goal mapping is: F1 supports BG2; F2 supports BG1 and BG3; F3 supports BG1 and BG3; F4 supports BG4; F5 supports BG4.

### 1.5 References
1. *ClinicBook – Milestone 1 Task Breakdown*, 26 Nov 2026 (course brief).
2. ClinicBook case description (stakeholders, BG1–BG4, scope hints, constraints) – INCS508.
3. *ClinicBook – Requirements R01–R15* (spreadsheet), team working document.
4. IEEE SRS template (Week 7 lecture); PDRE method (Week 8 lecture).
5. Regulation (EU) 2016/679 (GDPR) – health data is a special category of personal data.

---

## 2. Overall Description

### 2.1 Product Perspective
ClinicBook is a **new web application** that adds self-service appointment booking alongside the UHC's existing phone and walk-in processes. It is not a replacement for MediDesk; it is expected to work with MediDesk, but the production interface is not yet defined (see 3.3 and Appendix C).

```mermaid
flowchart LR
    P[Patient<br/>student / staff] -->|book, cancel, view own data| CB[ClinicBook]
    R[Reception staff] -->|view schedule| CB
    C[Clinician] -->|view schedule| CB
    CB <-->|appointments sync - simulated in prototype| MD[(MediDesk)]
    CB -->|login - simulated| UA[University account service]
    CB -->|OTP, reminders| MS[Email / SMS / in-app notification]
    MS --> P
```

### 2.2 Product Functions
| Feature | Summary | Business goals | Requirements |
|---|---|---|---|
| F1 – Send notification | Booking confirmation and reminder via the patient's preferred channel | BG2 – reduce missed appointments | R01, R02, R03 |
| F2 – Dashboard of reserved and empty slots | Live view of booked/free slots for patients and staff | BG1 – reduce reception phone-booking time; BG3 – enable booking without calling | R04, R05, R06 |
| F3 – Book or cancel a slot | Self-service booking and cancellation with one-booker and weekly limit rules; appointment changing requires team clarification | BG1 – reduce reception phone-booking time; BG3 – enable booking without calling | R07, R08, R09 |
| F4 – Own booking information | Patients see only their own data; staff see minimal data | BG4 – protect patient confidentiality | R10, R11, R12 |
| F5 – Log in based on role | Role-based login with OTP and lock-out help screen | BG4 – protect patient confidentiality | R13, R14, R15 |

**Scope-to-requirement gap:** The case study includes changing appointments in addition to booking and cancelling. The supplied R01–R15 workbook does not define a separate change-appointment requirement, and the current prototype has no dedicated rescheduling flow. The team must decide whether changing means cancelling and booking another slot, or whether an existing requirement should be revised to include an explicit rescheduling acceptance criterion. This gap must be resolved before claiming full case-scope coverage.

**Ranking** (importance for the business goals): 1) F3 – it is the core service; 2) F5 – nothing is reachable without it and it protects health data; 3) F1 – attacks missed appointments; 4) F2 – reduces reception effort; 5) F4 – privacy view of the data. F3, F5, F1 are *High*; F2, F4 are *Medium*.

### 2.3 User Classes and Characteristics
| User class | Description | Importance |
|---|---|---|
| **Patient** (called "client" in the requirement sheet) | Student or university employee; books, cancels, views own bookings; occasional use, no training | Highest |
| **Reception staff** | Manages the day's schedule; frequent use; sees patient name and slot only | High |
| **Clinician** (physician, psychologist) | Sees own schedule; frequent use; counseling is extra sensitive, so same minimal-data rule applies | High |
| **IT department** | Contacted by locked-out users; no direct system role in release 1.0 | Low |

"Member" in R13–R15 means any logged-in role (patient, reception staff, clinician).

### 2.4 Operating Environment
Modern desktop and mobile web browsers (current Chrome, Firefox, Safari, Edge) against a web server with a database. The prototype runs locally on a developer machine. External services (university login, MediDesk, email/SMS) are simulated in the prototype.

### 2.5 Design and Implementation Constraints
- **University login**: users authenticate with their university account (see F5). Simulated in the prototype.
- **Health data**: appointment data is health-related and personal data under GDPR; access must be minimal (R11, R12).
- **Fixed budget**: the project must fit the university's fixed financial-year budget. The amount is not stated in the supplied case study; no numeric budget is assumed.
- **MediDesk**: MediDesk is the UHC's existing practice-management system for medical records and clinician calendars. ClinicBook is expected to work with it and must not be treated as a replacement. The interface, data format, and exchange direction are not specified in the supplied case study.
- Delivery deadline: 30 November 2026 (Milestone 1).

### 2.6 User Documentation
A README with run and demo instructions for the prototype, and short in-app help text on the booking and login screens. No printed manual.

### 2.7 Assumptions and Dependencies
- A1: Every patient has a university account and a university email address (used for OTP).
- A2: Appointment types, durations, opening hours, cancellation deadlines, and no-show handling are to be defined by UHC; the supplied case study does not provide their values. A "session" means one booked appointment slot.
- A3: "Week" means calendar week Monday–Sunday (used by R09).
- A4: The patient's preferred channel is chosen in their profile, from the channels in 3.4; default is email.
- A5: Network and email/SMS providers are available; delivery by those providers is outside ClinicBook's timing guarantees.
- D1: Depends on the university account service and MediDesk for production use.

---

## 3. External Interface Requirements

### 3.1 User Interfaces
Responsive web UI. The language(s) and expected usage volumes are not specified in the supplied case study and require confirmation. Main screens:
- Login screen with OTP entry and the "Contact IT department" screen (F5)
- Patient booking page with day view of slots (F2, F3)
- "My bookings and profile" page with notification preference (F1, F4)
- Reception schedule view and clinician schedule view (F2)

Every screen shows the user's role and a log-out button. Errors appear as short plain-language messages next to the action that failed.

### 3.2 Hardware Interfaces
None. Standard user devices with a web browser.

### 3.3 Software Interfaces
| Interface | Purpose | Data in / out |
|---|---|---|
| University account service | Authenticate users, supply role | credentials/token in; user ID, name, email, role out (simulated) |
| MediDesk | Keep appointments consistent with the existing system | appointment records (slot, patient reference) out; confirmations in (simulated; format and direction TBD-2) |
| Email service | OTP and notifications | message out |
| SMS / in-app notification service | Notifications | message out |

### 3.4 Communications Interfaces
Notification channels (defined here as required by R03): **Email**, **SMS**, **in-app notification**. All client–server communication uses HTTPS; OTP and notification content contains no medical details, only date/time and the UHC name.

---

## 4. Internal System Features

Types: FR = functional, NFR = non-functional, C = constraint. Source references below identify the relevant problem, goal, scope statement, or constraint in the supplied ClinicBook case study.

### 4.1 F1 – Send notification

#### 4.1.1 Priority and Description
Informs patients about their booking and reminds them before the session, through the channel they prefer. **Priority: High.** Supports fewer missed appointments.

#### 4.1.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient confirms a booking | System sends a confirmation through the patient's preferred channel (R02, R03) |
| 15 min before session start | System sends a reminder to that patient (R01) |

#### 4.1.3 Functional Requirements

**R01 (FR)** – The system shall send each patient a reminder message 15 minutes before the start of their own session.
- *Rationale:* reduces missed appointments. *Fit criterion:* for a session at 10:00, a reminder is sent at 09:45 (± 1 min) to that patient only. *Error case:* if the booking is made less than 15 min before the session, the reminder is skipped and only the confirmation is sent. *Source:* problem "many missed appointments".

**R02 (NFR – performance)** – The system shall send the booking notification within 3 seconds after the patient's booking is confirmed.
- *Fit criterion:* time from the booking confirmation to the notification being handed to the channel provider ≤ 3 s in 95% of 20 test bookings. Provider delivery time is excluded (A5). *Source:* missed appointments / patient trust.

**R03 (FR)** – After a booking, the system shall notify the patient through the notification channel they selected in their profile (email, SMS or in-app, see 3.4).
- *Fit criterion:* a patient set to SMS receives the confirmation by SMS and not by the other channels; patients with no choice receive email (A4). *Source:* "reminder channels" left open in the case.

### 4.2 F2 – Dashboard of reserved and empty slots

#### 4.2.1 Priority and Description
A live dashboard of slot states. Patients see which slots are free or booked; staff additionally see who booked. **Priority: Medium.** Relieves the phone line and reception.

#### 4.2.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| User opens the dashboard | Slots of the chosen day are shown as booked or free |
| A patient cancels a slot | Slot is shown as free on all open dashboards (R04) |

#### 4.2.3 Functional Requirements

**R04 (NFR – performance)** – When a patient cancels a slot, the dashboard shall mark that slot as un-booked within 3 seconds, without the viewer reloading the page.
- *Fit criterion:* with two dashboards open, a cancellation appears on both ≤ 3 s later in 95% of 20 tests. *Source:* reception and patients need current availability.

**R05 (FR)** – The system shall show reception staff and clinicians all booked and free slots of a day together with the name of the patient who booked each booked slot.
- *Fit criterion:* a staff user sees every slot of the selected day; each booked slot shows exactly the patient's name. (Name is the only personal data, see R12.) *Source:* reception workload.

**R06 (FR)** – The system shall show a patient the booked and free slots of a day, without showing who booked the booked slots.
- *Fit criterion:* the patient view lists the day's slots with state booked/free; no name or other personal data of other patients appears (see R11). *Source:* self-service booking, privacy.

### 4.3 F3 – Book or cancel a slot

#### 4.3.1 Priority and Description
Core self-service function: a patient books or cancels an appointment slot. **Priority: High.** Main goal of ClinicBook.

#### 4.3.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient selects a free slot and confirms | Slot becomes booked for that patient; confirmation shown (R07, R09); notification sent (F1) |
| Patient selects own booking and cancels | Slot becomes free (F2, R04) and the weekly allowance is available again |
| Patient selects a slot just booked by someone else | Booking refused with "slot no longer available" (R07) |
| Patient tries a second booking in the same week | Refused with a message naming the existing booking (R09) |

#### 4.3.3 Functional Requirements

**R07 (FR)** – The system shall allow a slot to be booked by at most one patient.
- *Fit criterion:* if two patients confirm the same slot at the same time, exactly one succeeds and the other gets "slot no longer available". *Source:* basic booking rule.

**R08 (NFR – usability/performance)** – A patient shall be able to complete a booking or a cancellation, from opening the booking page until the confirmation is shown, within 2 minutes.
- *Fit criterion:* in a test with at least 5 first-time users, each completes one booking and one cancellation in ≤ 2 min. *Source:* ease of use for occasional users.

**R09 (FR – limit)** – The system shall let a patient book **only one** slot per calendar week (Monday–Sunday); a second booking attempt in that week shall be refused. Cancelling the booking frees the allowance for that week.
- *Fit criterion:* after one booking in a week, a second attempt is refused and no slot changes state; after cancelling, a new booking in the same week succeeds. *Source:* fair access to limited slots (booking rules left open in the case).

### 4.4 F4 – Own booking information

#### 4.4.1 Priority and Description
Patients see their own booking and personal data; nobody sees more than necessary. **Priority: Medium.** Protects health-related data.

#### 4.4.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient opens "My bookings and profile" | Own bookings and personal data are shown (R10) |
| Patient tries to access another patient's data (e.g., changing an ID in the URL) | Access denied (R11) |
| Staff opens a booked slot | Only patient name and slot are shown (R12) |

#### 4.4.3 Functional Requirements

**R10 (FR)** – The system shall let a patient view their own bookings (date, time, status) and their own personal information (name, university ID, email, preferred notification channel).
- *Fit criterion:* a logged-in patient sees exactly the data stored about themselves. *Source:* data-access rules "which data each user group may see".

**R11 (C – data protection)** – The system shall not allow any patient to see another patient's information, on any screen or by any direct request.
- *Fit criterion:* with two patient accounts, no screen of patient A shows data of patient B, and a direct request for B's data as A is refused. *Source:* health-data constraint; data protection officer.
- *Typed C because* it is a fixed legal/organizational limit on the solution (GDPR health data), not a quality to be traded off.

**R12 (C – data protection)** – The system shall show reception staff and clinicians only the patient's name and the slot, and no other personal data (e.g., ID, email, reason for visit).
- *Fit criterion:* every staff screen and response contains only name and slot for each booking. *Source:* health-data constraint; possible conflict between data protection officer and reception (see Appendix C, TBD-7).
- *Typed C* for the same reason as R11.

### 4.5 F5 – Log in based on role

#### 4.5.1 Priority and Description
Users log in with their university account and a one-time password; the role (patient, reception staff, clinician) decides what they see. **Priority: High.** Required for privacy (R11, R12).

#### 4.5.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| User enters valid university credentials | OTP is sent to the user's email; OTP entry screen shown (R15) |
| User enters correct OTP | Role-specific home screen shown (R13) |
| User enters wrong credentials 5 times | "Contact the IT department" screen shown (R14) |

#### 4.5.3 Functional Requirements

**R13 (NFR – usability/performance)** – A member shall be able to log in, from opening the login screen until the home screen appears (including OTP entry), within 2 minutes.
- *Fit criterion:* in a test with at least 5 users, every login completes in ≤ 2 min. *Source:* ease of use.

**R14 (FR)** – After 5 consecutive wrong log-in attempts, the system shall display a screen telling the user to contact the IT department and shall not accept further attempts from that account until the lock is lifted by IT (rule for lifting: TBD-5).
- *Fit criterion:* the 5th wrong attempt triggers the screen; a 6th attempt with correct credentials is not accepted; a successful login before the 5th failure resets the counter. *Source:* login security.

**R15 (FR)** – At every log-in attempt, the system shall send the member a one-time password (OTP) by email and shall grant access only after the correct OTP is entered.
- *Fit criterion:* each login sends a new OTP; a wrong or expired OTP (validity 5 min, TBD-6) is refused; an OTP is accepted only once. *Source:* health-data protection; identity confirmation.
- *Typed FR* because it is an observable system behaviour with a clear test.

---

## 5. Nonfunctional Requirements

The nonfunctional and constraint requirements are stated once in Section 4; this section only classifies them.

### 5.1 Performance Requirements
R02 (notification ≤ 3 s), R04 (dashboard update ≤ 3 s).

### 5.2 Safety Requirements
None. ClinicBook is a scheduling tool and does not control medical equipment or give medical advice. Harm from wrong appointments is limited by R07 (one booker per slot).

### 5.3 Security Requirements
R11 and R12 (data minimisation by role), R14 (lock after 5 failures), R15 (OTP). Role-based access follows F5. Applicable regulation: GDPR (health data).

### 5.4 Software Quality Attributes
Usability: R08, R13 (2-minute tasks). Preference where in conflict: ease of use for patients over feature richness. Further attributes (availability, portability) are not required in release 1.0.

### 5.5 Business Rules
- One slot has at most one booker (R07).
- A patient may book one slot per calendar week (R09).
- Staff see names and slots only; patients see their own data only (R12, R11).
- Cancellation deadlines, no-show handling and appointment types: decided by UHC, TBD-3.

---

## 6. Other Requirements
None beyond those above. Internationalization (German/English) and expected usage volumes are TBD-4.

---

## 7. Traceability Table

| Req | Feature | Type | Business goal | Case source (confirm against case) | Prototype location |
|---|---|---|---|---|---|
| R01 | F1 – Send notification | FR | BG2 | Case problem statement: missed appointments | My bookings/profile → manual reminder control (simulated; not automatic) |
| R02 | F1 – Send notification | NFR | BG2 | Case problem statement: missed appointments | Booking confirmation → local notification record / Notifications inbox (simulated) |
| R03 | F1 – Send notification | FR | BG2 | Case scope: appointment reminders; channel choice is not specified by case | My bookings/profile → notification channel selector |
| R04 | F2 – Dashboard | NFR | BG1, BG3 | Case problem statement: phone congestion and reception workload; current availability supports self-service | Staff dashboard after cancellation (same-browser local state only) |
| R05 | F2 – Dashboard | FR | BG1 | Case scope: reception and clinician schedule views | Staff dashboard (reception demonstration only; no separate clinician account or clinician-specific schedule) |
| R06 | F2 – Dashboard | FR | BG3 | Case scope: patients view available slots and book without calling | Patient day-slot view |
| R07 | F3 – Book or cancel | FR | BG3 | Case scope: appointment booking; one-booker rule is a project rule | Patient day-slot view → book action |
| R08 | F3 – Book or cancel | NFR | BG3 | Case goal: self-service booking without calling | Patient day-slot view → booking/cancellation action and local timer |
| R09 | F3 – Book or cancel | FR | BG3 | Case scope: booking rules are left to UHC; one-per-week is a team decision | Patient day-slot view → weekly booking check (three seeded days only) |
| R10 | F4 – Own booking info | FR | BG4 | Case identifies patient data; confidentiality goal | My information/profile view |
| R11 | F4 – Own booking info | C | BG4 | Case constraint: identifiable health-related data | Patient day-slot/profile views hide other patients' details (UI only) |
| R12 | F4 – Own booking info | C | BG4 | Case constraint: identifiable health-related data | Staff dashboard displays name and slot only (UI only) |
| R13 | F5 – Login by role | NFR | BG3, BG4 | Case constraint: patients use existing university accounts; login enables self-service and protected access | Sign-in → OTP → role home screen (mock accounts; local timer) |
| R14 | F5 – Login by role | FR | BG4 | Case confidentiality goal; account-lock policy is a project decision | Sign-in → locked / contact IT screen |
| R15 | F5 – Login by role | FR | BG4 | Case constraint: university-account login and confidentiality | Sign-in → mock OTP email panel and OTP entry |

---

## Appendix A: Glossary

| Term | Meaning |
|---|---|
| UHC | University Health Center |
| MediDesk | The UHC's existing system |
| Patient / client | Student or university employee who books appointments |
| Staff | Reception staff and clinicians |
| Member | Any authenticated user of any role |
| Slot / session | One bookable appointment time / the appointment itself |
| OTP | One-time password |
| FR / NFR / C | Functional requirement / non-functional requirement / constraint |
| PDRE | Method for writing requirements (Week 8 lecture) |
| GDPR | EU General Data Protection Regulation |

## Appendix B: Analysis Models

Booking state of a slot:

```mermaid
stateDiagram-v2
    [*] --> Free
    Free --> Booked: patient confirms (R07, R09)
    Booked --> Free: patient cancels (R04)
```

Login flow (F5):

```mermaid
flowchart TD
    A[Enter university credentials] -->|valid| B[OTP sent by email - R15]
    A -->|wrong, attempts < 5| A
    A -->|5th wrong| L[Contact IT department screen - R14]
    B -->|correct OTP| H[Role home screen - R13]
    B -->|wrong / expired| B
```

## Appendix C: To Be Determined List

The supplied case study resolves the business goals, stakeholder identities, broad scope, and the requirement to use existing university accounts. The following matters are not specified by the supplied case pages or cannot be verified without a team decision.

| ID | Open item | Owner / next action |
|---|---|---|
| TBD-1 | Fixed budget amount | Confirm with project client / course case material; do not assume a value. |
| TBD-2 | MediDesk data exchange format, interface, and direction | Agree with UHC / university IT; distinguish prototype simulation from production integration. |
| TBD-3 | Opening hours, appointment types and durations, cancellation deadline, and no-show handling | UHC / project team to decide. |
| TBD-4 | Interface languages and expected usage volumes / peak periods | Confirm with stakeholders; not specified in supplied case pages. |
| TBD-5 | Account unlock authority and procedure after five failed attempts | Confirm with university IT. |
| TBD-6 | OTP validity period | Confirm with university IT / security policy; five minutes is only a draft proposal, not a case fact. |
| TBD-7 | Final stakeholder agreement on data visibility, especially counseling-related appointments | Validate with Data Protection Officer, reception, clinicians, and student representative. |

### Prototype limitations to disclose

The supplied prototype is a front-end demonstration. It uses mock accounts and in-memory browser state. University authentication, OTP email delivery, external email/SMS delivery, and MediDesk integration are simulated or absent. The 15-minute reminder is manually triggered rather than automatically scheduled. The prototype demonstrates a reception staff account but has no separate clinician account or clinician-specific schedule. Dashboard changes are limited to the same browser's local state and are not synchronized across users or sessions. Booking prevents an already occupied slot from being booked in the demonstration, but concurrent booking is not tested or guaranteed. The weekly booking limit is demonstrated using three seeded days. Privacy restrictions are demonstrated through the user interface only, without backend authorization. Login and booking timers measure individual actions rather than the complete user journeys. The prototype does not provide an appointment-rescheduling action.

