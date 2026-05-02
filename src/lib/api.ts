const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    username: string;
    role: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}

// Helper function to get auth token from localStorage
const getAuthToken = (): string | null => {
  return localStorage.getItem('auth_token');
};

// Helper function to set auth token
const setAuthToken = (token: string): void => {
  localStorage.setItem('auth_token', token);
};

// Helper function to remove auth token
const removeAuthToken = (): void => {
  localStorage.removeItem('auth_token');
};

// API request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
}

// Auth API
export const authApi = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    // Auth endpoints return data directly, not wrapped in data field
    const token = getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ username, password }),
    });

    const data: LoginResponse = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    if (data.success && data.token) {
      setAuthToken(data.token);
    }

    return data;
  },

  verify: async (): Promise<boolean> => {
    try {
      // Auth endpoints return data directly
      const token = getAuthToken();
      if (!token) return false;

      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      };

      const response = await fetch(`${API_URL}/auth/verify`, {
        method: 'GET',
        headers,
      });

      const data = await response.json();
      return data.success || false;
    } catch {
      removeAuthToken();
      return false;
    }
  },

  logout: (): void => {
    removeAuthToken();
  },
};

// Blog API
export const blogApi = {
  getAll: async (): Promise<BlogPost[]> => {
    const response = await apiRequest<BlogPost[]>('/blog');
    return response.data || [];
  },

  getById: async (id: string): Promise<BlogPost> => {
    const response = await apiRequest<BlogPost>(`/blog/${id}`);
    if (!response.data) {
      throw new Error('Blog post not found');
    }
    return response.data;
  },

  create: async (post: Omit<BlogPost, 'id' | 'date' | 'createdAt' | 'updatedAt'>): Promise<BlogPost> => {
    const response = await apiRequest<BlogPost>('/blog', {
      method: 'POST',
      body: JSON.stringify(post),
    });
    if (!response.data) {
      throw new Error('Failed to create blog post');
    }
    return response.data;
  },

  update: async (id: string, post: Partial<BlogPost>): Promise<BlogPost> => {
    const response = await apiRequest<BlogPost>(`/blog/${id}`, {
      method: 'PUT',
      body: JSON.stringify(post),
    });
    if (!response.data) {
      throw new Error('Failed to update blog post');
    }
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiRequest(`/blog/${id}`, {
      method: 'DELETE',
    });
  },
};

