# Code Documentation: User Management System

This document provides a comprehensive explanation of each code file in the User Management System, designed for students learning Next.js, React, TypeScript, and full-stack development.

## 🚀 Getting Started

### Prerequisites
Before diving into the code, make sure you have:

1. **Node.js** (version 18 or higher)
2. **PostgreSQL** database server
3. **npm** or **yarn** package manager

### Installing PostgreSQL

#### **Windows:**
1. **Download PostgreSQL:**
   - **Option 1 (Recommended):** Go to [https://www.enterprisedb.com/downloads/postgres-postgresql-downloads](https://www.enterprisedb.com/downloads/postgres-postgresql-downloads)
     - Choose your Windows version (x86-64 or x86-32)
     - Download the latest PostgreSQL version (e.g., 17.6, 16.10, or 15.14)
   - **Option 2:** Go to [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/)
     - Click "Download the installer"
     - Choose the latest version (e.g., PostgreSQL 16.x)

2. **Install PostgreSQL:**
   - Run the downloaded installer
   - Choose installation directory (default is fine)
   - **Important:** Remember the password you set for the `postgres` user
   - Keep default port (5432)
   - Complete the installation

3. **Verify Installation:**
   - Open Command Prompt or PowerShell
   - Run: `psql --version`
   - You should see PostgreSQL version information

#### **macOS:**
1. **Using Homebrew (Recommended):**
   ```bash
   brew install postgresql@16
   brew services start postgresql@16
   ```

2. **Or Download Installer:**
   - Go to [https://www.postgresql.org/download/macosx/](https://www.postgresql.org/download/macosx/)
   - Download and install PostgreSQL

#### **Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### **Create Database:**
After installing PostgreSQL, create the database:

1. **Open PostgreSQL Command Line:**
   - **Windows:** Search for "SQL Shell (psql)" in Start menu
   - **macOS/Linux:** Open terminal and run: `psql -U postgres`

2. **Create Database:**
   ```sql
   CREATE DATABASE user_management;
   ```

3. **Verify Database:**
   ```sql
   \l
   ```
   You should see `user_management` in the list.

4. **Exit PostgreSQL:**
   ```sql
   \q
   ```

## Table of Contents

1. [Project Structure Overview](#project-structure-overview)
2. [Frontend Files](#frontend-files)
   - [src/app/page.tsx](#srcapppagetsx)
   - [src/app/layout.tsx](#srcapplayouttsx)
   - [src/app/globals.css](#srcappglobalscss)
3. [Backend API Files](#backend-api-files)
   - [src/app/api/users/route.ts](#srcappapiusersroutets)
   - [src/app/api/users/[id]/route.ts](#srcappapiusersidroutets)
4. [Database & Configuration Files](#database--configuration-files)
   - [src/lib/prisma.ts](#srclibprismats)
   - [prisma/schema.prisma](#prismaschemaprisma)
5. [Configuration Files](#configuration-files)
   - [package.json](#packagejson)
   - [next.config.ts](#nextconfigts)
   - [tsconfig.json](#tsconfigjson)
   - [.env](#env)

---

## Project Structure Overview

```
my-next-js-lesson/
├── src/
│   ├── app/                    # Next.js 13+ App Router
│   │   ├── api/               # API Routes (Backend)
│   │   │   └── users/
│   │   │       ├── route.ts   # GET/POST all users
│   │   │       └── [id]/
│   │   │           └── route.ts # PUT/DELETE specific user
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout component
│   │   └── page.tsx           # Main application page
│   └── lib/
│       └── prisma.ts          # Database client configuration
├── prisma/
│   └── schema.prisma          # Database schema definition
├── public/                    # Static assets
├── .env                       # Environment variables
├── package.json               # Dependencies and scripts
├── next.config.ts             # Next.js configuration
└── tsconfig.json              # TypeScript configuration
```

---

## Frontend Files

### src/app/page.tsx

**Purpose**: Main application component that renders the user interface

**Key Concepts**:
- React functional component with hooks
- Client-side form handling with React Hook Form
- State management with useState
- API integration with fetch
- SweetAlert2 for user confirmations
- Tailwind CSS for styling

**Code Structure**:

```typescript
'use client'  // Marks this as a client component

// Imports
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import toast, { Toaster } from 'react-hot-toast'
import { Edit, Trash2, Save, X, User, Calendar, Clock } from 'lucide-react'
import Swal from 'sweetalert2'

// TypeScript interfaces for type safety
interface User {
  id: string
  firstname: string
  lastname: string
  dateOfBirth: string
  age: number
  createdAt: string
}

interface FormData {
  firstname: string
  lastname: string
  dateOfBirth: string
  age: string
}

// Main component
export default function Home() {
  // State management
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [fetchError, setFetchError] = useState('')
  const [fetchingUsers, setFetchingUsers] = useState(false)
  const [editingUser, setEditingUser] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<User>>({})

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>()

  // Lifecycle effect
  useEffect(() => {
    fetchUsers()
  }, [])

  // Functions...
}
```

**Key Functions**:

1. **fetchUsers()**: Fetches all users from the API
2. **onSubmit()**: Handles form submission for creating new users
3. **calculateAge()**: Calculates age from date of birth
4. **handleEdit()**: Enters edit mode for a user
5. **handleSaveEdit()**: Saves edited user data
6. **handleDelete()**: Deletes a user with confirmation
7. **showMessage()**: Shows toast notifications

**Learning Points**:
- **React Hooks**: useState, useEffect for state management
- **Form Handling**: React Hook Form for form validation and submission
- **API Integration**: Fetch API for backend communication
- **Error Handling**: Try-catch blocks and user-friendly error messages
- **Conditional Rendering**: Different UI states based on data
- **TypeScript**: Type safety with interfaces and generics

---

### src/app/layout.tsx

**Purpose**: Root layout component that wraps all pages

**Code Structure**:

```typescript
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'User Management System',
  description: 'A Next.js application for managing user information',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

**Learning Points**:
- **Next.js App Router**: Layout structure in Next.js 13+
- **Metadata API**: SEO and page metadata
- **TypeScript**: Type definitions for props
- **HTML Structure**: Basic HTML document structure

---

### src/app/globals.css

**Purpose**: Global CSS styles and Tailwind CSS imports

**Code Structure**:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Learning Points**:
- **Tailwind CSS**: Utility-first CSS framework
- **CSS Imports**: How to import CSS in Next.js
- **Global Styles**: Applying styles across the entire application

---

## Backend API Files

### src/app/api/users/route.ts

**Purpose**: API endpoints for handling all users (GET and POST)

**Key Concepts**:
- Next.js API Routes
- HTTP method handling
- Database operations with Prisma
- Error handling and validation
- JSON response formatting

**Code Structure**:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// POST endpoint - Create new user
export async function POST(request: NextRequest) {
  try {
    // 1. Parse request body
    const body = await request.json()
    const { firstname, lastname, dateOfBirth, age } = body

    // 2. Validate required fields
    if (!firstname || !lastname || !dateOfBirth || !age) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // 3. Create user in database
    const user = await prisma.user.create({
      data: {
        firstname,
        lastname,
        dateOfBirth: new Date(dateOfBirth),
        age: parseInt(age),
      },
    })

    // 4. Return success response
    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    // 5. Handle errors
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

// GET endpoint - Retrieve all users
export async function GET() {
  try {
    // 1. Fetch all users from database
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    // 2. Return users array
    return NextResponse.json(users)
  } catch (error) {
    // 3. Handle errors
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
```

**Learning Points**:
- **HTTP Methods**: GET and POST request handling
- **Request Processing**: Parsing JSON request bodies
- **Validation**: Server-side input validation
- **Database Operations**: Using Prisma ORM
- **Error Handling**: Try-catch blocks and proper error responses
- **HTTP Status Codes**: 200, 201, 400, 500 status codes
- **Response Formatting**: JSON responses with proper structure

---

### src/app/api/users/[id]/route.ts

**Purpose**: API endpoints for handling individual users (PUT and DELETE)

**Key Concepts**:
- Dynamic API routes with parameters
- Next.js 15 async params handling
- Database operations for specific records
- HTTP method handling

**Code Structure**:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// PUT endpoint - Update specific user
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // Next.js 15 async params
) {
  try {
    // 1. Await params to get user ID
    const { id } = await params
    
    // 2. Parse request body
    const body = await request.json()
    const { firstname, lastname, dateOfBirth, age } = body

    // 3. Validate required fields
    if (!firstname || !lastname || !dateOfBirth || !age) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // 4. Update user in database
    const user = await prisma.user.update({
      where: { id },
      data: {
        firstname,
        lastname,
        dateOfBirth: new Date(dateOfBirth),
        age: parseInt(age),
      },
    })

    // 5. Return updated user
    return NextResponse.json(user)
  } catch (error) {
    // 6. Handle errors
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    )
  }
}

// DELETE endpoint - Delete specific user
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Await params to get user ID
    const { id } = await params
    
    // 2. Delete user from database
    await prisma.user.delete({
      where: { id },
    })

    // 3. Return success message
    return NextResponse.json({ message: 'User deleted successfully' })
  } catch (error) {
    // 4. Handle errors
    console.error('Error deleting user:', error)
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    )
  }
}
```

**Learning Points**:
- **Dynamic Routes**: `[id]` parameter handling
- **Async Params**: Next.js 15 requirement for awaiting params
- **CRUD Operations**: Update and Delete operations
- **Database Queries**: Prisma where clauses and data updates
- **Error Handling**: Proper error responses for database operations

---

## Database & Configuration Files

### src/lib/prisma.ts

**Purpose**: Prisma client configuration and singleton pattern

**Key Concepts**:
- Database client setup
- Singleton pattern for development
- Next.js hot reload optimization
- TypeScript configuration

**Code Structure**:

```typescript
import { PrismaClient } from '@prisma/client'

// Type definition for global Prisma instance
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Create or reuse Prisma client instance
export const prisma = globalForPrisma.prisma ?? new PrismaClient()

// In development, store instance globally to prevent multiple instances
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

**Learning Points**:
- **Singleton Pattern**: Ensuring only one database connection
- **Global Variables**: Using globalThis for development optimization
- **Environment Detection**: Different behavior for development vs production
- **TypeScript**: Type assertions and unknown types
- **Database Connections**: Managing database client instances

---

### prisma/schema.prisma

**Purpose**: Database schema definition using Prisma schema language

**Key Concepts**:
- Database schema design
- Prisma schema syntax
- Field types and attributes
- Table relationships
- Database configuration

**Code Structure**:

```prisma
// Prisma generator configuration
generator client {
  provider = "prisma-client-js"
}

// Database connection configuration
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// User model definition
model User {
  id          String   @id @default(cuid())    // Primary key with CUID
  firstname   String                           // Required string field
  lastname    String                           // Required string field
  dateOfBirth DateTime                         // Date/time field
  age         Int                              // Integer field
  createdAt   DateTime @default(now())         // Auto-generated timestamp
  updatedAt   DateTime @updatedAt              // Auto-updated timestamp

  @@map("users")                              // Map to specific table name
}
```

**Field Attributes Explained**:

- **@id**: Marks the field as the primary key
- **@default(cuid())**: Generates a unique ID using CUID algorithm
- **@default(now())**: Sets current timestamp when record is created
- **@updatedAt**: Automatically updates timestamp when record is modified
- **@@map("users")**: Maps the model to a specific table name in the database

**Learning Points**:
- **Database Design**: Table structure and field types
- **Prisma Schema**: Declarative database schema definition
- **Field Types**: String, Int, DateTime data types
- **Field Attributes**: Primary keys, defaults, and auto-updates
- **Environment Variables**: Using env() for database connection
- **Table Mapping**: Custom table names with @@map

---

## Configuration Files

### package.json

**Purpose**: Project configuration, dependencies, and scripts

**Key Sections**:

```json
{
  "name": "my-next-js-lesson",
  "version": "0.1.0",
  "private": true,
  
  "scripts": {
    "dev": "cross-env DATABASE_URL=postgresql://postgres:730Leo@localhost:5432/user_management?schema=public next dev --turbopack",
    "dev:windows": "set DATABASE_URL=postgresql://postgres:730Leo@localhost:5432/user_management?schema=public && next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  
  "dependencies": {
    "@prisma/client": "^6.14.0",
    "@types/pg": "^8.15.5",
    "next": "15.4.6",
    "pg": "^8.16.3",
    "prisma": "^6.14.0",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "react-hook-form": "^7.62.0",
    "react-hot-toast": "^2.4.1",
    "sweetalert2": "^11.10.5",
    "lucide-react": "^0.344.0"
  },
  
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "cross-env": "^7.0.3",
    "eslint": "^9",
    "eslint-config-next": "15.4.6",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

**Learning Points**:
- **Project Metadata**: Name, version, and privacy settings
- **Scripts**: NPM scripts for development, building, and deployment
- **Dependencies**: Runtime dependencies required by the application
- **DevDependencies**: Development-only dependencies
- **Cross-Platform**: Using cross-env for environment variables

---

### next.config.ts

**Purpose**: Next.js framework configuration

**Code Structure**:

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Configuration options
}

export default nextConfig
```

**Learning Points**:
- **Next.js Configuration**: Framework-specific settings
- **TypeScript**: Type definitions for configuration
- **Module Exports**: ES6 module syntax

---

### tsconfig.json

**Purpose**: TypeScript compiler configuration

**Code Structure**:

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Learning Points**:
- **TypeScript Configuration**: Compiler options and settings
- **Path Mapping**: @/* alias for src directory
- **Module Resolution**: How TypeScript finds and resolves modules
- **Strict Mode**: Type safety and error checking
- **JSX Support**: React JSX compilation settings

---

### .env

**Purpose**: Environment variables for configuration

**Code Structure**:

```env
DATABASE_URL=postgresql://postgres:730Leo@localhost:5432/user_management?schema=public
```

**Learning Points**:
- **Environment Variables**: Configuration outside of code
- **Database Connection**: Connection string format
- **Security**: Keeping sensitive data out of version control
- **Platform Differences**: Environment variable handling across platforms

---

## Key Learning Concepts

### 1. **Full-Stack Architecture**
- **Frontend**: React components with TypeScript
- **Backend**: Next.js API routes
- **Database**: PostgreSQL with Prisma ORM
- **Communication**: HTTP requests between frontend and backend

### 2. **Modern React Patterns**
- **Functional Components**: Using hooks instead of class components
- **State Management**: useState and useEffect hooks
- **Form Handling**: React Hook Form for complex forms
- **TypeScript**: Type safety throughout the application

### 3. **Next.js App Router**
- **File-based Routing**: Routes based on file structure
- **API Routes**: Backend endpoints in the same project
- **Server Components**: Default server-side rendering
- **Client Components**: 'use client' directive for interactivity

### 4. **Database Integration**
- **ORM**: Prisma for type-safe database operations
- **Migrations**: Version-controlled database schema changes
- **Connection Management**: Singleton pattern for database clients
- **Error Handling**: Proper error responses and logging

### 5. **User Experience**
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Confirmations**: SweetAlert2 for important actions
- **Responsive Design**: Tailwind CSS for mobile-friendly layouts

### 6. **Development Best Practices**
- **Type Safety**: TypeScript throughout the stack
- **Code Organization**: Clear file structure and separation of concerns
- **Error Handling**: Comprehensive error handling at all levels
- **Documentation**: Clear code comments and documentation

This documentation provides a comprehensive understanding of how each file contributes to the overall application architecture and functionality.
