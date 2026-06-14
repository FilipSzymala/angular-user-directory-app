# User Directory App

A modern, responsive User Directory application built with **Angular 21**. This application displays a list of users and allows you to view their detailed information, such as contact details, address, and company information.

## Features

- **User List**: View a comprehensive list of users.
- **User Details**: See detailed information for each user (Address, Company, Contact info).
- **Modern UI**: Styled with **Tailwind CSS** and **Angular Material** for a responsive, clean, and accessible user interface.
- **Testing**: Unit tests configured with **Vitest**.

## Tech Stack

- [Angular](https://angular.dev/) (v21)
- [Tailwind CSS](https://tailwindcss.com/) (v4)
- [Angular Material](https://material.angular.io/)
- [Vitest](https://vitest.dev/)
- TypeScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Navigate into the project directory (if not already there):
   ```bash
   cd user-directory-app
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the development server to see the app in action:

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build

Run `npm run build` or `ng build` to build the project for production. The build artifacts will be stored in the `dist/` directory.

### Running Tests

Run `npm test` or `ng test` to execute the unit tests via Vitest.

## Project Structure Highlights

- `src/app/users/user.model.ts`: Defines the `User` interface structure, matching standard user data structures (including `Address` and `Company`).
- `src/app/users/user-list-component/`: Displays the main directory list of users.
- `src/app/users/user-detail-component/`: Displays the comprehensive detailed view for a selected user.
- `src/app/users/service/`: Contains services handling data fetching and state management for user data.
