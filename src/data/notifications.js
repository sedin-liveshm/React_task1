export const notifications = [
  {
    id: 'n1',
    type: 'success',
    message: 'Checkout flow bug fixed and deployed to production.',
    user: { name: 'Arun Kumar' , avatarUrl: 'src/assets/download (1).png' },
    isImportant: true,
  },
  {
    id: 'n2',
    type: 'warning',
    message: 'Database response time is slightly higher than usual.',
    user: { name: 'Priyanka' , avatarUrl: 'src/assets/download.jpg' },
    isImportant: true,
  },
  {
    id: 'n3',
    type: 'info',
    message: 'UI updates for dashboard have been pushed to staging.',
    user: { name: 'Karthik Raj' },
    isImportant: false,
  },
  {
    id: 'n4',
    type: 'error',
    message: 'Payment service failed for a few users, investigating.',
    user: { name: 'Vignesh' },
    isImportant: true,
  },
  {
    id: 'n5',
    type: 'success',
    message: 'User profile page redesign completed successfully.',
    user: { name: 'Divya' },
    isImportant: false,
  },
]