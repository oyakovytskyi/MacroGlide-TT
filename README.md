# MacroGlide-TT

MacroGlide-TT is a modern, real-time chat application built with the latest web technologies. It features a sleek user interface, real-time messaging capabilities, and robust state management.

## Features

-   **Real-time Messaging**: Instant message delivery using Socket.io.
-   **Group Chats**: Create and manage group conversations with multiple participants.
-   **Modern UI**: interface built with HeroUI and Tailwind CSS, featuring smooth animations powered by Framer Motion.
-   **State Management**: Efficient application state handling with Redux Toolkit.
-   **Authentication**: Secure user authentication.

## Tech Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **UI Library**: [HeroUI](https://heroui.com/) (formerly NextUI)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
-   **Real-time Engine**: [Socket.io Client](https://socket.io/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
-   **Icons**: [Iconify](https://iconify.design/)

## Getting Started

Follow these steps to get the project running on your local machine.

### Prerequisites

Ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (Latest LTS recommended)
-   npm, yarn, pnpm, or bun

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd MG_tt
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  Set up environment variables:
    -   Copy `.env.example` to `.env.local`
    -   Fill in the required environment variables.

### Running the Development Server

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Project Structure

-   `src/app`: Next.js App Router pages and layouts.
-   `src/components`: Reusable UI components (Chat, Auth, Shared).
-   `src/store`: Redux store configuration and slices.
-   `src/services`: API services and socket connections.
-   `src/lib`: Utility functions and configurations.
-   `src/types`: TypeScript type definitions.

