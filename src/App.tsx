import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';

import ProtectedRoute from './router/ProtectedRoute';
import BookListPage from './pages/BookListPage';
import BookDetailsPage from './pages/BookDetailsPage';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Protected area */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate to="/books" replace />} />
        <Route path="/books" element={<BookListPage />} />
        <Route path="/books/:id" element={<BookDetailsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/books" replace />} />
    </Routes>
  );
};

export default App;
