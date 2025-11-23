# Daewoo Express Clone

A full-stack bus booking application built with Next.js 14, MongoDB, and TypeScript.

## Features

- **User Features**:
  - Search buses by City and Date.
  - View Bus Schedule with hourly slots.
  - Book Seats with Gender selection (Male/Blue, Female/Pink).
  - Secure Payment Gateway Simulation (EasyPaisa, JazzCash).
  - Download PDF Ticket with QR Code and Booking Details.
  - User Dashboard to view booking history.
  - Contact Us page with Google Maps integration.

- **Admin Features**:
  - Dashboard to Manage Buses (Add/Delete).
  - View All Orders with Passenger Details.
  - View Registered Users.

- **Tech Stack**:
  - **Frontend**: Next.js 14 (App Router), React, CSS Modules.
  - **Backend**: Next.js API Routes.
  - **Database**: MongoDB (Mongoose).
  - **Styling**: Custom CSS with Responsive Design.
  - **PDF Generation**: jsPDF.

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env.local` file in the root directory and add your MongoDB URI:
    ```env
    MONGODB_URI=mongodb://localhost:27017/daewoo-express
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Access the App**:
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Login Credentials (Demo)

- **Admin**: `admin@example.com` / `admin`
- **User**: `user@example.com` / `user`

## Project Structure

- `src/app`: Main application pages and API routes.
- `src/components`: Reusable UI components (Navbar, Footer, BookingForm).
- `src/lib`: Database connection and Models.
- `public`: Static assets.

## Responsive Design

The application is fully responsive and optimized for:
- Desktop (Large Screens)
- Tablets
- Mobile Devices
