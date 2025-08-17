# Operative 3D - Next.js Starter

This is a Next.js project bootstrapped with `create-next-app`. It's a modern, vibrant, and fully 3D-interactive landing page for a fictional company, "Operative," which specializes in advertising technology.

## Project Structure

The project is organized following Next.js App Router conventions:

```
.
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main landing page
│   ├── components/
│   │   ├── layout/          # Header and Footer components
│   │   ├── sections/        # Each section of the landing page
│   │   ├── three/           # Reusable 3D animation components
│   │   └── ui/              # ShadCN UI components
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies Used

- **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have [Node.js](https://nodejs.org/en/) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/operative-3d.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd operative-3d
    ```
3.  Install NPM packages:
    ```sh
    npm install
    ```

### Running the Development Server

Run the following command to start the development server:

```sh
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

### Building for Production

To create a production-ready build, run:

```sh
npm run build
```

This will create an optimized build of your application in the `.next` folder.

### Running in Production Mode

To start the application in production mode, run:

```sh
npm run start
```
