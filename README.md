# User Management System

A Next.js application that manages user information with PostgreSQL database integration. The application allows users to add, view, and manage user records with first name, last name, date of birth, and automatically calculated age.

## Features

- ✅ **User Registration**: Add new users with first name, last name, and date of birth
- ✅ **Automatic Age Calculation**: Age is automatically calculated based on date of birth
- ✅ **User Listing**: View all registered users in a clean table format
- ✅ **Inline Editing**: Edit user information directly in the table
- ✅ **User Deletion**: Remove users with beautiful SweetAlert2 confirmation dialogs
- ✅ **SweetAlert2 Notifications**: Professional-looking alerts for all user actions
- ✅ **Form Validation**: Client-side and server-side validation
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Real-time Updates**: User list updates automatically after adding, editing, or deleting users
- ✅ **PostgreSQL Integration**: Secure and scalable database storage

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Form Handling**: React Hook Form
- **Styling**: Tailwind CSS
- **Notifications**: SweetAlert2, React Hot Toast

## Prerequisites

Before running this application, make sure you have:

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

## Installation

### Step 1: Prerequisites
Make sure you have the following installed:
- **Node.js** (version 18 or higher)
- **PostgreSQL** database server
- **npm** or **yarn** package manager

### Step 2: Clone and Setup
```bash
# Clone the repository (if not already done)
git clone <repository-url>
cd my-next-js-lesson

# Install dependencies
npm install
```

### Step 3: Database Setup

#### Option A: Local PostgreSQL
1. **Install PostgreSQL** on your system
2. **Create a new database**:
   ```sql
   CREATE DATABASE user_management;
   ```
3. **Create a user** (optional):
   ```sql
   CREATE USER myuser WITH PASSWORD 'mypassword';
   GRANT ALL PRIVILEGES ON DATABASE user_management TO myuser;
   ```

#### Option B: Cloud PostgreSQL (Recommended for beginners)
- **Railway**: Go to [railway.app](https://railway.app), create account, add PostgreSQL database
- **Supabase**: Go to [supabase.com](https://supabase.com), create account, create project
- **Neon**: Go to [neon.tech](https://neon.tech), create account, create project

### Step 4: Environment Configuration
Create a `.env` file in your project root:

**For local PostgreSQL:**
```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/user_management?schema=public"
```

**For cloud PostgreSQL (replace with your actual connection string):**
```env
DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
```

**Important**: You must create the `.env` file manually. The application will not work without it!

### Step 5: Database Migration
```bash
# Generate Prisma client
npx prisma generate

# Create and apply database migrations
npx prisma migrate dev --name init
```

### Step 6: Start the Application
```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Step 7: Verify Installation

1. **Open your browser** and go to `http://localhost:3000`
2. **Check the user list** - should show "No users found" initially
3. **Try adding a user**:
   - Fill in first name and last name
   - Select a date of birth
   - Verify age is calculated automatically
   - Click "Create User"
4. **Verify the user appears** in the table below
5. **Test editing** by clicking the "Edit" button
6. **Test deletion** by clicking the "Delete" button

**✅ Success Indicators:**
- Application loads without errors
- Form works and creates users
- Users appear in the table
- Edit and delete functions work
- SweetAlert2 dialogs appear for confirmations

## Quick Start

If you want to get up and running quickly:

1. **Install dependencies**: `npm install`
2. **Create `.env` file** with your database connection string
3. **Run migrations**: `npx prisma migrate dev --name init`
4. **Start the app**: `npm run dev`
5. **Open browser**: Go to `http://localhost:3000`

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Mode

```bash
npm run build
npm start
```

## Database Schema

The application uses the following database schema:

```sql
model User {
  id          String   @id @default(cuid())
  firstname   String
  lastname    String
  dateOfBirth DateTime
  age         Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("users")
}
```

### Field Descriptions

- **id**: Unique identifier for each user (auto-generated)
- **firstname**: User's first name (required)
- **lastname**: User's last name (required)
- **dateOfBirth**: User's date of birth (required)
- **age**: User's age (automatically calculated)
- **createdAt**: Timestamp when the user was created (auto-generated)
- **updatedAt**: Timestamp when the user was last updated (auto-updated)

## Prisma ORM Setup and Usage

### What is Prisma?

Prisma is a modern database toolkit that includes:
- **Prisma Client**: Auto-generated and type-safe query builder
- **Prisma Migrate**: Database migration tool
- **Prisma Studio**: GUI to view and edit data

### Initial Setup

1. **Install Prisma**:
   ```bash
   npm install prisma --save-dev
   npm install @prisma/client
   ```

2. **Initialize Prisma**:
   ```bash
   npx prisma init
   ```

3. **Configure Database Connection**:
   Update `prisma/schema.prisma` with your database URL:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

### Schema Definition

The schema is defined in `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String   @id @default(cuid())
  firstname   String
  lastname    String
  dateOfBirth DateTime
  age         Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("users")
}
```

### Schema Field Types and Attributes

- **@id**: Marks the field as the primary key
- **@default(cuid())**: Generates a unique ID using CUID algorithm
- **@default(now())**: Sets the current timestamp when record is created
- **@updatedAt**: Automatically updates the timestamp when record is modified
- **@@map("users")**: Maps the model to a specific table name in the database

### Creating and Running Migrations

1. **Create Migration**:
   ```bash
   npx prisma migrate dev --name init
   ```
   This command:
   - Detects schema changes
   - Creates a new migration file
   - Applies the migration to your database
   - Regenerates the Prisma Client

2. **Migration File Location**:
   ```
   prisma/migrations/YYYYMMDDHHMMSS_migration_name/migration.sql
   ```

3. **Generated Migration SQL**:
   ```sql
   -- CreateTable
   CREATE TABLE "public"."users" (
       "id" TEXT NOT NULL,
       "firstname" TEXT NOT NULL,
       "lastname" TEXT NOT NULL,
       "dateOfBirth" TIMESTAMP(3) NOT NULL,
       "age" INTEGER NOT NULL,
       "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
       "updatedAt" TIMESTAMP(3) NOT NULL,

       CONSTRAINT "users_pkey" PRIMARY KEY ("id")
   );
   ```

### Prisma Client Setup

The Prisma Client is configured in `src/lib/prisma.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

This setup:
- Creates a singleton instance of PrismaClient
- Prevents multiple instances in development
- Optimizes for Next.js hot reloading

### Database Operations

#### Creating Records
```typescript
// Create a new user
const user = await prisma.user.create({
  data: {
    firstname: "John",
    lastname: "Doe",
    dateOfBirth: new Date("1990-01-01"),
    age: 33,
  },
})
```

#### Reading Records
```typescript
// Get all users
const users = await prisma.user.findMany()

// Get user by ID
const user = await prisma.user.findUnique({
  where: { id: "user_id" }
})

// Get users with filtering
const users = await prisma.user.findMany({
  where: {
    age: { gte: 18 }
  },
  orderBy: { createdAt: 'desc' }
})
```

#### Updating Records
```typescript
// Update a user
const updatedUser = await prisma.user.update({
  where: { id: "user_id" },
  data: { age: 34 }
})
```

#### Deleting Records
```typescript
// Delete a user
const deletedUser = await prisma.user.delete({
  where: { id: "user_id" }
})
```

### Prisma Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create and apply migration
npx prisma migrate dev --name migration_name

# Reset database (development only)
npx prisma migrate reset

# Deploy migrations to production
npx prisma migrate deploy

# Open Prisma Studio (database GUI)
npx prisma studio

# Format schema file
npx prisma format

# Validate schema
npx prisma validate

# Introspect existing database
npx prisma db pull
```

### Environment Variables

Create a `.env` file in your project root:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name?schema=public"
```

### Database Connection

The application connects to PostgreSQL using the connection string in the `DATABASE_URL` environment variable. The connection includes:

- **Host**: Database server address
- **Port**: Database port (default: 5432)
- **Username**: Database user
- **Password**: Database password
- **Database**: Database name
- **Schema**: Database schema (default: public)

### Best Practices

1. **Always use migrations** for schema changes
2. **Test migrations** in development before production
3. **Use Prisma Studio** for data inspection during development
4. **Handle errors** gracefully in your application code
5. **Use transactions** for complex operations
6. **Optimize queries** with proper indexing
7. **Keep schema file** in version control
8. **Document schema changes** in commit messages

### Error Handling Improvements

The application now includes robust error handling:

- **Frontend validation**: Checks if API responses are arrays before calling `.map()`
- **Database connection errors**: Shows user-friendly error messages with retry options
- **Loading states**: Displays loading indicators during API calls
- **Graceful degradation**: Continues to work even if some data is missing or invalid
- **Error recovery**: Provides "Try again" buttons for failed operations
- **dateOfBirth**: User's date of birth (required)
- **age**: User's age (automatically calculated)
- **createdAt**: Timestamp when the user was created
- **updatedAt**: Timestamp when the user was last updated

## API Endpoints

### POST `/api/users`
Creates a new user.

**Request Body:**
```json
{
  "firstname": "John",
  "lastname": "Doe",
  "dateOfBirth": "1990-01-01",
  "age": 33
}
```

**Response:**
```json
{
  "id": "clx1234567890",
  "firstname": "John",
  "lastname": "Doe",
  "dateOfBirth": "1990-01-01T00:00:00.000Z",
  "age": 33,
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-01T12:00:00.000Z"
}
```

### GET `/api/users`
Retrieves all users.

**Response:**
```json
[
  {
    "id": "clx1234567890",
    "firstname": "John",
    "lastname": "Doe",
    "dateOfBirth": "1990-01-01T00:00:00.000Z",
    "age": 33,
    "createdAt": "2024-01-01T12:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  }
]
```

## Project Structure

```
my-next-js-lesson/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── users/
│   │   │       ├── route.ts          # GET/POST all users
│   │   │       └── [id]/
│   │   │           └── route.ts      # PUT/DELETE specific user
│   │   ├── globals.css               # Global styles
│   │   ├── layout.tsx                # Root layout
│   │   └── page.tsx                  # Main application page
│   └── lib/
│       └── prisma.ts                 # Prisma client configuration
├── prisma/
│   └── schema.prisma                 # Database schema
├── public/                           # Static assets
├── .env                              # Environment variables
├── package.json                      # Dependencies and scripts
├── next.config.ts                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
├── README.md                         # This file
├── setup.md                          # Detailed setup instructions
└── CODE_DOCUMENTATION.md             # Comprehensive code documentation
```

## 📚 Learning Resources

### **For Students and Beginners**
- **[CODE_DOCUMENTATION.md](./CODE_DOCUMENTATION.md)**: Complete code explanation for each file
- **[setup.md](./setup.md)**: Detailed setup instructions
- **This README**: Quick start and feature overview

### **What You'll Learn**
- **Full-Stack Development**: Frontend + Backend + Database
- **Modern React**: Hooks, TypeScript, and best practices
- **Next.js 15**: App Router, API Routes, and new features
- **Database Design**: PostgreSQL with Prisma ORM
- **User Experience**: Form handling, validation, and notifications

## Usage

1. **Adding a New User**:
   - Fill in the first name and last name fields
   - Select the date of birth from the date picker
   - The age will be automatically calculated
   - Click "Create User" to save the user

2. **Viewing Users**:
   - All users are displayed in a table below the form
   - Users are sorted by creation date (newest first)
   - The table shows name, date of birth, age, and creation date

3. **Editing Users**:
   - Click the "Edit" button next to any user
   - Modify the information directly in the table
   - The age will be automatically recalculated when you change the date of birth
   - Click "Save" to update the user or "Cancel" to discard changes

4. **Deleting Users**:
   - Click the "Delete" button next to any user
   - Confirm the deletion in the beautiful SweetAlert2 dialog
   - The user will be permanently removed from the database

## Form Validation

The application includes comprehensive form validation:

- **First Name**: Required field
- **Last Name**: Required field
- **Date of Birth**: Required field, must be a valid date
- **Age**: Automatically calculated and validated to be positive

## Error Handling

The application handles various error scenarios:

- **Database Connection Errors**: Displays user-friendly error messages
- **Validation Errors**: Shows specific error messages for each field
- **Network Errors**: Handles API call failures gracefully

## Troubleshooting

### Common Errors

#### "users.map is not a function" Error

This error occurs when the application cannot connect to the database. Here's how to fix it:

1. **Check if `.env` file exists**:
   ```bash
   # In your project root, create a .env file
   touch .env
   ```

2. **Add your database connection string**:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name?schema=public"
   ```

3. **Verify database connection**:
   ```bash
   npx prisma db push
   ```

4. **Restart the development server**:
   ```bash
   npm run dev
   ```

**✅ Success Indicators:**
- API endpoint `/api/users` returns `[]` (empty array) instead of error
- No "users.map is not a function" error in browser console
- User form works and can create new users

#### Database Connection Issues

- **Error**: "Environment variable not found: DATABASE_URL"
  - **Solution**: Create a `.env` file with your database connection string
  - **Windows Solution**: Set the environment variable in PowerShell: `$env:DATABASE_URL="your_connection_string"`

- **Error**: "Connection refused" or "Connection timeout"
  - **Solution**: Check if your PostgreSQL server is running
  - **Solution**: Verify your connection string is correct
  - **Windows Solution**: Ensure PostgreSQL service is running: `Get-Service postgresql*`

- **Error**: "Database does not exist"
  - **Solution**: Create the database first: `CREATE DATABASE your_database_name;`
  - **Windows Solution**: Use pgAdmin or psql to create the database

#### Windows-Specific Issues

- **Error**: "Environment variable not found" even with `.env` file
  - **Solution**: Set the variable in PowerShell: `$env:DATABASE_URL="your_connection_string"`
  - **Solution**: Restart your terminal/IDE after creating the `.env` file
  - **Solution**: Use quotes without spaces: `DATABASE_URL=postgresql://...` (not `DATABASE_URL = ...`)

- **Error**: "Permission denied" when creating `.env` file
  - **Solution**: Run PowerShell as Administrator
  - **Solution**: Create the file manually in your code editor

#### Migration Issues

- **Error**: "Migration failed"
  - **Solution**: Reset the database: `npx prisma migrate reset`
  - **Solution**: Check if your database user has proper permissions

### Quick Fix Commands

#### Complete Setup (All Platforms)
```bash
# 1. Install dependencies
npm install

# 2. Create .env file with your database connection
# For local PostgreSQL:
echo "DATABASE_URL=postgresql://postgres:your_password@localhost:5432/user_management?schema=public" > .env

# 3. Generate Prisma client
npx prisma generate

# 4. Create and apply migrations
npx prisma migrate dev --name init

# 5. Start the application
npm run dev
```

#### Manual .env Creation
If the echo commands don't work, manually create a `.env` file in your project root with:

**For local PostgreSQL:**
```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/user_management?schema=public
```

**For cloud PostgreSQL (replace with your actual connection string):**
```env
DATABASE_URL=postgresql://username:password@host:port/database?schema=public
```

## Development

### Adding New Features

1. **Database Changes**: Update the Prisma schema and run migrations
2. **API Changes**: Modify the API routes in `src/app/api/`
3. **UI Changes**: Update the React components in `src/app/`

### Database Management

```bash
# View database in Prisma Studio
npx prisma studio

# Reset database (development only)
npx prisma migrate reset

# Create new migration
npx prisma migrate dev --name migration_name
```

## Deployment

### Environment Variables

Make sure to set the following environment variables in production:

```env
DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
```

### Deployment Platforms

This application can be deployed on:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- **Heroku**
- Any platform that supports Node.js

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions:

1. Check the documentation
2. Review the error logs
3. Create an issue in the repository

## Changelog

### Version 1.0.0
- Initial release
- User registration and listing functionality
- PostgreSQL integration with Prisma
- Responsive design with Tailwind CSS
#   u s e r - m a n a g e m e n t - s y s t e m  
 