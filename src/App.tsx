// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from './context/UserContext';
import LoginPage from './pages/LoginPage';
import LeaderboardPage from './pages/LeaderboardPage';
import SearchPage from './pages/SearchPage';
import UploadPage from './pages/UploadPage';
import GovernancePage from './pages/GovernancePage';
import { MainLayout } from './layouts/MainLayout';

function App() {
  const { currentUser } = useUser();

  return (
    <BrowserRouter>
      {!currentUser ? (
        // Signed out: just logo + sign-in options
        <Routes>
          <Route path='/' element={<LoginPage />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      ) : (
        // Signed in: full app with navbar
        <MainLayout>
          <Routes>
            <Route path='/' element={<Navigate to='/search' replace />} />
            <Route path='/leaderboard' element={<LeaderboardPage />} />
            <Route path='/search' element={<SearchPage />} />
            <Route path='/upload' element={<UploadPage />} />
            <Route path='/governance' element={<GovernancePage />} />
            <Route path='*' element={<Navigate to='/search' replace />} />
          </Routes>
        </MainLayout>
      )}
    </BrowserRouter>
  );
}

export default App;
