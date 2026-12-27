# ShareSphere – Software Engineering and Web Technology Project Notes

**Project title:** ShareSphere – Community Resource Sharing and Assistance Platform  
**Tagline:** Share More. Waste Less. Grow Together.  
**Project type:** Full-stack web application  
**Stack:** HTML, CSS, JavaScript, Node.js, Express.js, MySQL

> This document is a project-support artifact. The sprint plan below is a proposed plan, not a claim that those sprints were historically completed. Features should be demonstrated on the running build before being marked as verified in an academic submission.

## 1. Problem statement

Useful household, educational and community resources often remain unused while other people nearby need them. People also lack a single, organized place to ask for assistance, volunteer, and report local issues. ShareSphere provides a shared digital platform for these community interactions.

## 2. Objectives

- Enable members to offer and discover reusable resources.
- Let members request resources and manage the request lifecycle.
- Support help requests and offers between community members.
- Publish volunteer opportunities and accept applications.
- Allow community members to report local issues.
- Provide organization profiles, notifications and administrative moderation.
- Store application data in a relational MySQL database.

## 3. Stakeholders and user roles

- **Community member:** registers, signs in, shares resources, requests resources, asks for help, offers help, applies for volunteering and reports issues.
- **Resource provider:** manages resource listings and reviews incoming requests for their own resources.
- **Volunteer:** browses opportunities and submits applications.
- **Organization representative:** creates an organization profile and can publish opportunities as a signed-in member.
- **Administrator:** reviews content reports and manages account status. Admin access must be granted explicitly in the database by the project owner.
- **Development/maintenance team:** develops, tests, documents and maintains the application.

## 4. Functional requirements (FR)

| ID | Requirement |
|---|---|
| FR-01 | The system shall allow a visitor to register using name, email and password. |
| FR-02 | The system shall authenticate registered members and maintain a session. |
| FR-03 | The system shall allow a member to sign out. |
| FR-04 | The system shall allow a member to publish a resource with title, category, quantity, location and description. |
| FR-05 | The system shall display available resources with category illustrations and provider information. |
| FR-06 | The system shall allow a member to request another member's resource. |
| FR-07 | The system shall prevent a member from requesting their own resource. |
| FR-08 | The system shall show requests sent by the current member. |
| FR-09 | The system shall show requests received for resources owned by the current member. |
| FR-10 | The system shall allow a provider to approve or reject a pending resource request. |
| FR-11 | The system shall create notifications for resource request events and allow members to mark notifications as read. |
| FR-12 | The system shall allow members to post help requests and submit offers to help. |
| FR-13 | The system shall allow a help-request owner to accept or reject an offer. |
| FR-14 | The system shall allow members to publish volunteer opportunities and apply to them. |
| FR-15 | The system shall allow members to create organization profiles. |
| FR-16 | The system shall allow members to report community issues and view issue status. |
| FR-17 | The system shall allow members to submit content reports. |
| FR-18 | The system shall provide administrators with account-status and content-report management functions. |

## 5. Non-functional requirements (NFR)

- **Usability:** the main modules shall be reachable from one dashboard and use consistent navigation and labels.
- **Responsiveness:** pages shall adapt to desktop and mobile viewport widths.
- **Security:** passwords shall be stored as bcrypt hashes; protected API routes shall require a valid session; SQL statements shall use parameterized values.
- **Data integrity:** MySQL primary keys, foreign keys, unique constraints and enumerated statuses shall preserve relational consistency.
- **Maintainability:** frontend assets, route handlers, database schema and documentation shall be separated into folders.
- **Performance:** list views shall request only the data needed by their module; database connection pooling shall be used.
- **Reliability:** API errors shall return meaningful status codes and user-facing messages.
- **Portability:** the project shall run on a supported Node.js and MySQL environment after environment variables are configured.
- **Privacy:** the project shall not display stored password hashes or expose `.env` secrets.

## 6. Web application architecture

1. **Presentation layer:** HTML pages, CSS styles, JavaScript form handling and dashboard navigation in `public/`.
2. **Application layer:** Express server and REST-style route handlers in `server.js` and `routes/`.
3. **Data layer:** MySQL connection pool in `db.js` and relational schema in `database/schema.sql`.
4. **Session/authentication:** Express session middleware and bcrypt password verification.

## 7. Database entities

The schema creates these 11 tables: `users`, `organizations`, `resources`, `resource_requests`, `help_requests`, `help_offers`, `opportunities`, `applications`, `community_issues`, `notifications`, and `content_reports`.

Key relationships include: a user can create many resources; a resource can receive many resource requests; a help request can receive many help offers; an opportunity can receive many applications; a user can create many notifications and reports. Foreign keys are defined in `database/schema.sql`.

## 8. Proposed sprint plan

| Sprint | Proposed focus | Expected deliverables |
|---|---|---|
| Sprint 1 | Requirements and foundation | Problem statement, stakeholder list, FR/NFR, schema, project setup |
| Sprint 2 | Authentication and dashboard | Registration, login, session handling, logout, navigation |
| Sprint 3 | Resource sharing | Add/list resources, category visuals, resource requests |
| Sprint 4 | Request lifecycle | Received requests, approve/reject, My Requests, notifications |
| Sprint 5 | Community modules | Help board, help offers, opportunities, applications, issues |
| Sprint 6 | Organizations and moderation | Organization profiles, content reports, admin console |
| Sprint 7 | Integration and quality | Functional testing, responsive fixes, documentation and demo preparation |

## 9. Acceptance test checklist

| Test ID | Scenario | Expected result |
|---|---|---|
| TC-01 | Register with valid details | Account is created and user session starts |
| TC-02 | Register with an existing email | Duplicate account is rejected with a clear message |
| TC-03 | Login with valid credentials | User reaches the dashboard |
| TC-04 | Login with incorrect credentials | Login is rejected |
| TC-05 | Add a resource with valid quantity | Resource is stored and shown in listings |
| TC-06 | Browse available resources | Resource cards and category illustrations appear |
| TC-07 | Request another member's resource | Request is stored and provider is notified |
| TC-08 | Request own resource | Request is rejected |
| TC-09 | Provider approves/rejects a request | Request status changes and requester is notified |
| TC-10 | Open My Requests | Current member sees their own request statuses |
| TC-11 | Post help request and offer help | Help request and offer are stored |
| TC-12 | Publish opportunity and apply | Application is stored; duplicate application is prevented |
| TC-13 | Report a community issue | Issue is stored and visible in issue list |
| TC-14 | Mark notification as read | Notification read state changes |
| TC-15 | Open admin console as a non-admin | Access is denied |
| TC-16 | Open admin console as an admin | Admin can manage account status and content reports |

## 10. Demonstration sequence

1. Start MySQL and run the Node.js server.
2. Open `http://localhost:3000` and register or sign in.
3. Show the dashboard and its navigation.
4. Add a resource using one account.
5. Sign in as a second account in an Incognito window and request that resource.
6. Return to the provider account and approve/reject the request.
7. Show My Requests and Notifications in the requester account.
8. Demonstrate help, volunteering, organizations and issue reporting.
9. If admin functionality is part of the demonstration, use a designated test account with admin permission granted by the project owner.

## 11. Current implementation and verification notes

The uploaded starter project contained working authentication, resource listing/creation, resource requests, provider approval/rejection, notification endpoints and an 11-table schema. This packaged revision adds a consolidated dashboard, help, volunteer, issue, organization, admin workflows and resource illustrations. The added modules are implemented in source code but must still be run against the team's configured MySQL instance and tested with multiple accounts before being described as fully verified. Online deployment and production hardening are separate tasks.
