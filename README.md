# Healthcare Logistics & Supply Chain Management Tool

This is a React-based application for managing healthcare supply chains, including inventory tracking, shipment logistics, supplier oversight, and analytics. Designed for hospitals, clinics, and distributors to ensure efficient supply management during critical operations.

## Features

- **Dashboard**: Overview with interactive charts (inventory trends and shipment KPIs) using Recharts.
- **Inventory Management**: View, search, filter, and adjust stock levels with optimistic updates and low-stock alerts.
- **Shipment Management**: Create, track, and filter shipments (incoming/delivered) with validation and export options.
- **Suppliers Management**: Add, edit, and manage suppliers with search and export functionality.
- **Analytics**: Dedicated page for data visualization (stock trends, KPIs).
- **Authentication**: Simple login with protected routes (mock JWT).
- **UX Enhancements**: Responsive design, toasts for feedback, form validation, accessibility, and CSV exports.
- **Notifications**: Sidebar alerts for low stock and action confirmations.

## Tech Stack

- **Frontend**: React (hooks, functional components)
- **Routing**: React Router DOM
- **State Management**: Custom hooks (useAsync, useInventoryReducer)
- **Visualization**: Recharts
- **Utilities**: React Toastify, React CSV
- **Build Tool**: Compatible with Vite or Create React App
- **Styling**: Inline CSS with responsive design


## Installation & Setup

1. **Clone the Repository**:


2. **Install Dependencies**:
Required packages: `react-router-dom`, `react-toastify`, `recharts`, `react-csv`, `prop-types`.

3. **Run Locally**:
   Open `http://localhost:5176` in your browser. Log in with any username/password (mock auth).


## Usage

- **Login**: Enter credentials to access the app.
- **Navigate**: Use the sidebar for Dashboard, Inventory, Shipments, Suppliers, and Analytics.
- **Key Workflows**:
- Adjust inventory on the Dashboard or Inventory page.
- Create shipments via the form (with validation).
- Search/filter lists and export data to CSV.
- View charts for insights.
- **Testing**: Adjust quantities, create shipments, and check toasts/alerts.


## Project Structure

src/ ├── api/ │ └── mockApi.js # Mock API functions ├── components/ │ ├── AdminLayout.jsx # Layout with sidebar and nav │ ├── InventoryList.jsx # Inventory display with actions │ ├── ShipmentForm.jsx # Form for creating shipments │ ├── ShipmentsList.jsx # Shipment list with filters │ ├── Badge.jsx # Status badges │ ├── LoadingIndicator.jsx # Loading spinner │ └── ProtectedRoute.jsx # Auth guard ├── hooks/ │ ├── useAsync.js # Async operations hook │ └── useInventoryReducer.js # Inventory state management ├── pages/ │ ├── HealthcareSupplyDashboard.jsx # Main dashboard │ ├── InventoryPage.jsx # Inventory management │ ├── ShipmentsPage.jsx # Shipment management │ ├── SuppliersPage.jsx # Supplier management │ ├── AnalyticsPage.jsx # Charts and KPIs │ └── Login.jsx # Authentication page └── App.jsx # Root component with routing
