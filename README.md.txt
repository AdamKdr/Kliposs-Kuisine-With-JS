KLIPOSS’ KUISINE

A modern and interactive recipe website built with HTML, CSS, and JavaScript, featuring user authentication, role-based access (admin/user), and dynamic recipe handling — all on the frontend.

Features

Responsive homepage with featured recipes
Login system (admin & user roles)
Persistent authentication using localStorage
Logout functionality
Admin-only dashboard access
Dashboard statistics (recipes & ingredients)
Dynamic recipe cards generated with JavaScript
Internationalization-ready structure (data-i18n)
Clean and modern UI

Technologies Used
HTML5 – Page structure
CSS3 – Styling and layout
JavaScript (ES6) – Logic, DOM manipulation, authentication
LocalStorage – Client-side session persistence
No frameworks or libraries were used.

User Roles
Admin
Email: admin@app.com
Password: admin123
Access to:
Dashboard
Statistics
Admin-only features
User
Email: user@app.com
Password: user123
Access to:
Recipes
General content
No access to dashboard

How Authentication Works
User submits login form
Credentials are validated against a local user list
If valid:
User email and role are stored in localStorage
User is redirected to recipes.html
Navigation updates dynamically:
Shows welcome message
Displays logout button
Hides admin-only links for non-admins
Logout clears localStorage and redirects to login page