# Setup Guide

This guide will help you set up the User Management System from scratch.

## Step 1: Prerequisites

Make sure you have the following installed:

- **Node.js** (version 18 or higher)
- **PostgreSQL** database server
- **npm** or **yarn** package manager

## Step 2: Database Setup

### Option A: Local PostgreSQL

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

### Option B: Cloud PostgreSQL (Recommended for beginners)

1. **Railway** (Free tier available):
   - Go to [railway.app](https://railway.app)
   - Create an account
   - Create a new project
   - Add a PostgreSQL database
   - Copy the connection string

2. **Supabase** (Free tier available):
   - Go to [supabase.com](https://supabase.com)
   - Create an account
   - Create a new project
   - Go to Settings > Database
   - Copy the connection string

3. **Neon** (Free tier available):
   - Go to [neon.tech](https://neon.tech)
   - Create an account
   - Create a new project
   - Copy the connection string

## Step 3: Environment Configuration

1. **Update the `.env` file** with your database connection string:

   For local PostgreSQL:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/user_management?schema=public"
   ```

   For cloud PostgreSQL (replace with your actual connection string):
   ```env
   DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
   ```

## Step 4: Database Migration

Run the following commands to set up the database:

```bash
# Generate Prisma client
npx prisma generate

# Create and apply database migrations
npx prisma migrate dev --name init
```

## Step 5: Start the Application

```bash
# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Step 6: Verify Installation

1. **Open your browser** and go to `http://localhost:3000`
2. **Try adding a user**:
   - Fill in the first name and last name
   - Select a date of birth
   - Verify that the age is calculated automatically
   - Click "Create User"
3. **Check the user list** to see if the user appears

## Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Verify your `.env` file has the correct `DATABASE_URL`
   - Check if your PostgreSQL server is running
   - Ensure the database exists

2. **Migration Errors**:
   - Make sure you have the latest Prisma CLI: `npm install -g prisma`
   - Try resetting the database: `npx prisma migrate reset`

3. **Port Already in Use**:
   - Change the port: `npm run dev -- -p 3001`
   - Or kill the process using port 3000

### Database Management Commands

```bash
# View your database in a GUI
npx prisma studio

# Reset the database (development only)
npx prisma migrate reset

# View database schema
npx prisma db pull

# Push schema changes to database
npx prisma db push
```

## Next Steps

Once the application is running:

1. **Explore the features**:
   - Add multiple users
   - Test form validation
   - Check responsive design on mobile

2. **Customize the application**:
   - Modify the styling in `src/app/page.tsx`
   - Add new fields to the user model in `prisma/schema.prisma`
   - Create new API endpoints in `src/app/api/`

3. **Deploy to production**:
   - Choose a hosting platform (Vercel, Railway, etc.)
   - Set up environment variables
   - Deploy your application

## Support

If you encounter any issues:

1. Check the main `README.md` file
2. Review the error messages in the terminal
3. Check the browser console for JavaScript errors
4. Verify your database connection

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npx prisma studio` | Open database GUI |
| `npx prisma migrate dev` | Create and apply migrations |
| `npx prisma generate` | Generate Prisma client |
