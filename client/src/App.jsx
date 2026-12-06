import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import LandingAuthPage from './pages/LandingAuthPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MockTestsPage from './pages/MockTestsPage.jsx';
import ExamEnginePage from './pages/ExamEnginePage.jsx';
import ResultsPage from './pages/ResultsPage.jsx';
import SolutionsPage from './pages/SolutionsPage.jsx';
import CurrentAffairsPage from './pages/CurrentAffairsPage.jsx';
import PreviousPapersPage from './pages/PreviousPapersPage.jsx';
import BookmarksRevisionPage from './pages/BookmarksRevisionPage.jsx';
import LeaderboardPage from './pages/LeaderboardPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import AdminPanelPage from './pages/AdminPanelPage.jsx';
import DigitalLibraryPage from './pages/DigitalLibraryPage.jsx';
import BookReaderPage from './pages/BookReaderPage.jsx';
import MathsFromZeroPage from './pages/MathsFromZeroPage.jsx';
import LessonPlayerPage from './pages/LessonPlayerPage.jsx';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-500 font-semibold">
        Loading AP CONSTABLE 2027...
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

function PublicAuthRoute() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return <LandingAuthPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<PublicAuthRoute />} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/books" element={<ProtectedRoute><DigitalLibraryPage /></ProtectedRoute>} />
            <Route path="/books/:slug" element={<ProtectedRoute><BookReaderPage /></ProtectedRoute>} />
            <Route path="/books/:slug/chapter/:chapterNum" element={<ProtectedRoute><BookReaderPage /></ProtectedRoute>} />
            <Route path="/maths-from-zero" element={<ProtectedRoute><MathsFromZeroPage /></ProtectedRoute>} />
            <Route path="/learn/:courseType/:lessonId" element={<ProtectedRoute><LessonPlayerPage /></ProtectedRoute>} />
            <Route path="/tests" element={<ProtectedRoute><MockTestsPage /></ProtectedRoute>} />
            <Route path="/exam/:attemptId" element={<ProtectedRoute><ExamEnginePage /></ProtectedRoute>} />
            <Route path="/results/:attemptId" element={<ProtectedRoute><ResultsPage /></ProtectedRoute>} />
            <Route path="/solutions/:attemptId" element={<ProtectedRoute><SolutionsPage /></ProtectedRoute>} />
            <Route path="/current-affairs" element={<ProtectedRoute><CurrentAffairsPage /></ProtectedRoute>} />
            <Route path="/previous-papers" element={<ProtectedRoute><PreviousPapersPage /></ProtectedRoute>} />
            <Route path="/bookmarks" element={<ProtectedRoute><BookmarksRevisionPage /></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><LeaderboardPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly><AdminPanelPage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
