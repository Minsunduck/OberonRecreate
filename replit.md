# Overview

This is a modern full-stack web application built with React, TypeScript, and Express.js that presents a creative designer/illustrator portfolio website called "OBRN". The application features a Korean-inspired design system with modern typography, smooth animations using GSAP, and a comprehensive portfolio showcase with various sections including hero, experience, portfolio gallery, skills, clients, and contact information.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side application is built with React and TypeScript using a component-based architecture. Key architectural decisions include:

- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: Extensive use of shadcn/ui components with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **Animations**: GSAP (GreenSock) with ScrollTrigger for sophisticated animations and interactions

The application uses a custom design system with Korean fonts (Paperlogy and SUITE Variable) and a vibrant color palette focused on creative presentation.

## Backend Architecture

The server-side follows a minimal Express.js architecture with:

- **Server Framework**: Express.js with TypeScript support
- **Development Setup**: Hot module replacement with Vite integration
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) that can be extended for database integration
- **API Structure**: RESTful API endpoints with /api prefix routing

The backend is designed to be database-agnostic with a clear separation of concerns through the storage interface pattern.

## Database Design

The application includes Drizzle ORM configuration for PostgreSQL with:

- **Schema Management**: Centralized schema definitions in shared/schema.ts
- **User Management**: Basic user table with UUID primary keys and unique usernames
- **Migration Support**: Drizzle Kit for database migrations and schema changes

The database layer is prepared for PostgreSQL but currently uses in-memory storage for development.

## Component Structure

The frontend follows a well-organized component structure:

- **Page Components**: Main route components (Home, NotFound)
- **Section Components**: Modular sections for different parts of the portfolio
- **UI Components**: Comprehensive shadcn/ui component library
- **Shared Utilities**: Common functions and configurations

# External Dependencies

## Core Technologies

- **React 18+**: Frontend framework with modern hooks and concurrent features
- **TypeScript**: Type safety across the entire application
- **Express.js**: Backend web framework for API and static file serving
- **Node.js**: Runtime environment with ES modules support

## UI and Styling

- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **shadcn/ui**: High-quality component library built on Radix UI
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library for consistent iconography
- **Korean Fonts**: Paperlogy and SUITE Variable from external CDNs

## Database and ORM

- **Drizzle ORM**: Type-safe SQL toolkit for database operations
- **PostgreSQL**: Primary database (configured via Neon serverless)
- **Zod**: Runtime type validation for API schemas

## Animation and Interaction

- **GSAP**: Professional animation library with ScrollTrigger plugin
- **Embla Carousel**: Touch-friendly carousel component

## Development Tools

- **Vite**: Build tool with fast HMR and optimized production builds
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Wouter**: Lightweight router for single-page application navigation

## External Services

The application is configured to work with:
- **Neon Database**: Serverless PostgreSQL hosting
- **Replit**: Development environment integration with custom plugins
- **CDN Services**: For Korean font loading (cdn.jsdelivr.net)

The architecture supports easy integration of additional services like authentication providers, content management systems, or analytics platforms through its modular design approach.