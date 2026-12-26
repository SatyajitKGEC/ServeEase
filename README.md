# ServeEase – Modular React Frontend

## Run
```bash
cd client
npm install
npm run dev
```

## Demo accounts (password for all: `demo123`)
- Admin: `admin@serveease.com`
- Customer: `customer@serveease.com`
- Technician: `technician@serveease.com`

## Structure
```text
src/
├── assets/              # Images, logos and static files
├── components/
│   ├── common/          # Brand, page header, status badge
│   ├── dashboard/       # Stat cards, booking table
│   └── services/        # Reusable service card
├── context/             # Authentication and shared application data
├── data/                # Demo accounts and initial data
├── layouts/             # Public and dashboard layouts
├── pages/
│   ├── auth/            # Login and registration
│   ├── public/          # Public homepage
│   └── dashboard/       # Role-specific dashboard pages
├── routes/              # Route configuration and protected routes
├── styles/              # Global CSS
├── utils/               # Role navigation helpers
├── App.jsx
└── main.jsx
```

### Where to edit
- Demo credentials: `src/data/demoAccounts.js`
- Initial services/users/bookings: `src/data/initialData.js`
- Login/logout: `src/context/AuthContext.jsx`
- Shared bookings/services/users: `src/context/AppDataContext.jsx`
- Dashboard menu: `src/utils/rolePaths.js`
- Individual screens: `src/pages/`
- Shared visual elements: `src/components/`
- Styling: `src/styles/global.css`

This is a frontend demo. Data is held in React state/localStorage; there is no Express/MongoDB integration yet. Production authentication, password hashing, server-side role/ownership checks and persistent storage must be implemented in the backend.


## Role-based folder structure

The app is separated into three role workspaces and route groups:
- `/admin` — platform administration, provider approvals, users, services, bookings and feedback.
- `/provider` — provider dashboard, job requests, own services, availability and reviews. The demo account label may display as Technician; this is the service-provider role.
- `/customer` — service discovery, own bookings, reviews and profile.

Role-specific page modules live in `src/pages/admin`, `src/pages/provider`, and `src/pages/customer`. Role-specific component folders are in `src/components/admin`, `src/components/provider`, and `src/components/customer`. Layout wrappers live in `src/layouts`. Route access is checked by `src/routes/RoleRoute.jsx`.

This remains a frontend demonstration using React state/localStorage. Role checks in the frontend are for navigation/demo only; production authorization, provider approval, booking ownership and job assignment must also be enforced by the backend.
