# Replit.md

## Overview

This is a 2D runner game built with React, TypeScript, Express.js, and PostgreSQL. The application features a side-scrolling endless runner where players navigate through obstacles to achieve high scores. The frontend uses React with a custom game engine rendered on HTML5 Canvas, while the backend provides a REST API foundation for potential user management and score tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **UI Components**: Radix UI components with Tailwind CSS for consistent, accessible design
- **Game Engine**: Custom HTML5 Canvas-based game engine with:
  - Player movement and physics (jumping, lane switching)
  - Obstacle generation and collision detection
  - Score tracking and game state management
- **State Management**: Zustand stores for:
  - Game state (menu, playing, gameOver phases)
  - Audio management (background music, sound effects)
  - Score tracking
- **Build Tool**: Vite with TypeScript support and GLSL shader capabilities
- **Audio**: HTML5 Audio API for background music and sound effects

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Storage**: Dual-layer approach:
  - In-memory storage for development (MemStorage class)
  - PostgreSQL with Drizzle ORM for production
- **API Structure**: RESTful endpoints under `/api` prefix
- **Session Management**: Ready for connect-pg-simple session storage
- **Error Handling**: Centralized error middleware with structured responses

### Game Architecture
- **Canvas Rendering**: Direct 2D context manipulation for performance
- **Input System**: Keyboard event handling for player controls (WASD, arrow keys, space)
- **Physics**: Simple gravity and collision detection
- **Game Loop**: RequestAnimationFrame-based rendering loop
- **Lane System**: Three-lane movement system for strategic gameplay

### Data Storage
- **Development**: In-memory storage using Map data structures
- **Production**: PostgreSQL database with:
  - User management schema (username, password)
  - Drizzle ORM for type-safe database operations
  - Migration support via drizzle-kit

### Authentication & Authorization
- **User Schema**: Basic user model with username/password fields
- **Validation**: Zod schemas for input validation
- **Session Storage**: PostgreSQL-backed sessions (configured but not implemented)

## External Dependencies

### Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **drizzle-kit**: Database migration and schema management tools

### Frontend Libraries
- **React Ecosystem**: React 18, React DOM, React Query for data fetching
- **UI Framework**: Comprehensive Radix UI component library
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: Zustand with selector subscriptions
- **Validation**: Zod for schema validation
- **Utilities**: clsx and tailwind-merge for conditional styling

### Development Tools
- **Build Tools**: Vite, esbuild for production builds
- **TypeScript**: Full TypeScript support across client and server
- **Runtime**: tsx for TypeScript execution in development
- **Error Handling**: @replit/vite-plugin-runtime-error-modal for development

### Audio & Assets
- **Fonts**: @fontsource/inter for consistent typography
- **Audio Files**: Support for MP3, OGG, WAV formats
- **3D Assets**: Support for GLTF/GLB models (though not currently used in 2D game)
- **Shaders**: GLSL shader support via vite-plugin-glsl

### Server Dependencies
- **Web Framework**: Express.js with middleware for JSON/URL encoding
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development**: Vite middleware integration for hot module replacement