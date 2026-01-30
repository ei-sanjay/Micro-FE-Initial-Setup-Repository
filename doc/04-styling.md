# Styling with SCSS Modules

This project uses **SCSS Modules** for component-scoped styling, providing CSS isolation and better maintainability.

## Overview

- **SCSS Modules**: Scoped styles that prevent CSS conflicts
- **CamelCase class names**: Automatic conversion of kebab-case to camelCase
- **Type-safe class names**: TypeScript support for class names
- **Global styles**: Shared styles in `src/styles/index.scss`

## Basic Usage

### Creating a Component with Styles

```tsx
// Button.tsx
import styles from './Button.module.scss';

function Button({ children }: { children: React.ReactNode }) {
  return <button className={styles.button}>{children}</button>;
}
```

```scss
// Button.module.scss
.button {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #5568d3;
  }
}
```

## SCSS Features

### Nesting
```scss
.card {
  padding: 1rem;
  border: 1px solid #e5e7eb;

  .header {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }

  .body {
    color: #6b7280;
  }

  &:hover {
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
}
```

### Variables
```scss
// Use CSS custom properties for theming
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-primary: #1f2937;
}

.button {
  background: var(--primary-color);
  color: var(--text-primary);
}
```

### Mixins (if using SCSS variables)
```scss
@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  @include flex-center;
}
```

## Class Name Conventions

### Kebab-case in SCSS
```scss
.form-group {
  margin-bottom: 1rem;
}

.form-input {
  padding: 0.5rem;
}
```

### CamelCase in TypeScript
```tsx
import styles from './Form.module.scss';

<div className={styles.formGroup}>
  <input className={styles.formInput} />
</div>
```

## Multiple Classes

### Using Template Literals
```tsx
const buttonClass = `${styles.button} ${styles.primary} ${isActive ? styles.active : ''}`;
```

### Using clsx or classnames (if installed)
```tsx
import clsx from 'clsx';

<button className={clsx(styles.button, styles.primary, {
  [styles.active]: isActive,
  [styles.disabled]: isDisabled,
})}>
```

## Global Styles

Global styles are defined in `src/styles/index.scss`:

```scss
// Reset and base styles
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

// CSS variables
:root {
  --primary-color: #667eea;
  --text-primary: #1f2937;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

## Vite Configuration

The project is configured in `vite.config.ts`:

```typescript
css: {
  modules: {
    localsConvention: 'camelCase',
    generateScopedName: '[name]__[local]___[hash:base64:5]',
  },
}
```

## Best Practices

1. **Use descriptive class names**: `button` instead of `btn`, `formGroup` instead of `fg`
2. **Keep styles scoped**: Avoid global styles unless necessary
3. **Use CSS variables**: For theming and consistent values
4. **Organize styles logically**: Group related styles together
5. **Avoid deep nesting**: Keep nesting to 2-3 levels maximum
6. **Use semantic HTML**: Style semantic elements rather than divs

## Responsive Design

```scss
.container {
  padding: 1rem;

  @media (min-width: 768px) {
    padding: 2rem;
  }

  @media (min-width: 1024px) {
    padding: 3rem;
  }
}
```

## Example Components

See the following files for complete examples:
- `src/App.module.scss` - Main app styles
- `src/components/forms/ExampleForm.module.scss` - Form component styles

## Resources

- [CSS Modules Documentation](https://github.com/css-modules/css-modules)
- [SCSS Documentation](https://sass-lang.com/documentation)
- [Vite CSS Modules](https://vitejs.dev/guide/features.html#css-modules)

