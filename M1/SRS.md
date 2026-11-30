# Software Requirements Specification
## for ClinicBook

**Version 1.1 (revised draft for Milestone 1)**
Prepared by: Abdallah Mahmoud-16005009, Mahmoud Mohamed Sayed-16008447, Steven Elias-7002846, Aly Sadek-10000486, Abdelrahman Hamdy-10005705
Organization: University Health Center (UHC) project – Requirements Engineering (INCS508)
Date created: 30 November 2026

---

## Table of Contents

1. Introduction
2. Overall Description
3. External Interface Requirements
4. System Features (F1–F5, R01–R15)
5. Nonfunctional Requirements
6. Other Requirements
- Appendix A: Glossary
- Appendix B: Analysis Models
- Appendix C: To Be Determined List
- Appendix D: Traceability Table

## Revision History

| Name | Date | Reason for changes | Version |
|---|---|---|---|
| Abdallah Mahmoud-16005009, Mahmoud Mohamed Sayed-16008447, Steven Elias-7002846, Aly Sadek-10000486, Abdelrahman Hamdy-10005705 | 2026-11-30 | First complete draft: 5 features, 15 requirements | 1.0 |
| Same team | 2026-11-30 | Review revision: the 15 requirement slots were reallocated so that MediDesk synchronisation, rescheduling, late cancellation / no-show, university login and role-based access are covered; R05/R12 privacy conflict removed; duplicates removed; template restored | 1.1 |

---

## 1. Introduction

### 1.1 Purpose
This document describes the requirements for **ClinicBook** release 1.0 (Milestone 1), an online appointment booking system for the University Health Center (UHC). It covers the whole product in five features (F1–F5) and fifteen requirements (R01–R15).

### 1.2 Document Conventions
- Every requirement has a unique ID (**R01–R15**), belongs to exactly **one** feature, and is typed **FR** (functional), **NFR** (non-functional) or **C** (constraint).
- Requirements use "shall" for mandatory behaviour and are written following the PDRE criteria: clear, necessary, feasible, testable, not duplicated.
- Each requirement carries a **fit criterion** stating how it will be verified.
- Values that several requirements depend on are defined **once**, in Section 5.5 (BR1–BR4), and referenced by name from Section 4.
- Terms: **patient** (student or employee who books), **slot** (one bookable appointment time with one clinician), **appointment** (a slot booked by a patient), **user** (anyone logged in). See Appendix A.
- All features are mandatory for release 1.0; priority (High/Medium) only orders them for implementation. A feature's priority applies to its requirements.
- `TBD` marks information not yet decided; each is tracked in Appendix C.

### 1.3 Intended Audience and Reading Suggestions
| Reader | Read first |
|---|---|
| Course instructors / graders | Appendix D (traceability), then Section 4 |
| Developers (prototype) | Sections 2, 3, then 4 |
| Testers | Section 4 (fit criteria), Section 5 |
| UHC stakeholders (reception, clinicians, data protection officer) | Sections 1.4, 2.2, 2.3, 5.3 |

Section 2 gives context, Section 3 the interfaces, Section 4 the features and their requirements, Section 5 groups cross-cutting quality rules by reference and defines the business-rule parameters, Appendix D links requirements to features, case source and prototype.

### 1.4 Product Scope
At the moment, patients can only book by walking in or by phoning during a short window in the morning. The phone line is overloaded, reception spends a lot of time on calls, and many appointments are missed. With ClinicBook, students and staff can book, change and cancel appointments on their own, signing in with their university account. Reception and clinicians can see the schedule, and patients get a reminder before their appointment. Patient privacy has to be protected, and the system has to work with MediDesk, which the UHC already uses.

The case study gives four business goals: BG1 reduce reception phone-booking time; BG2 reduce missed appointments; BG3 let patients find and book suitable appointments without calling; BG4 protect patient confidentiality at least as well as today. F1 supports BG2; F2 and F3 support BG1, BG2 and BG3; F4 and F5 support BG4 (F5 also BG3).

### 1.5 References
1. *ClinicBook – Milestone 1 Task Breakdown*, 26 Nov 2026 (course brief).
2. ClinicBook case description (stakeholders, BG1–BG4, scope hints, constraints) – INCS508.
3. IEEE SRS template (Week 7 lecture); PDRE method (Week 8 lecture).
4. Regulation (EU) 2016/679 (GDPR) – health data is a special category of personal data.

---

## 2. Overall Description

### 2.1 Product Perspective
ClinicBook is a **new web application**. It adds online booking next to the phone and walk-in options the UHC already has. It does not replace MediDesk: the two work together, and R06 defines how they stay consistent. The technical interface of the real MediDesk is not yet defined (see 3.3 and TBD-2).

```mermaid
flowchart LR
    P[Patient<br/>student / employee] -->|book, change, cancel, view own data| CB[ClinicBook]
    R[Reception staff] -->|view schedule, mark no-show| CB
    C[Clinician<br/>physician / nurse / psychologist] -->|view own schedule, mark no-show| CB
    CB <-->|appointments sync, R06 - simulated in prototype| MD[(MediDesk)]
    CB -->|single sign-on, R13 - simulated| UA[University account service]
    CB -->|confirmations, reminders| MS[Email / in-app notification]
    MS --> P
```

### 2.2 Product Functions
| Feature | Summary | Business goals | Requirements |
|---|---|---|---|
| F1 – Send notification | Booking confirmation and reminder via the patient's preferred channel | BG2 – reduce missed appointments | R01, R02, R03 |
| F2 – Dashboard of reserved and empty slots | Role-scoped view of booked/free slots, kept current and consistent with MediDesk | BG1 – reduce reception phone-booking time; BG3 – enable booking without calling | R04, R05, R06 |
| F3 – Book or cancel a slot | Self-service booking, cancellation and changing; weekly limit; late-cancellation and no-show recording | BG1, BG2, BG3 | R07, R08, R09 |
| F4 – Own booking information | Patients see only their own data; staff see minimal data | BG4 – protect patient confidentiality | R10, R11, R12 |
| F5 – Log in based on role | Login with the university account; access limited by role; automatic log-out | BG3; BG4 – protect patient confidentiality | R13, R14, R15 |

**Coverage of the case scope.** Booking, cancelling and *changing* appointments are covered by R07 and R08; late cancellation and no-shows by R09; MediDesk by R06; login with existing university accounts by R13; role-specific visibility by R05, R12 and R14.

**Ranking** by importance for the business goals: F3 comes first because it is the main service. F5 is second, since nothing can be used without logging in and it protects health data. Then F1 (fewer missed appointments), F2 (less work for reception, consistency with MediDesk) and F4 (patients viewing their data). F3, F5 and F1 are *High* priority; F2 and F4 are *Medium*.

### 2.3 User Classes and Characteristics
| User class | Description | Importance |
|---|---|---|
| **Patient** | Student or university employee; books, changes, cancels, views own appointments; occasional use, no training | Highest |
| **Reception staff** | Manages the day's schedule for all clinicians; frequent use; sees patient name, university ID and slot only (R12) | High |
| **General physician** | Clinician; sees only own slots (R05); frequent use | High |
| **Nurse** | Clinician; sees only own slots (R05); frequent use | High |
| **Psychologist** | Clinician; sees only own slots (R05). Counselling is extra sensitive, so no other clinician may see these bookings | High |
| **IT department** | Handles university-account problems; no role inside ClinicBook in release 1.0 | Low |

General physicians, nurses and psychologists are collectively called **clinicians**; each is a separate role so that visibility can follow the clinician (R05, R14).

### 2.4 Operating Environment
Modern desktop and mobile web browsers (current Chrome, Firefox, Safari, Edge) against a web server with a database. The prototype runs locally on a developer machine. External services (university login, MediDesk, email) are simulated in the prototype.

### 2.5 Design and Implementation Constraints
- **University login**: users authenticate with their existing university account (R13). Simulated in the prototype.
- **Health data**: appointment data is health-related and personal data under GDPR; access must be minimal (R11, R12, R14).
- **Fixed budget**: the project must fit the university's fixed financial-year budget. The amount is not stated in the supplied case study; no numeric budget is assumed. Because a paid SMS gateway cannot be assumed to fit, release 1.0 notifies by email and in-app only (R03); SMS is an optional extension if funded (TBD-1).
- **MediDesk**: MediDesk is the UHC's existing practice-management system for medical records and clinician calendars. ClinicBook works with it and does not replace it (R06). The technical interface, data format and exchange mechanism are not specified in the supplied case study (TBD-2).
- Delivery deadline: 30 November 2026 (Milestone 1).

### 2.6 User Documentation
A README with run and demo instructions for the prototype, and short in-app help text on the booking and login screens. No printed manual.

### 2.7 Assumptions and Dependencies
- A1: Every patient has a university account and a university email address.
- A2: Appointment types, durations, opening hours and the consequences of late cancellations and no-shows are to be defined by UHC (TBD-3). A late cancellation or no-show is *recorded* by ClinicBook (R09); what follows from it is not decided.
- A3: "Week" means calendar week Monday–Sunday (used by BR1).
- A4: The patient's preferred channel is chosen in their profile from the channels in 3.4; default is email.
- A5: Network and email providers are available; delivery by those providers is outside ClinicBook's timing guarantees (this applies to R01 and R02 alike).
- A6: The university account service tells ClinicBook who the user is and which role they have (R13); account lock-out after failed attempts is handled by that service.
- D1: Depends on the university account service and MediDesk for production use.

---

## 3. External Interface Requirements

### 3.1 User Interfaces
Responsive web UI. The language(s) and expected usage volumes are not specified in the supplied case study and require confirmation (TBD-4). Main screens:
- Login screen (hands over to the university account service) with a "Contact IT department" message for rejected accounts (F5)
- Patient booking page with day view of slots, booking, changing and cancelling (F2, F3)
- "My bookings and profile" page with notification preference (F1, F4)
- Reception schedule view and clinician schedule view, including marking a no-show (F2, F3)

Every screen shows the user's role and a log-out button. Errors appear as short plain-language messages next to the action that failed.

### 3.2 Hardware Interfaces
None. Standard user devices with a web browser.

### 3.3 Software Interfaces
| Interface | Purpose | Data in / out |
|---|---|---|
| University account service | Authenticate users, supply role (R13) | credentials/token in; user ID, name, email, role out (simulated) |
| MediDesk | Keep appointments and slot availability consistent with the existing system (R06) | out: booking, change, cancellation records (slot, patient reference); in: slots booked or blocked in MediDesk (simulated; technical format TBD-2) |
| Email service | Notifications | message out |
| In-app notification service | Notifications | message out |

### 3.4 Communications Interfaces
Notification channels (defined here as required by R03): **Email** and **in-app notification**. SMS is not part of release 1.0 (2.5, TBD-1). All client–server communication uses HTTPS; notification content contains no medical details, only date/time and the UHC name.

---

## 4. System Features

Types: FR = functional, NFR = non-functional, C = constraint. Source references below identify the relevant problem, goal, scope statement, or constraint in the supplied ClinicBook case study. Parameters named BR1–BR4 are defined in Section 5.5.

### 4.1 F1 – Send notification

#### 4.1.1 Priority and Description
Patients are told about their booking and reminded before the appointment, using the channel they prefer. **Priority: High**, because this should reduce missed appointments.

#### 4.1.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient confirms a booking | System sends a confirmation through the patient's preferred channel (R02, R03) |
| BR3 before appointment start | System sends a reminder to that patient through the same channel (R01, R03) |

#### 4.1.3 Functional Requirements

**R01 (FR)** – The system shall send each patient a reminder for their own appointment BR3 before its start.
- *Rationale:* a reminder that arrives before the cancellation deadline (BR2) lets the patient cancel in time for another patient to use the slot; this reduces missed appointments. *Fit criterion:* for an appointment at 10:00 tomorrow and BR3 = 24 h, a reminder is sent at 10:00 today (± 1 min) to that patient only. *Error case:* if the booking is made less than BR3 before the start, no reminder is sent and only the confirmation is sent. *Source:* problem "many missed appointments".

**R02 (NFR – performance)** – The system shall send the booking confirmation within 3 seconds after the patient's booking is confirmed.
- *Fit criterion:* time from the booking confirmation to the message being handed to the channel provider ≤ 3 s in 95% of 20 test bookings. Provider delivery time is excluded (A5). *Source:* missed appointments / patient trust.

**R03 (FR)** – The system shall send every booking confirmation (R02) and every reminder (R01) through the notification channel the patient selected in their profile: email or in-app notification.
- *Fit criterion:* a patient set to in-app receives the confirmation and the reminder in-app and not by email; patients who made no choice receive email (A4). *Source:* "reminder channels" left open in the case; SMS excluded because of the fixed budget (2.5).

### 4.2 F2 – Dashboard of reserved and empty slots

#### 4.2.1 Priority and Description
A dashboard showing which slots are free or booked, scoped by role, kept current, and consistent with MediDesk. **Priority: Medium.** It takes pressure off the phone line and reception.

#### 4.2.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| User opens the dashboard | Slots of the chosen day are shown as booked or free, limited by the user's role (R05) |
| A slot is booked, changed or cancelled, or changes in MediDesk | Every open dashboard shows the new state (R04) |
| MediDesk marks a slot as taken or blocked | Slot is shown as unavailable and cannot be booked (R06) |

#### 4.2.3 Functional Requirements

**R04 (NFR – performance)** – Any change of a slot's state (booked, freed, unavailable) shall appear on every open dashboard within 10 seconds, without the viewer reloading the page.
- *Rationale:* current availability supports self-service; 10 s is achievable by periodic refresh and avoids a push-messaging architecture. *Fit criterion:* with two dashboards open, a booking, a cancellation and a MediDesk change each appear on both ≤ 10 s later in 95% of 20 tests. *Source:* reception and patients need current availability.

**R05 (FR)** – The system shall show each user the slots of a chosen day as booked or free, limited by role: a patient sees every slot with its time, clinician type and state; reception staff see all slots of all clinicians; a clinician sees only the slots assigned to them. For booked slots, staff views add the personal data permitted by R12 and no more.
- *Fit criterion:* a patient view lists the day's slots with state only (no data of other patients, see R11); a reception user sees every slot of the day; a psychologist sees none of the physician's or nurse's slots, and the same holds for a direct request. *Source:* case scope: reception and clinician schedule views; counselling is extra sensitive.

**R06 (FR)** – The system shall keep slots consistent with MediDesk: (a) it shall send every booking, change and cancellation to MediDesk; (b) a slot booked or blocked in MediDesk shall be shown as unavailable and cannot be booked in ClinicBook; (c) if a ClinicBook booking conflicts with MediDesk, the MediDesk record prevails and the affected patient is notified (R03) and offered a new slot; (d) while MediDesk is unreachable, new bookings and changes shall be refused with a "temporarily unavailable" message, cancellations shall be accepted and queued, and the queue shall be sent in order when the connection returns.
- *Fit criterion* (against a MediDesk stub): (a) each action produces one record in the stub; (b) a slot blocked in the stub cannot be booked; (c) a booking on a slot the stub later reports as taken is cancelled in ClinicBook and the patient is notified; (d) with the stub switched off, a booking is refused, a cancellation is accepted, and after switching on the stub receives the queued cancellation. *Source:* case scope and constraint: ClinicBook must work with MediDesk; technical interface TBD-2.

### 4.3 F3 – Book or cancel a slot

#### 4.3.1 Priority and Description
A patient books, changes or cancels an appointment without needing reception. Late cancellations and no-shows are recorded. **Priority: High**, as this is the main point of ClinicBook.

#### 4.3.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient selects a free slot and confirms | Slot becomes booked for that patient; confirmation shown; notification sent (R07, F1) |
| Patient selects a slot just booked by someone else | Booking refused with "slot no longer available" (R07) |
| Patient tries a second booking in a week where they already hold one | Refused with a message naming the existing booking (R07, BR1) |
| Patient cancels own appointment | Slot becomes free (F2); allowance available again (R07). After BR2 deadline: recorded as late cancellation (R09) |
| Patient chooses "change" and picks another free slot | Appointment moves to the new slot; old slot freed only after the new one is confirmed (R08) |
| Staff marks a booked appointment as not attended after its start | Appointment recorded as no-show (R09) |

#### 4.3.3 Functional Requirements

**R07 (FR)** – The system shall let a patient book a free slot and cancel their own appointment. A slot shall be booked by at most one patient, and a patient shall hold at most BR1 appointments per calendar week.
- *Fit criterion:* if two patients confirm the same slot at the same time, exactly one succeeds and the other gets "slot no longer available"; a second booking in the same week is refused with a message naming the existing booking and no slot changes state; after cancelling, a new booking in that week succeeds; a cancelled slot appears as free. *Source:* case scope: book and cancel appointments; one-booker rule and weekly limit are project rules (booking rules left open in the case).

**R08 (FR)** – The system shall let a patient change their appointment to another free slot in a single step; the old slot shall be released only once the new slot is confirmed, and BR1 applies to the new slot.
- *Fit criterion:* after a change the patient holds exactly the new slot and the old slot is free; if the new slot is taken at the moment of confirming, the change is refused and the patient keeps the old slot; the patient receives a new confirmation (R02, R03); a change after the BR2 deadline is recorded as a late cancellation of the old slot (R09). *Source:* case scope: changing appointments.

**R09 (FR)** – The system shall record a cancellation or change made later than BR2 before the start as a **late cancellation**, and shall let reception staff or the assigned clinician mark an appointment as a **no-show** after its start. Both records shall be kept per patient and shown to the patient (R10); their consequences are not decided (TBD-3).
- *Rationale:* gives UHC the data to act on no-shows (BG2) without ClinicBook inventing penalties. *Fit criterion:* a cancellation later than BR2 appears as "late cancellation" and one earlier does not; a no-show cannot be marked before the start and appears for that patient only; a clinician can mark only appointments in their own slots. *Source:* problem "many missed appointments"; cancellation deadlines and no-show handling left to UHC.

### 4.4 F4 – Own booking information

#### 4.4.1 Priority and Description
Patients can see their own appointments and personal data, and nobody sees more than they need to. **Priority: Medium.** This protects health-related data.

#### 4.4.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| Patient opens "My bookings and profile" | Own appointments and personal data are shown (R10) |
| Patient tries to access another patient's data (e.g., changing an ID in the URL) | Access denied (R11) |
| Staff opens a booked slot | Only the data permitted by R12 is shown |

#### 4.4.3 Functional Requirements

**R10 (FR)** – The system shall let a patient view their own appointments (date, time, clinician type, status: booked, cancelled, late cancellation, no-show) and their own personal information (name, university ID, email, preferred notification channel).
- *Fit criterion:* a logged-in patient sees exactly the data stored about themselves, including the status of each appointment. *Source:* data-access rules "which data each user group may see".

**R11 (C – data protection)** – The system shall not allow any patient to see another patient's information, on any screen or by any direct request.
- *Fit criterion:* with two patient accounts, no screen of patient A shows data of patient B, and a direct request for B's data as A is refused. *Source:* health-data constraint; data protection officer.
- *Typed C because* it is a fixed legal/organizational limit on the solution (GDPR health data), not a quality to be traded off.

**R12 (C – data protection)** – The system shall show reception staff and clinicians, for each booked slot, only the patient's name, university ID and the slot (day, time, clinician); for a clinician's own slots it also shows the appointment type. It shall show no other personal data (e.g., email, phone, reason for visit).
- *Rationale:* the university ID tells apart patients with the same name; staff contact patients through the system's notifications (R03), so contact details are not needed. *Fit criterion:* every staff screen and response contains only these fields for each booking; reception screens do not contain the appointment type. *Source:* health-data constraint; possible conflict between data protection officer and reception (TBD-7).
- *Typed C* for the same reason as R11.

### 4.5 F5 – Log in based on role

#### 4.5.1 Priority and Description
Users log in with their existing university account; the role supplied by the account service (patient, reception staff, general physician, nurse, psychologist) decides what they can do and see. **Priority: High.** Required for privacy (R11, R12).

#### 4.5.2 Stimulus/Response Sequences
| Stimulus | Response |
|---|---|
| User starts login | User is handed to the university account service (R13) |
| Account service confirms the user | Role-specific home screen shown (R14) |
| Account service rejects or locks the account | Message with "Contact the IT department" (R13) |
| User requests a function or data outside their role | Request refused (R14) |
| No activity for BR4 | User is logged out (R15) |

#### 4.5.3 Functional Requirements

**R13 (C – university accounts)** – The system shall authenticate every user only through the university account service and shall take the user's identity and role from it; ClinicBook shall not store passwords. If the service rejects or locks the account, ClinicBook shall show a message telling the user to contact the IT department.
- *Fit criterion:* a user with a valid university account reaches the home screen of the role the service reports; a user the service rejects does not get in and sees the IT message; the ClinicBook database contains no passwords. *Source:* case constraint: patients use existing university accounts (A6: lock-out and password rules belong to the university service).
- *Typed C* because the case fixes the use of existing university accounts.

**R14 (FR)** – The system shall allow each role only its own functions and data: patients book, change, cancel and view their own data; reception staff view all schedules and mark no-shows; clinicians view their own schedule and mark no-shows on it. Every request shall be checked on the server and refused if the role does not allow it.
- *Fit criterion:* a patient request for the staff schedule, a clinician request for another clinician's slots, and a patient request to mark a no-show are each refused, whether sent from the UI or directly. *Source:* case: role-specific access; confidentiality goal.

**R15 (NFR – security)** – The system shall log a user out after BR4 without activity and shall require a new login.
- *Rationale:* reception and clinic computers are shared and health data must not stay visible. *Fit criterion:* after BR4 with no input the next action is refused and the login screen is shown; activity within BR4 keeps the session. *Source:* confidentiality goal.

---

## 5. Nonfunctional Requirements

The non-functional requirements and constraints are written out in Section 4. Here we only group them, so they are not repeated.

### 5.1 Performance Requirements
R02 (confirmation ≤ 3 s), R04 (dashboard update ≤ 10 s).

### 5.2 Safety Requirements
None. ClinicBook only handles scheduling. It does not control medical equipment or give medical advice, and R07 (one patient per slot) limits problems caused by wrong bookings.

### 5.3 Security Requirements
R11, R12 (data minimisation by role), R13 (university login), R14 (role-based access), R15 (automatic log-out). Applicable regulation: GDPR (health data).

### 5.4 Software Quality Attributes
Usability: patient tasks are done on a single page each with plain-language errors (3.1); no timed usability target is set in release 1.0. Preference where in conflict: ease of use for patients over feature richness. Further attributes (availability, portability) are not required in release 1.0.

### 5.5 Business Rules
These parameters are defined here once and referenced by name in Section 4. Values marked *draft* are team proposals pending UHC confirmation (TBD-3, TBD-6).

| ID | Rule | Value | Used by |
|---|---|---|---|
| BR1 | Maximum appointments a patient may hold per calendar week (Mon–Sun) | 1 | R07, R08 |
| BR2 | Cancellation / change deadline before the start of an appointment | 12 h (*draft*) | R08, R09 |
| BR3 | Reminder lead time before the start; must be longer than BR2 | 24 h (*draft*) | R01 |
| BR4 | Inactivity period before automatic log-out | 15 min (*draft*) | R15 |

---

## 6. Other Requirements
None beyond those above. Internationalization (German/English) and expected usage volumes are TBD-4.

---

## Appendix A: Glossary

| Term | Meaning |
|---|---|
| UHC | University Health Center |
| MediDesk | The UHC's existing practice-management system |
| Patient | Student or university employee who books appointments |
| Clinician | General physician, nurse or psychologist |
| Staff | Reception staff and clinicians |
| User | Any authenticated person of any role |
| Slot | One bookable appointment time with one clinician |
| Appointment | A slot booked by a patient (the case's "session") |
| Late cancellation | Cancellation or change later than BR2 before the start (R09) |
| No-show | Booked appointment not attended, marked after its start (R09) |
| FR / NFR / C | Functional requirement / non-functional requirement / constraint |
| PDRE | Method for writing requirements (Week 8 lecture) |
| GDPR | EU General Data Protection Regulation |

## Appendix B: Analysis Models

Life cycle of an appointment:

```mermaid
stateDiagram-v2
    [*] --> Free
    Free --> Booked: patient confirms (R07)
    Booked --> Booked: patient changes slot (R08)
    Booked --> Free: cancelled before BR2 deadline (R07)
    Booked --> Free: cancelled after BR2 deadline - recorded as late cancellation (R09)
    Booked --> NoShow: staff marks after start (R09)
    Free --> Unavailable: blocked or booked in MediDesk (R06)
    Unavailable --> Free: released in MediDesk (R06)
```

Login flow (F5):

```mermaid
flowchart TD
    A[User opens ClinicBook] --> B[Handed to university account service - R13]
    B -->|rejected / locked| L[Contact IT department message - R13]
    B -->|confirmed + role| H[Role home screen - R14]
    H -->|BR4 without activity| B
```

## Appendix C: To Be Determined List

The case study gives us the business goals, the stakeholders, the broad scope and the rule that existing university accounts must be used. The points below are either not covered by it or still need a team decision.

| ID | Open item | Owner / next action |
|---|---|---|
| TBD-1 | Fixed budget amount, and whether an SMS gateway can be paid for (optional extension to R03) | Confirm with project client / course case material; do not assume a value. |
| TBD-2 | MediDesk technical interface, data format and exchange mechanism for R06 | Agree with UHC / university IT; distinguish prototype simulation from production integration. |
| TBD-3 | Opening hours, appointment types and durations; final values of BR2 (deadline) and BR3 (reminder lead time); consequences of late cancellations and no-shows | UHC / project team to decide. |
| TBD-4 | Interface languages and expected usage volumes / peak periods | Confirm with stakeholders; not specified in supplied case pages. |
| TBD-5 | Whether the university account service supplies all five roles, and who maintains the role list | Confirm with university IT. |
| TBD-6 | Final value of BR4 (inactivity period) | Confirm with university IT / security policy; 15 min is a draft proposal, not a case fact. |
| TBD-7 | Final stakeholder agreement on data visibility, especially counselling-related appointments and what reception may see of them | Validate with Data Protection Officer, reception, clinicians, and student representative. |

### Prototype limitations to disclose

Our prototype is a front-end demo only. It uses mock accounts, keeps its data in the browser, and simulates the university account service, MediDesk and the email/in-app channels.

- University login and MediDesk are simulated; nothing is sent to a real service. The MediDesk stub is a second record in the same browser, with a switch to simulate an outage.
- Role checks (R14), data limits (R05, R11, R12) and the permission to mark no-shows are enforced in the front-end code only; there is no backend authorization.
- Bookings are kept in the browser's `localStorage` and refresh in other tabs of the same browser within seconds. They are not synced between browsers or users, so concurrent booking by two real users (R07) cannot be shown.
- Conflicts that arise in MediDesk after a booking (R06 c) are not simulated; only the blocked slot and the outage case are.
- Reminders (R01) are scheduled while the page is open; a "send reminder now" button demonstrates them. Only email and in-app channels exist, and both are shown as local records.
- The no-show button skips the "after the start" check so that it can be shown on future demo slots.
- The inactivity time (R15) can be demonstrated with a "simulate idle time" button instead of waiting BR4.
- The schedule has three seeded days (tomorrow, the day after and one week later), four slots per day.

---

## Appendix D: Traceability Table

| Req | Feature | Type | Business goal | Case source | Prototype location |
|---|---|---|---|---|---|
| R01 | F1 – Send notification | FR | BG2 | Case problem statement: missed appointments | My bookings → "send reminder now" control; automatic timer while page is open |
| R02 | F1 – Send notification | NFR | BG2 | Case problem statement: missed appointments | Booking confirmation → Notifications inbox (timing shown) |
| R03 | F1 – Send notification | FR | BG2 | Case scope: appointment reminders; channel choice is not specified by case | My bookings → notification channel selector (email / in-app) |
| R04 | F2 – Dashboard | NFR | BG1, BG3 | Case problem statement: phone congestion and reception workload; current availability supports self-service | Staff and patient dashboards refresh after another tab changes a slot |
| R05 | F2 – Dashboard | FR | BG1, BG3 | Case scope: patient, reception and clinician views of slots; counselling is sensitive | Patient day-slot view; reception schedule; clinician schedule (physician, nurse, psychologist accounts) |
| R06 | F2 – Dashboard | FR | BG1 | Case scope and constraint: work with MediDesk | MediDesk-blocked slot; staff "MediDesk link" panel with outage switch and sync log |
| R07 | F3 – Book or cancel | FR | BG1, BG3 | Case scope: appointment booking and cancelling; one-booker and weekly rules are project rules | Patient day-slot view → book / cancel; weekly-limit refusal message |
| R08 | F3 – Book or cancel | FR | BG3 | Case scope: changing appointments | My bookings → "Change appointment" |
| R09 | F3 – Book or cancel | FR | BG2 | Case problem statement: no-shows; deadlines left to UHC | My bookings status list; staff "Mark no-show"; late-cancellation status |
| R10 | F4 – Own booking info | FR | BG4 | Case identifies patient data; confidentiality goal | My bookings and profile view |
| R11 | F4 – Own booking info | C | BG4 | Case constraint: identifiable health-related data | Patient day-slot and profile views hide other patients' details (UI only) |
| R12 | F4 – Own booking info | C | BG4 | Case constraint: identifiable health-related data | Reception and clinician schedules show name, university ID, slot (UI only) |
| R13 | F5 – Login by role | C | BG3, BG4 | Case constraint: patients use existing university accounts | Sign-in via simulated university account service; "Contact IT" message |
| R14 | F5 – Login by role | FR | BG4 | Case confidentiality goal; role-specific access | Role-specific navigation and views (front-end checks only) |
| R15 | F5 – Login by role | NFR | BG4 | Case confidentiality goal | "Simulate idle time" control → automatic log-out |
