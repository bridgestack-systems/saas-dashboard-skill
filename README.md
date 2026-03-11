# SaaS Dashboard MVP

A multi-tenant SaaS dashboard built with React 18, TypeScript, Tailwind CSS, and Recharts.

## Screenshot Description

The application features:
- **Login Page**: Dark gradient background with a card showing 3 workspace options (Apex Solutions, Bloom Retail, Crest Finance). Clicking a workspace reveals a login form with demo credential quick-fill buttons.
- **Dashboard**: KPI cards showing revenue, active customers, orders, and avg. order value with growth indicators. Below are an area revenue chart, order status pie chart, monthly orders bar chart, and a recent orders list.
- **Customer Management**: Sortable/searchable table with avatar initials, status badges, and inline edit/delete actions (with confirmation). A modal form handles add/edit with validation.
- **Order Management**: Status-filter tabs, expandable order cards with a timeline tracker, and status update buttons for admins/managers.
- **User Profile**: Avatar card, info grid, role/permissions display, and a dark mode toggle.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + TypeScript | UI framework |
| Vite | Build tooling |
| Tailwind CSS | Utility-first styling |
| Recharts | Data visualization |
| React Router v6 | Client-side routing |
| LocalStorage | Data persistence |
| Lucide React | Icon library |

## Setup

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Demo Credentials

### Apex Solutions (Technology)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@apex.com | admin123 |
| Manager | manager@apex.com | manager123 |
| User | user@apex.com | user123 |

### Bloom Retail (E-Commerce)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bloom.com | admin123 |
| Manager | manager@bloom.com | manager123 |

### Crest Finance (Finance)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@crest.com | admin123 |
| User | user@crest.com | user123 |

## Features

### Multi-Tenant Architecture
- Each tenant (company) has isolated data stored in separate localStorage keys
- Tenant-specific branding (primary color, logo, industry)
- Switching tenants shows completely different data sets

### Role-Based Access Control
- **Admin**: Full CRUD on customers, order status updates, all views
- **Manager**: Edit customers and update order statuses
- **User**: Read-only access to all data

### Dashboard
- Revenue overview (area chart, 8-month trend)
- Order status distribution (donut/pie chart)
- Monthly order volume (bar chart)
- KPI cards with month-over-month growth indicators
- Recent orders list

### Customer Management
- Add, edit, delete customers
- Search and sort by any column
- Delete confirmation (click trash → confirm/cancel)
- Form validation with inline error messages

### Order Management
- Filter by status (pending, processing, shipped, delivered, cancelled)
- Expandable order cards with visual timeline
- One-click status transitions (follows logical flow)

### UI/UX
- Light / dark mode toggle (persisted)
- Fully responsive (mobile, tablet, desktop)
- Loading states on async operations
- Smooth transitions and hover states

## File Structure

```
src/
├── components/
│   ├── Login.tsx              # Tenant selection + auth form
│   ├── Layout.tsx             # Sidebar, header, outlet
│   ├── Dashboard.tsx          # KPIs + charts
│   ├── CustomerManagement.tsx # CRUD table + modal
│   ├── OrderManagement.tsx    # Order list + status tracker
│   └── UserProfile.tsx        # Profile + preferences
├── contexts/
│   ├── AuthContext.tsx        # Login/logout, session persistence
│   └── TenantContext.tsx      # Theme management
├── utils/
│   ├── mockData.ts            # All seed data (tenants, users, customers, orders)
│   └── storage.ts             # LocalStorage CRUD helpers
├── types/
│   └── index.ts               # TypeScript interfaces
├── App.tsx                    # Router, route guards
├── main.tsx                   # Entry point
└── index.css                  # Tailwind base + global styles
```
