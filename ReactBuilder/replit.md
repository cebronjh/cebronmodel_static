# Financial Model Dashboard

## Overview

This is a React-based financial modeling dashboard application that allows users to create revenue projections with organic growth scenarios and acquisition modeling. The application features interactive charts for visualizing financial projections over multiple years, with support for adding strategic acquisitions that impact revenue growth trajectories.

The project uses a full-stack architecture with Express.js backend, React frontend with TypeScript, and PostgreSQL database integration through Drizzle ORM. It includes a comprehensive UI component library built with shadcn/ui and Radix UI primitives.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with CSS variables for theming and shadcn/ui component system
- **State Management**: React hooks (useState, useMemo) for local state, TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Charts**: Recharts library for financial data visualization (LineChart, BarChart)
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility

### Backend Architecture
- **Framework**: Express.js with TypeScript in ESM format
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: Hot reload with Vite integration for full-stack development experience

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL connection
- **In-Memory Fallback**: MemStorage class for development/testing without database

### Authentication and Authorization
- **Session-based**: Uses express-session with PostgreSQL store
- **User Model**: Basic user schema with username/password authentication
- **Storage Interface**: Abstracted storage interface (IStorage) for flexible user management

### Development and Build System
- **Build Tool**: Vite for frontend bundling with React plugin
- **Backend Build**: esbuild for server-side bundling to ESM format
- **Development**: Concurrent frontend and backend development with hot reload
- **TypeScript**: Strict TypeScript configuration with path aliases for clean imports

### Component Architecture
- **Design System**: shadcn/ui with "new-york" style variant
- **Theming**: CSS custom properties for light/dark mode support
- **Responsive**: Mobile-first responsive design with Tailwind breakpoints
- **Accessibility**: Radix UI primitives ensure WCAG compliance

## External Dependencies

### Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL connection for Neon Database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-kit**: Database schema management and migrations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **recharts**: Chart library for financial data visualization
- **wouter**: Lightweight client-side routing
- **date-fns**: Date manipulation and formatting utilities

### UI and Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styling
- **clsx**: Conditional className utility
- **cmdk**: Command palette component

### Development Tools
- **vite**: Frontend build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **tsx**: TypeScript execution for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds

### Form Handling and Validation
- **react-hook-form**: Form state management with performance optimization
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation