# Orbit Customer Portal — Architecture

Demo architecture for Orbit Studio.

## Application
The portal uses Next.js and TypeScript for the web application, with Tailwind CSS for the interface.

## Authentication and database
Supabase Auth handles email sign-in and account recovery. Supabase PostgreSQL stores customer requests, updates, and document references. Server authorization and Row Level Security enforce workspace access.

## Private documents
Customer files belong in private Supabase Storage. Authorized users receive time-limited file access. Browser code must never contain a service-role credential.

## Request integration
The server-side request API depends on the finalized database schema and sandbox provider credentials. The credentials task must complete before integration testing can finish.

## Quality checks
Test input validation, authentication, workspace isolation, private file access, notification destinations, and mobile layouts before staging release.

