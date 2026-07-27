# AeroVision

AeroVision is a modern **Aircraft Fleet Dashboard** built with **React**,
**TypeScript**, and **Tailwind CSS**. The application demonstrates how
to build professional, responsive user interfaces using reusable React
components and strongly typed data models.

The project showcases aircraft information from Airbus and Boeing,
interactive dashboard statistics, aerospace news, and a modern landing
page featuring a cinematic hero section.

---

# Project Preview

AeroVision includes the following sections:

- Responsive Navigation Header
- Hero Section with Autoplay Background Video
- Fleet Statistics Dashboard
- Aircraft Manufacturer Comparison
- Featured Aircraft Fleet
- Engineering News
- Professional Footer

---

# Features

- Built with React and TypeScript
- Modern component-based architecture
- Responsive design using Tailwind CSS
- Reusable React components
- Strongly typed datasets
- Dynamic rendering with `.map()`
- Professional dashboard layout
- Modern UI and UX
- Mobile-friendly interface

---

# Technologies

- React
- TypeScript
- Vite
- Tailwind CSS

---

# Learning Objectives

Students will practice:

- React Functional Components
- JSX
- Component Composition
- TypeScript Interfaces
- Props
- Rendering Lists with `.map()`
- Responsive Design
- Tailwind CSS Utility Classes
- CSS Grid
- Flexbox
- Modern UI Development
- Project Organization

---

# Components

## Header

- Responsive navigation bar
- Logo
- Navigation menu
- Search bar
- Notification button
- User profile

---

## Hero

- Full-screen hero section
- Autoplay YouTube background video
- Dark overlay
- Responsive typography
- Call-to-action buttons

---

## Statistics

Displays dashboard metrics using reusable
`StatisticCard` components.

Examples include:

- Aircraft
- Airlines
- Countries
- Orders
- Flight Hours
- Airports
- Daily Flights
- Routes

---

## Aircraft Comparison

Compares Airbus and Boeing through two
responsive information cards.

Each card includes:

- Country
- Founded Year
- Popular Aircraft
- Headquarters
- Employees
- Call-to-action button

---

## Fleet

Displays aircraft cards dynamically from the
TypeScript dataset.

Each aircraft card contains:

- Aircraft image
- Manufacturer
- Passenger capacity
- Flight range
- Cruise speed
- Action button

---

## Engineering News

Displays aerospace articles using reusable
`NewsCard` components.

---

## Footer

Professional multi-column footer containing:

- Company Information
- Navigation Links
- Resources
- Contact Information
- Copyright

---

# Data Organization

The application separates data from the user
interface.

```text
data/

aircraft.ts

news.ts
```

Each dataset uses TypeScript interfaces to ensure
type safety throughout the application.

---

# Installation

Clone the repository:

```bash
git clone https://github.com/primetek-africa/react-aero-vision 
```

Navigate into the project:

```bash
cd aero-vision
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

# Build for Production

```bash
npm run build
```

---

# Learning Outcomes

After completing this project, students will be able
to:

- Build React applications using reusable components
- Create strongly typed TypeScript interfaces
- Organize React projects professionally
- Render dynamic data using `.map()`
- Design responsive layouts with Tailwind CSS
- Build modern dashboard interfaces
- Apply component-based architecture
- Develop scalable frontend applications

---

# Future Improvements

Possible enhancements include:

- React Router
- Dark Mode
- Aircraft Details Page
- Search Functionality
- Aircraft Filtering
- REST API Integration
- Favorite Aircraft
- Pagination
- Charts and Analytics
- Authentication
- Backend Integration

---

# License

This project is intended for educational purposes as
part of learning **React**, **TypeScript**, and
**Tailwind CSS**.