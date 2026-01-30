# Form Validation with React Hook Form and Zod

This project uses **React Hook Form** for form management and **Zod** for schema validation, providing a powerful and type-safe form validation solution.

## Overview

- **React Hook Form**: Minimal re-renders, performant form library
- **Zod**: TypeScript-first schema validation with automatic type inference
- **@hookform/resolvers**: Connects Zod schemas with React Hook Form

## Basic Example

```tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Define your validation schema
const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  age: z.number().min(18, 'Must be 18 or older'),
});

type FormData = z.infer<typeof formSchema>;

function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register('password')} />
      {errors.password && <span>{errors.password.message}</span>}

      <input type="number" {...register('age', { valueAsNumber: true })} />
      {errors.age && <span>{errors.age.message}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}
```

## Common Zod Validations

### String Validations
```typescript
z.string()
  .min(2, 'Too short')
  .max(50, 'Too long')
  .email('Invalid email')
  .url('Invalid URL')
  .regex(/^[A-Z]/, 'Must start with uppercase')
```

### Number Validations
```typescript
z.number()
  .min(0, 'Must be positive')
  .max(100, 'Must be less than 100')
  .int('Must be an integer')
  .positive('Must be positive')
```

### Advanced Validations
```typescript
// Conditional validation
z.object({
  email: z.string().email(),
  confirmEmail: z.string(),
}).refine((data) => data.email === data.confirmEmail, {
  message: "Emails don't match",
  path: ["confirmEmail"],
});

// Optional fields
z.object({
  name: z.string(),
  nickname: z.string().optional(),
});

// Enums
z.enum(['option1', 'option2', 'option3']);

// Arrays
z.array(z.string()).min(1, 'At least one item required');
```

## React Hook Form Features

### Form State
```typescript
const {
  register,
  handleSubmit,
  formState: {
    errors,        // Validation errors
    isSubmitting,  // Submission state
    isValid,       // Form validity
    isDirty,       // Form has been modified
    touchedFields, // Fields that have been touched
  },
  reset,           // Reset form
  watch,           // Watch field values
  setValue,        // Programmatically set values
} = useForm<FormData>();
```

### Custom Validation
```typescript
const {
  register,
  formState: { errors },
} = useForm({
  resolver: zodResolver(schema),
  defaultValues: {
    email: '',
    name: '',
  },
  mode: 'onBlur', // Validation trigger: onChange, onBlur, onSubmit, onTouched, all
});
```

## Best Practices

1. **Define schemas separately**: Keep validation schemas in a separate file for reusability
2. **Use TypeScript inference**: Let Zod infer types with `z.infer<typeof schema>`
3. **Provide clear error messages**: Always include descriptive error messages in your schema
4. **Handle async validation**: Use `async` functions for server-side validation
5. **Optimize re-renders**: React Hook Form minimizes re-renders by default

## Example: Complete Form Component

See `src/components/forms/ExampleForm.tsx` for a complete example with:
- Multiple field types
- Error handling
- Loading states
- Form reset functionality

## Resources

- [React Hook Form Documentation](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)
- [@hookform/resolvers](https://github.com/react-hook-form/resolvers)

