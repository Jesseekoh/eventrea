'use client';
import { ReactNode } from 'react';
import { AuthContext } from './auth-context';

export const AuthProvider = ({
  children,
  isAuthenticated,
}: {
  children: ReactNode;
  isAuthenticated: boolean;
}) => {
  return (
    <AuthContext.Provider value={isAuthenticated}>
      {children}
    </AuthContext.Provider>
  );
};
