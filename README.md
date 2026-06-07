# Real-Time Chat Application

A real-time chat application featuring an Angular frontend and a Node.js backend using WebSockets.

## Project Overview

This project demonstrates a full-stack real-time communication system. It leverages WebSockets to maintain persistent, bidirectional connections between the clients and the server, enabling instant message delivery without the need for constant HTTP polling.

### Features

- **Real-Time Messaging:** Instant message broadcasting and reception across connected clients.

- **Modern Frontend:** Built with Angular for a robust, responsive, and dynamic single-page application (SPA) experience.
- **Event-Driven Backend:** Node.js server handling multiple concurrent WebSocket connections efficiently.

### Tech Stack

- **Frontend (`chatApp`):** Angular, TypeScript, HTML, CSS/SCSS

- **Backend (`server`):** Node.js, WebSockets (e.g., Socket.io or native `ws`)

## Project Structure

- `chatApp/`: The frontend client, built with Angular.
- `server/`: The backend server, built with Node.js.

## Prerequisites

Make sure you have the following installed on your machine:

- Node.js (v18 or higher recommended)
- Angular CLI (optional, but recommended for frontend development)

## Installation & Setup

### 1. Server Setup

Navigate to the `server` directory, install the required dependencies, and start the server:

```bash
cd server
npm install
npm run dev # or npm start
```

### 2. Client Setup (chatApp)

Open a new terminal window, navigate to the `chatApp` directory, install the frontend dependencies, and start the Angular development server:

```bash
cd chatApp
npm install
npm start # or ng serve
```

## Usage

Once both the server and client are up and running, open your web browser and navigate to `http://localhost:4200` (or the port specified in your terminal by the Angular CLI) to start using the chat application.
