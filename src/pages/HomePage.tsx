// src/pages/HomePage.tsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { MainLayout } from '../layouts/MainLayout';
import LoginPage from './LoginPage';

const HomePage = () => {
  const { currentUser } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/leaderboard', { replace: true });
    }
  }, [currentUser, navigate]);

  return <MainLayout>{!currentUser && <LoginPage />}</MainLayout>;
};

export default HomePage;
