# Web Shared Modules

Repository for micro frontend modules like Licenses / Coterm License which will be a shared module between OnCloud and OnCafe.

## 🚀 Tech Stack

- **React 18** with TypeScript
- **Vite** - Fast build tool and dev server
- **React Hook Form** + **Zod** - Form validation
- **React Query** + **Axios** - Data fetching
- **SCSS Modules** - Component-scoped styling
- **Biome** - Linting and formatting (ESLint + Prettier replacement)
- **Husky** + **lint-staged** - Git hooks
- **Commitlint** - Commit message validation

## 📦 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📚 Documentation

Comprehensive documentation is available in the [`doc/`](./doc/) directory:

- [Getting Started](./doc/01-getting-started.md) - Installation and setup
- [Form Validation](./doc/02-form-validation.md) - React Hook Form + Zod
- [Data Fetching](./doc/03-data-fetching.md) - React Query + Axios
- [Styling](./doc/04-styling.md) - SCSS Modules
- [Code Quality](./doc/05-code-quality.md) - Linting, formatting, git hooks
- [Project Structure](./doc/06-project-structure.md) - Folder organization
- [Development Workflow](./doc/07-development-workflow.md) - Best practices

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code
- `npm run type-check` - Run TypeScript type checking

## 📁 Project Structure

```
src/
├── components/     # React components
├── hooks/          # Custom React hooks
├── services/       # API services
├── utils/          # Utility functions
├── types/          # TypeScript types
├── styles/         # Global styles
├── assets/         # Static assets
├── config/         # Configuration
└── constants/      # Constants
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_ENABLE_ANALYTICS=true
```

### Git Hooks

Pre-commit hooks are automatically set up to:
- Lint and format staged files
- Prevent commits with errors

Commit messages must follow [Conventional Commits](https://www.conventionalcommits.org/) format:

```
feat: add new feature
fix: resolve bug
docs: update documentation
```

## 🎯 Features

- ✅ TypeScript for type safety
- ✅ React Hook Form with Zod validation
- ✅ React Query for server state management
- ✅ Axios with interceptors
- ✅ SCSS Modules for scoped styling
- ✅ Biome for code quality
- ✅ Git hooks with pre-commit validation
- ✅ Commitlint for consistent commits
- ✅ Path aliases (`@/` for `src/`)
- ✅ Industry-standard folder structure

## 📖 Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Biome](https://biomejs.dev/)

## 📝 License

ISC
