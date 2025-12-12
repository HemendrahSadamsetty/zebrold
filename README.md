# ZebroldOS Web Showcase

This repository contains the official web showcase for ZebroldOS, a fictional, next-generation operating system integrated with advanced AI and quantum computing capabilities. The application is built with a modern tech stack to deliver a high-performance, visually appealing, and scalable user experience.

## Table of Contents
1.  [Project Overview](#project-overview)
2.  [Tech Stack](#tech-stack)
3.  [Design and Styling](#design-and-styling)
    - [Font](#font)
    - [UI Components](#ui-components)
    - [Color Palette & Theme](#color-palette--theme)
4.  [Application Structure](#application-structure)
5.  [Pages Overview](#pages-overview)
6.  [Backend and Services](#backend-and-services)
    - [Firebase Authentication](#firebase-authentication)
    - [Firestore Database](#firestore-database)
    - [AI Integration with Genkit](#ai-integration-with-genkit)

---

## Project Overview

The ZebroldOS Web Showcase serves as the digital front door for the Zebrold ecosystem. Its purpose is to inform users about the company's vision, products (Automotive, Mobile, Quantum), and initiatives. It also provides resources for developers, investors, and potential employees, featuring a blog, learning center, and client-facing dashboard for user onboarding.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **UI Library**: [React](https://reactjs.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
-   **Backend-as-a-Service**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
-   **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Form Management**: [React Hook Form](https://react-hook-form.com/)
-   **Schema Validation**: [Zod](https://zod.dev/)

---

## Design and Styling

The design philosophy emphasizes a clean, modern, and professional aesthetic that reflects the cutting-edge nature of Zebrold's technology.

### Font

-   The primary font used across the application is **Inter**, sourced from Google Fonts. It is configured in `src/app/layout.tsx`.

### UI Components

-   The application utilizes **ShadCN/UI**, a collection of accessible and composable React components.
-   Base components (Button, Card, Input, etc.) are located in `src/components/ui`.
-   Custom layout components, such as the `Header` and `Footer`, are located in `src/components/layout`.

### Color Palette & Theme

-   Styling is managed via **Tailwind CSS** with a custom theme defined in `src/app/globals.css`.
-   The theme uses CSS HSL variables for easy customization and supports both **light and dark modes**.
-   The primary color scheme is based on neutral grays, blacks, and whites, creating a sleek, professional look. Accent colors are used sparingly for calls-to-action and highlights.

---

## Application Structure

The project follows the standard Next.js App Router paradigm.

-   `src/app/`: Contains all routes (pages) and the root layout. Each folder within this directory maps to a URL segment.
-   `src/components/`: Home to all reusable React components, categorized into `ui` (from ShadCN) and `layout`.
-   `src/firebase/`: Contains Firebase initialization, provider components, and custom hooks (`useUser`, `useDoc`, etc.) for interacting with Firebase services.
-   `src/ai/`: Contains AI-related logic, including Genkit configuration and flows.
-   `src/lib/`: Includes utility functions, such as the `cn` function for merging Tailwind classes.
-   `src/hooks/`: Contains custom React hooks, like `use-toast` for notifications.
-   `docs/`: Contains backend design documentation, including Firestore schemas.

---

## Pages Overview

Below is a summary of all the pages available in the application, located under `src/app/`.

| Route                          | Description                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `/`                            | The main landing page, providing a high-level overview of Zebrold, its products, and key initiatives.   |
| `/accessibility`               | A placeholder page for the company's accessibility statement.                                           |
| `/ai`                          | A placeholder page for detailing Zebrold's AI research and technology.                                  |
| `/apply`                       | A detailed job application form for candidates interested in joining Zebrold.                             |
| `/automobiles`                 | A feature page showcasing ZebroldOS for the automotive industry.                                        |
| `/blog`                        | Displays a grid of blog posts with images, excerpts, and links to read more.                              |
| `/brand-resource-center`       | A placeholder page for brand assets and guidelines.                                                     |
| `/cloud`                       | A placeholder page for Zebrold's cloud services.                                                        |
| `/contact`                     | A placeholder page for contact information.                                                             |
| `/crisis-response`             | A placeholder page for the company's crisis response initiatives.                                       |
| `/dashboard`                   | A private client dashboard that shows onboarding status, signed agreements, and assigned details.       |
| `/deepmind`                    | A placeholder page for Zebrold's "DeepMind" AI research division.                                       |
| `/developers`                  | A placeholder page for developer resources, APIs, and SDKs.                                             |
| `/download/*`                  | A set of pages (`/desktop`, `/mobile`, `/server`) with forms to request download links.                   |
| `/experience`                  | A feedback form for authenticated users to share their experience with their current devices.             |
| `/global-impact`               | A placeholder page for detailing the company's global impact.                                           |
| `/grow`                        | A placeholder page for partnership and growth opportunities.                                            |
| `/health`                      | A placeholder page for Zebrold's initiatives in the health sector.                                      |
| `/help-center`                 | A placeholder page for user support and documentation.                                                  |
| `/human-rights`                | A placeholder page for the company's human rights policy.                                               |
| `/investor-relations`          | A page for investors with financial information and contact links.                                      |
| `/labs`                        | A placeholder page for experimental projects from Zebrold Labs.                                         |
| `/learning/*`                  | A learning center with courses (`/beginner`, `/intermediate`, etc.) and course notes.                     |
| `/locations`                   | An interactive page showing Zebrold's global office locations.                                          |
| `/login`                       | The user login page for authentication.                                                                 |
| `/mobiles`                     | A feature page showcasing ZebroldOS for mobile devices.                                                 |
| `/org`                         | A placeholder page for the non-profit Zebrold.org initiative.                                           |
| `/policy`                      | A placeholder page for the company's public policy positions.                                           |
| `/press`                       | A placeholder page for press kits and media resources.                                                  |
| `/quantum`                     | A detailed page explaining Zebrold's quantum computing technology, QPUs, and applications.                |
| `/research`                    | A placeholder page for scientific publications and research.                                            |
| `/safety-center`               | A placeholder page for online safety resources.                                                         |
| `/signup`                      | The user registration page to create a new client account.                                              |
| `/supplier-responsibility`     | A placeholder page for the company's supplier code of conduct.                                          |
| `/sustainability`              | A placeholder page for the company's sustainability efforts.                                            |
| `/transparency-center`         | A placeholder page for policies on data and content.                                                    |
| `/transparency-report`         | A placeholder page for reports on government data requests.                                             |

---

## Backend and Services

The application leverages Firebase for its backend needs, providing a scalable and secure foundation for user management and data storage.

### Firebase Authentication

-   **Providers**: Email/Password.
-   **Flows**:
    -   Users can sign up for a new account via the `/signup` page.
    -   Existing users can log in via the `/login` page.
    -   Authentication state is managed globally through `src/firebase/provider.tsx`, making user data accessible throughout the app via the `useUser` hook.

### Firestore Database

-   **Data Models**: The database schema is defined in `docs/backend.json` and includes three main collections:
    1.  `users`: Stores user profile information, including their `userType` (e.g., 'client').
    2.  `agreements`: Stores records of digitally signed end-user license agreements.
    3.  `appointments`: Stores scheduled onboarding appointments for new clients.
-   **Security Rules**: Firestore Security Rules are defined in `firestore.rules`. They enforce a strict user-ownership model, ensuring that users can only access and manage their own data.

### AI Integration with Genkit

-   The application uses **Genkit** to interact with Google's generative AI models.
-   The core Genkit configuration is located in `src/ai/genkit.ts`.
-   While no Genkit flows are implemented yet, this file is the designated location for defining AI-powered functions, such as content generation, analysis, or conversational agents.
