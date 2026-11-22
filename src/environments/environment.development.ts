export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  endpoints: {
    auth: {
      login: '/auth/login',
      refresh: '/auth/refresh',
      logout: '/auth/logout',
      tokens: '/auth/tokens',
    },
    users: '/users',
    categories: '/categories',
    tasks: '/tasks',
    subtasks: '/subtasks',
  },
  pagination: {
    defaultPage: 0,
    defaultSize: 20,
  },
} as const;
