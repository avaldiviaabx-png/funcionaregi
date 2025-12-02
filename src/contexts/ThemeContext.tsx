import { createContext, useContext, ReactNode } from 'react';
import { useUserProfile } from '../hooks/useUserProfile';

interface ThemeContextType {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  gradientStart: string;
  gradientMiddle: string;
  gradientEnd: string;
  gradientDirection: string;
  loading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  userId: string | undefined;
}

export const ThemeProvider = ({ children, userId }: ThemeProviderProps) => {
  const { preferences, loading } = useUserProfile(userId);

  const value: ThemeContextType = {
    primaryColor: preferences?.primary_color || '#10b981',
    secondaryColor: preferences?.secondary_color || '#06b6d4',
    accentColor: preferences?.accent_color || '#10b981',
    gradientStart: preferences?.gradient_start || '#0f172a',
    gradientMiddle: preferences?.gradient_middle || '#1e293b',
    gradientEnd: preferences?.gradient_end || '#0f172a',
    gradientDirection: preferences?.gradient_direction || 'to bottom right',
    loading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
