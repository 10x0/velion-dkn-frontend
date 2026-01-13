// src/layouts/MainLayout.tsx
import { type ReactNode } from 'react';
import { Navbar } from '../components/Navbar';

export const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className='min-h-screen '>
      <Navbar />
      <main className='mx-auto max-w-6xl px-4 py-6'>{children}</main>
    </div>
  );
};
