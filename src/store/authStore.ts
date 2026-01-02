import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState } from '../types';

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

// Mock users for demo
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@taskflow.com',
    name: 'Admin User',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'admin',
    createdAt: new Date(),
    lastActive: new Date()
  },
  {
    id: '2',
    email: 'member@taskflow.com',
    name: 'Team Member',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'member',
    createdAt: new Date(),
    lastActive: new Date()
  },
  {
    id: '3',
    email: 'viewer@taskflow.com',
    name: 'Project Viewer',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'viewer',
    createdAt: new Date(),
    lastActive: new Date()
  }
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: mockUsers[0], // Auto-login as admin for demo
      isAuthenticated: true,
      loading: false,

      login: async (email: string, password: string) => {
        set({ loading: true });
        
        // Mock login logic
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const user = mockUsers.find(u => u.email === email);
        if (user && password === 'password') {
          set({ user, isAuthenticated: true, loading: false });
        } else {
          set({ loading: false });
          throw new Error('Invalid credentials');
        }
      },

      register: async (email: string, password: string, name: string) => {
        set({ loading: true });
        
        // Mock registration logic
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newUser: User = {
          id: String(Date.now()),
          email,
          name,
          role: 'member',
          createdAt: new Date(),
          lastActive: new Date()
        };
        
        set({ user: newUser, isAuthenticated: true, loading: false });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);