import { create } from 'zustand';

interface User {
  name: string;
  email: string;
  type: 'individual' | 'dealer' | 'admin';
}

interface AuthState {
  user: User | null;
  login: (type: User['type']) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  login: (type) => set({ 
    user: { 
      name: type === 'dealer' ? '경기건설기계' : (type === 'admin' ? '관리자' : '김철수'), 
      email: 'user@example.com', 
      type 
    } 
  }),
  logout: () => set({ user: null }),
}));
