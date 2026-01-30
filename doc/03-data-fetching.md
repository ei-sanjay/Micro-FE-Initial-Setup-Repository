# Data Fetching with React Query and Axios

This project uses **TanStack Query (React Query)** for server state management and **Axios** for HTTP requests, providing a robust data fetching solution.

## Overview

- **React Query**: Powerful data synchronization library for React
- **Axios**: Promise-based HTTP client with interceptors and request/response transformation
- **Automatic caching**: React Query handles caching, refetching, and synchronization

## Axios Configuration

The project includes a pre-configured Axios instance in `src/services/api.ts`:

```typescript
import apiClient from '@/services/api';

// Automatically includes:
// - Base URL configuration
// - Request timeout
// - Authorization headers (from localStorage)
// - Request/response interceptors
```

### Customizing the API Client

```typescript
// Add custom headers
apiClient.defaults.headers.common['X-Custom-Header'] = 'value';

// Modify interceptors
apiClient.interceptors.request.use((config) => {
  // Custom request logic
  return config;
});
```

## React Query Setup

React Query is configured in `src/main.tsx`:

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});
```

## Basic Usage

### Creating a Query Hook

```typescript
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/services/api';

interface User {
  id: number;
  name: string;
  email: string;
}

export function useUser(id: number) {
  return useQuery<User>({
    queryKey: ['user', id],
    queryFn: async () => {
      const response = await apiClient.get<User>(`/users/${id}`);
      return response.data;
    },
    enabled: !!id, // Only run if id exists
  });
}
```

### Using the Hook in Components

```typescript
function UserProfile({ userId }: { userId: number }) {
  const { data, isLoading, error } = useUser(userId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return null;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.email}</p>
    </div>
  );
}
```

## Mutations (POST, PUT, DELETE)

### Creating a Mutation Hook

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/services/api';

interface CreateUserData {
  name: string;
  email: string;
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateUserData) => {
      const response = await apiClient.post('/users', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
```

### Using Mutations

```typescript
function CreateUserForm() {
  const createUser = useCreateUser();

  const handleSubmit = async (data: CreateUserData) => {
    try {
      await createUser.mutateAsync(data);
      alert('User created successfully!');
    } catch (error) {
      alert('Failed to create user');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button type="submit" disabled={createUser.isPending}>
        {createUser.isPending ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
```

## Advanced Features

### Query Options

```typescript
useQuery({
  queryKey: ['data', id],
  queryFn: fetchData,
  staleTime: 5 * 60 * 1000,      // Data is fresh for 5 minutes
  cacheTime: 10 * 60 * 1000,     // Cache for 10 minutes
  refetchOnWindowFocus: false,    // Don't refetch on window focus
  refetchOnMount: true,           // Refetch when component mounts
  retry: 3,                       // Retry failed requests 3 times
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
});
```

### Dependent Queries

```typescript
const { data: user } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
});

const { data: posts } = useQuery({
  queryKey: ['posts', userId],
  queryFn: () => fetchUserPosts(userId),
  enabled: !!user, // Only run after user is loaded
});
```

### Parallel Queries

```typescript
const userQuery = useQuery({ queryKey: ['user', 1], queryFn: fetchUser });
const postsQuery = useQuery({ queryKey: ['posts'], queryFn: fetchPosts });
const commentsQuery = useQuery({ queryKey: ['comments'], queryFn: fetchComments });
```

### Infinite Queries (Pagination)

```typescript
import { useInfiniteQuery } from '@tanstack/react-query';

function useInfinitePosts() {
  return useInfiniteQuery({
    queryKey: ['posts', 'infinite'],
    queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam),
    getNextPageParam: (lastPage, pages) => lastPage.nextPage,
    initialPageParam: 1,
  });
}
```

## Error Handling

```typescript
const { data, error, isError } = useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  retry: (failureCount, error) => {
    // Don't retry on 404
    if (error.response?.status === 404) return false;
    return failureCount < 3;
  },
});

if (isError) {
  return <div>Error: {error.message}</div>;
}
```

## Best Practices

1. **Use query keys consistently**: Follow a pattern like `['resource', id]` or `['resource', 'list', filters]`
2. **Invalidate related queries**: When mutating data, invalidate related queries to keep UI in sync
3. **Handle loading and error states**: Always provide user feedback
4. **Optimize with staleTime**: Set appropriate staleTime based on data freshness requirements
5. **Use enabled option**: Conditionally enable queries based on dependencies

## Example Implementation

See `src/hooks/useExampleQuery.ts` for a complete example of a query hook.

## Resources

- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Axios Documentation](https://axios-http.com/)
- [React Query DevTools](https://tanstack.com/query/latest/docs/react/devtools)

