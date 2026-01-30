# Code Quality and Linting

This project uses **Biome** for linting and formatting, providing fast, zero-configuration code quality tools that replace both ESLint and Prettier.

## Overview

- **Biome**: Fast linter and formatter (replaces ESLint + Prettier)
- **TypeScript**: Type checking for type safety
- **Git Hooks**: Pre-commit hooks to prevent bad code from being committed
- **Commitlint**: Enforces consistent commit message format

## Biome Configuration

Biome is configured in `biome.json` with sensible defaults:

- **Linting**: Enabled with recommended rules
- **Formatting**: 2-space indentation, single quotes, semicolons
- **Organize Imports**: Automatically organizes imports

### Running Biome

```bash
# Check for issues
npm run lint

# Fix issues automatically
npm run lint:fix

# Format code
npm run format
```

## TypeScript Type Checking

```bash
# Check types without building
npm run type-check
```

## Git Hooks

### Pre-commit Hook

Automatically runs before each commit:
- Lints staged files with Biome
- Formats staged files
- Prevents commit if there are errors

### Commit-msg Hook

Validates commit messages using Commitlint with Conventional Commits format.

## Commit Message Format

This project follows the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `build`: Changes to build system or dependencies
- `ci`: Changes to CI configuration
- `chore`: Other changes that don't modify src or test files
- `revert`: Reverts a previous commit

### Examples

```bash
# Good commit messages
git commit -m "feat: add user authentication"
git commit -m "fix: resolve login form validation issue"
git commit -m "docs: update API documentation"
git commit -m "refactor: improve error handling in API service"

# Bad commit messages (will be rejected)
git commit -m "fixed bug"
git commit -m "update"
git commit -m "WIP"
```

## Lint-staged Configuration

Lint-staged runs on staged files only, making pre-commit hooks fast:

```json
{
  "*.{ts,tsx,js,jsx}": [
    "biome check --write",
    "biome lint --write"
  ],
  "*.{json,md,scss,css}": [
    "biome format --write"
  ]
}
```

## IDE Integration

### VS Code

Install the Biome extension for real-time linting and formatting:
- Extension ID: `biomejs.biome`

The project includes pre-configured VS Code settings in `.vscode/settings.json` that automatically:
- **Format code on save** - All code is formatted using Biome
- **Organize imports on save** - Imports are automatically sorted and organized
- **Apply lint fixes on save** - Biome automatically fixes linting issues
- **Run all Biome actions** - Formatting, linting, and import organization happen automatically

The settings are already configured for:
- TypeScript/TypeScript React files
- JavaScript/JavaScript React files
- JSON files
- SCSS files

No additional configuration needed! Just install the Biome extension and everything will work automatically.

## Import Path Enforcement

The project enforces the use of `@/` path alias for all imports (except co-located SCSS/CSS modules).

### Rules
- ✅ **Use `@/` alias** for all TypeScript/JavaScript imports
- ✅ **Relative imports allowed** only for co-located SCSS/CSS module files (e.g., `./Component.module.scss`)
- ❌ **Relative imports forbidden** for TypeScript/JavaScript files (e.g., `../utils`, `./helpers`)

### Examples

```typescript
// ✅ Correct
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { formatDate } from '@/utils';
import styles from './Component.module.scss'; // SCSS modules are allowed

// ❌ Incorrect
import { Button } from '../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { formatDate } from './utils';
```

### Automatic Checking

The project includes a script that checks import paths:
```bash
npm run check-imports
```

This script runs automatically on pre-commit via lint-staged to ensure all imports use the `@/` alias.

## Code Quality Rules

### Enabled Rules

- **Complexity**: Prevents banned types, useless type constraints
- **Correctness**: Catches unused variables, exhaustive dependencies
- **Style**: Enforces const usage, template literals, no parameter assignment
- **Suspicious**: Warns about `any` types, array index keys

### Customizing Rules

Edit `biome.json` to customize rules:

```json
{
  "linter": {
    "rules": {
      "suspicious": {
        "noExplicitAny": "error" // Change from "warn" to "error"
      }
    }
  }
}
```

## Best Practices

1. **Run lint before committing**: Use `npm run lint:fix` to fix issues
2. **Follow commit conventions**: Use conventional commit format
3. **Fix type errors**: Run `npm run type-check` regularly
4. **Keep code formatted**: Let Biome format on save
5. **Review pre-commit output**: If hooks fail, fix issues before committing

## Troubleshooting

### Pre-commit hook not running

```bash
# Reinstall Husky
npm run prepare
```

### Commit message rejected

Check the error message and follow the conventional commit format.

### Biome errors

```bash
# Check what Biome wants to change
npm run lint

# Auto-fix issues
npm run lint:fix
```

## Resources

- [Biome Documentation](https://biomejs.dev/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Husky Documentation](https://typicode.github.io/husky/)
- [Commitlint Documentation](https://commitlint.js.org/)

