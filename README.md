# ClinicBook prototype

Online appointment booking for the University Health Center.

This folder’s prototype demonstrates **R01–R15** from `ClinicBook – Requirements R01–R15.xlsx`. The SRS is the other team members’ deliverable.

## Prototype author

| Full name | Student ID | GitHub username |
| --- | --- | --- |
| Abdelrahman Hamdy | 10005705 | Abdelrahman299508 |
| Abdallah Mahmoud | 16005009 | AbdallahMahmoud2006|
## Run

Open `M1/prototype/index.html` in Chrome, Edge, Firefox, or Safari. No install.

If the browser blocks a local script, run this in `M1/prototype`:

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Demonstration accounts

Password for every account: `clinicbook`

| Member | Role | Email |
| --- | --- | --- |
| Enrolled student | Client | student@uhc.demo |
| University employee | Client | employee@uhc.demo |
| Ms. Jana Novak | Staff | jana.novak@uhc.demo |

The university employee already holds one slot this week, so the one-slot limit and a booked slot are visible immediately. Email codes and the 15-minute message are simulated on screen.

## Demonstration script

| Step | Do this | Requirement |
| --- | --- | --- |
| 1 | Choose Enrolled student. Enter a wrong password five times. | R14. A screen appears: contact the IT department (Mr. Felix Wagner). |
| 2 | Return to sign-in. Fill the demo password, continue, and enter the code shown in the email. | R15. A code is required. R13. The banner shows the sign-in time against a 2-minute limit. |
| 3 | On Day slots, look at today. | R06. Free and booked slots are both listed. The 10:00 slot is booked and does not name the employee (R11, R07). |
| 4 | Book a free slot. | R08. The banner shows the time against 2 minutes. R02. The notification is under 3 seconds. R03. It uses the preferred channel (Email for the student). R07. That slot is now booked. |
| 5 | Open Day slots and try another day. | R09. The other free slots say “One slot per week”. |
| 6 | Open My information. | R10. Name, role, email, university ID, and the booking. Change the channel to SMS. |
| 7 | Press “Receive the 15-minute message”. | R01. The message is only for that client’s own session, on the preferred channel. |
| 8 | Sign out. Sign in as the university employee (password, then a new email code). Open My information, then Day slots. | R15 again. R11. The employee’s page has their own details only. The student’s slot is “Booked” with no name. R09. The employee already has one slot, so they cannot book a second. |
| 9 | Cancel the employee’s slot. | R04. The dashboard marks it free and shows an update time under 3 seconds. R08. Cancelling is inside 2 minutes. |
| 10 | Sign out. Sign in as Ms. Jana Novak. | R05. The dashboard lists every slot and the client name. R12. The columns are only slot, status, and client name. Sign out and sign in again to see that a new email code is required (R15). |
