# Project Structure

This document explains the folder structure and organization of the project.

## Directory Overview

```
web-shared-modules/
├── src/                      # Source code
│   ├── components/           # React components
│   │   ├── common/          # Reusable common components
│   │   └── forms/           # Form-specific components
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API services and HTTP clients
│   ├── utils/               # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── styles/              # Global styles and SCSS files
│   ├── assets/              # Static assets
│   │   ├── images/         # Image files
│   │   └── fonts/          # Font files
│   ├── config/              # Configuration files
│   ├── constants/           # Application constants
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Application entry point
│   └── vite-env.d.ts        # Vite type definitions
├── public/                   # Public static files
├── doc/                      # Documentation
├── .husky/                   # Git hooks
├── dist/                     # Build output (generated)
├── node_modules/             # Dependencies (generated)
├── biome.json                # Biome configuration
├── .commitlintrc.json        # Commitlint configuration
├── .lintstagedrc.json        # Lint-staged configuration
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
├── package.json              # Project dependencies and scripts
└── README.md                 # Project overview
```

## Source Directory (`src/`)

### Components (`src/components/`)

React components organized by feature or type.

- **`common/`**: Reusable components used across the application
  - Examples: Button, Modal, Card, Input
- **`forms/`**: Form-specific components
  - Examples: LoginForm, RegistrationForm, ContactForm

**Naming Convention**: PascalCase (e.g., `UserProfile.tsx`)

### Hooks (`src/hooks/`)

Custom React hooks for reusable logic.

- **Naming Convention**: camelCase with `use` prefix (e.g., `useAuth.ts`, `useLocalStorage.ts`)
- **Example**: `useExampleQuery.ts` - React Query hook for data fetching

### Services (`src/services/`)

API services, HTTP clients, and external service integrations.

- **`api.ts`**: Configured Axios instance with interceptors
- Other services: authentication, analytics, etc.

### Utils (`src/utils/`)

Pure utility functions that don't depend on React or external libraries.

- **Naming Convention**: camelCase (e.g., `formatDate.ts`, `debounce.ts`)
- Keep functions pure and testable

### Types (`src/types/`)

TypeScript type definitions, interfaces, and type utilities.

- **`index.ts`**: Common types used across the application
- Export types for reuse

### Styles (`src/styles/`)

Global styles and SCSS files.

- **`index.scss`**: Global styles, CSS variables, resets
- Component-specific styles use SCSS Modules (`.module.scss`)

### Assets (`src/assets/`)

Static assets like images and fonts.

- **`images/`**: Image files (SVG, PNG, JPG, etc.)
- **`fonts/`**: Font files (WOFF, WOFF2, TTF, etc.)

### Config (`src/config/`)

Application configuration files.

- Environment-specific settings
- Feature flags
- API endpoints

### Constants (`src/constants/`)

Application-wide constants.

- Route paths
- API endpoints
- Storage keys
- Magic numbers/strings

## Configuration Files

### `vite.config.ts`

Vite build tool configuration:
- Plugins (React)
- Path aliases (`@/` → `src/`)
- CSS Modules settings
- Dev server configuration

### `tsconfig.json`

TypeScript compiler configuration:
- Strict mode enabled
- Path aliases
- JSX settings
- Library targets

### `biome.json`

Biome linter and formatter configuration:
- Linting rules
- Formatting preferences
- File ignore patterns

### `.commitlintrc.json`

Commit message validation rules:
- Conventional commit format
- Type validation
- Subject validation

### `.lintstagedrc.json`

Lint-staged configuration:
- Which files to lint
- Which commands to run

## Best Practices

### File Organization

1. **One component per file**: Keep components in separate files
2. **Co-locate styles**: Keep `.module.scss` files next to components
3. **Group by feature**: Organize related files together
4. **Use index files**: Export from `index.ts` for cleaner imports

### Import Organization

```typescript
// 1. External dependencies
import React from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Internal modules (using @/ alias - REQUIRED)
import { Button } from '@/components/common';
import { useAuth } from '@/hooks';
import { formatDate } from '@/utils';

// 3. Co-located SCSS/CSS modules (relative imports allowed)
import styles from './Component.module.scss';
```

**Important**: All TypeScript/JavaScript imports must use the `@/` alias. Relative imports (`../`, `./`) are only allowed for co-located SCSS/CSS module files.

### Path Aliases

Use the `@/` alias for cleaner imports:

```typescript
// Instead of
import { Button } from '../../../components/common/Button';

// Use
import { Button } from '@/components/common/Button';
```

## Adding New Features

### Adding a New Component

1. Create component file: `src/components/feature/ComponentName.tsx`
2. Create styles: `src/components/feature/ComponentName.module.scss`
3. Export from index if needed: `src/components/feature/index.ts`

### Adding a New Hook

1. Create hook file: `src/hooks/useFeatureName.ts`
2. Follow naming convention: `use` prefix
3. Export from index if needed: `src/hooks/index.ts`

### Adding a New Service

1. Create service file: `src/services/serviceName.ts`
2. Use the configured `apiClient` from `api.ts`
3. Export functions/types as needed

## Resources

- [React File Structure Best Practices](https://reactjs.org/docs/faq-structure.html)
- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)

