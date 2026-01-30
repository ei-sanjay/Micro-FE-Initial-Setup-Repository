# Development Workflow

This guide outlines the development workflow and best practices for contributing to the project.

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd web-shared-modules
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - The app will automatically open at `http://localhost:3000`

## Daily Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feat/your-feature-name
# or
git checkout -b fix/bug-description
```

### 2. Make Changes

- Write your code following the project structure
- Use TypeScript for type safety
- Write components with SCSS Modules
- Follow the code quality guidelines

### 3. Test Your Changes

```bash
# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Check TypeScript types
npm run type-check

# Build to check for errors
npm run build
```

### 4. Stage and Commit

```bash
# Stage your changes
git add .

# Commit with conventional commit message
git commit -m "feat: add user profile component"
```

The pre-commit hook will automatically:
- Lint and format staged files
- Prevent commit if there are errors

### 5. Push and Create Pull Request

```bash
git push origin feat/your-feature-name
```

## Code Review Checklist

Before submitting a PR, ensure:

- [ ] Code follows project structure
- [ ] TypeScript types are properly defined
- [ ] No linting errors (`npm run lint`)
- [ ] No type errors (`npm run type-check`)
- [ ] Styles use SCSS Modules
- [ ] Commit messages follow conventional format
- [ ] Code is properly formatted
- [ ] No console.logs or debug code left behind

## Common Tasks

### Adding a New Dependency

```bash
# Production dependency
npm install package-name

# Development dependency
npm install -D package-name
```

### Updating Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install package-name@latest
```

### Running Type Check

```bash
npm run type-check
```

### Formatting Code

```bash
# Format all files
npm run format

# Format and lint
npm run lint:fix
```

## Git Workflow

### Branch Naming

- `feat/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `chore/` - Maintenance tasks

### Commit Messages

Follow conventional commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Examples:**
- `feat(auth): add login functionality`
- `fix(form): resolve validation error`
- `docs(readme): update installation instructions`
- `refactor(api): improve error handling`

### Commit Workflow

1. Make changes
2. Stage files: `git add .`
3. Commit: `git commit -m "type: description"`
4. Pre-commit hook runs automatically
5. If hook passes, commit succeeds
6. If hook fails, fix issues and try again

## Troubleshooting

### Pre-commit Hook Failing

If the pre-commit hook fails:

1. Check the error message
2. Run `npm run lint:fix` manually
3. Fix any remaining issues
4. Try committing again

### Commit Message Rejected

If commitlint rejects your message:

1. Check the error message
2. Follow the conventional commit format
3. Use one of the allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert

### Type Errors

If TypeScript shows errors:

1. Run `npm run type-check` to see all errors
2. Fix type issues
3. Add proper type annotations
4. Use `any` only when absolutely necessary (and add a comment explaining why)

### Build Errors

If build fails:

1. Check the error message
2. Run `npm run type-check` to see type errors
3. Fix import paths if needed
4. Ensure all dependencies are installed

## Best Practices

### Code Quality

- Write self-documenting code with clear variable names
- Keep functions small and focused
- Use TypeScript for type safety
- Follow the project's code style (enforced by Biome)

### Component Development

- Keep components small and focused
- Use SCSS Modules for styling
- Extract reusable logic into custom hooks
- Use React Query for data fetching

### Testing

- Test your changes manually in the browser
- Check different screen sizes (responsive design)
- Test error cases and edge cases
- Verify form validation works correctly

### Performance

- Use React Query caching effectively
- Avoid unnecessary re-renders
- Optimize images and assets
- Use lazy loading for large components

## Resources

- [Git Best Practices](https://www.git-scm.com/book)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

