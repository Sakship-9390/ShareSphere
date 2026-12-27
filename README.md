# ShareSphere – Community Resource Sharing and Assistance Platform

**Tagline:** Share More. Waste Less. Grow Together.

ShareSphere is a full-stack web application that connects community members who want to share useful resources, request assistance, volunteer, and report local issues.

## One link to open the complete website

After starting the server, open **http://localhost:3000**. The root address redirects to the login page when signed out and to the dashboard when signed in. Registration, resources, requests, help, volunteering, organizations, notifications and administration are navigated from the website dashboard.

## Technology stack

- Frontend: HTML5, CSS3, JavaScript (Fetch API and responsive dashboard)
- Backend: Node.js and Express
- Database: MySQL with `mysql2`
- Authentication: Express sessions and bcrypt password hashing
- Version control: Git / GitHub

## Included modules

1. User registration, login, session validation and logout
2. Resource sharing: add, browse and view personal listings
3. Resource requests: request items, prevent self-requests, view sent/received requests, approve/reject
4. Notifications: request and status notifications, mark as read
5. Community help board: post help requests and offer/accept/reject help
6. Volunteer opportunities: publish opportunities and submit applications
7. Community issue reporting and status tracking
8. Organization profiles
9. Admin console: account status management and content report review (admin access only)
10. Responsive dashboard and locally stored category illustrations for resource cards

## Requirements

- Node.js LTS and npm
- MySQL Server and MySQL Workbench
- VS Code (recommended)

## Setup on Windows

1. Extract `ShareSphere_Complete_Project.zip`.
2. Open the extracted `ShareSphere` folder in VS Code (the folder containing `server.js`).
3. Open MySQL Workbench and connect to your local MySQL server.
4. Open `database/schema.sql` in Workbench and execute it. It creates the `sharesphere` database and its 11 tables.
5. Copy `.env.example` and rename the copy to `.env`.
6. Edit `.env` with your own MySQL password and connection settings. Example for the previously configured local instance:

   ```env
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=YOUR_MYSQL_PASSWORD
   DB_NAME=sharesphere
   DB_PORT=3307
   PORT=3000
   SESSION_SECRET=use_a_long_random_secret
   ```

7. In the VS Code terminal run:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

8. Open the single website address printed in the terminal: `http://localhost:3000`.

Keep the terminal running while using the website. If PowerShell blocks `npm`, use `npm.cmd` as shown.

## Database tables

`users`, `organizations`, `resources`, `resource_requests`, `help_requests`, `help_offers`, `opportunities`, `applications`, `community_issues`, `notifications`, `content_reports`.

## Administrator access

For local academic demonstration, register a normal account first. Then, using MySQL Workbench, grant administrator access to that account explicitly:

```sql
USE sharesphere;
UPDATE users SET is_admin = TRUE WHERE email = 'your_registered_email@example.com';
```

Sign out and sign back in. The Admin console appears in the dashboard navigation. Do not grant admin access to untrusted accounts.

## Useful verification

- Open `http://localhost:3000/api/test` to check backend/database connectivity.
- Run `npm.cmd run check` to perform JavaScript syntax checks.
- Use two separate browser profiles (normal Chrome and Incognito) to test requester and provider flows.

## Security and configuration notes

- `.env` is intentionally excluded from the ZIP and Git using `.gitignore`. Never upload it or share your real database password.
- Passwords are stored as bcrypt hashes and cannot be recovered as plaintext.
- This is a local development / academic project setup. Before public deployment, configure HTTPS, a persistent MySQL-backed session store, secure cookies, rate limiting, CSRF protection, production secrets, backups and deployment environment variables.
- Resource category illustrations are bundled under `public/images`, so they do not require external image hosting.

## Project structure

```text
ShareSphere/
├── database/schema.sql
├── routes/
│   ├── auth.js
│   ├── resources.js
│   ├── resourceRequests.js
│   ├── notifications.js
│   └── community.js
├── public/
│   ├── css/style.css
│   ├── js/ (authentication and dashboard logic)
│   ├── images/ (resource category illustrations)
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
├── .env.example
├── .gitignore
├── db.js
├── server.js
├── package.json
└── README.md
```
