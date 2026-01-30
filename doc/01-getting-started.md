# Getting Started

This guide will help you get started with the Web Shared Modules project.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher) or **yarn** or **pnpm**
- **Git**

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project folder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run Biome linter to check for issues
- `npm run lint:fix` - Run Biome linter and automatically fix issues
- `npm run format` - Format code using Biome
- `npm run type-check` - Run TypeScript type checking without emitting files

## Project Structure

```
web-shared-modules/
├── src/
│   ├── components/       # React components
│   │   ├── common/       # Reusable common components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services and HTTP clients
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript type definitions
│   ├── styles/           # Global styles and SCSS files
│   ├── assets/           # Static assets (images, fonts)
│   ├── config/           # Configuration files
│   └── constants/        # Application constants
├── doc/                  # Documentation
├── public/               # Public static files
└── dist/                 # Build output (generated)
```

## Environment Variables

Create a `.env` file in the root directory for environment-specific variables:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_ENABLE_ANALYTICS=true
```

Variables prefixed with `VITE_` are exposed to the client-side code.

## Next Steps

- Read the [Form Validation Guide](./02-form-validation.md) to learn about React Hook Form and Zod
- Check out the [Data Fetching Guide](./03-data-fetching.md) for React Query and Axios
- Review the [Styling Guide](./04-styling.md) for SCSS Modules
- Learn about [Code Quality](./05-code-quality.md) tools and practices

