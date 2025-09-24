export const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

// Helper to build absolute API paths
export const api = (path: string) => `${API_URL}${path}`;

