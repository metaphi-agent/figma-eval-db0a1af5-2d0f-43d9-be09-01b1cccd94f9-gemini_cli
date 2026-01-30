import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';

// Lazy load other pages when implemented
// const Search = React.lazy(() => import('./pages/Search'));
// const Favorites = React.lazy(() => import('./pages/Favorites'));
// const Cart = React.lazy(() => import('./pages/Cart'));
// const Profile = React.lazy(() => import('./pages/Profile'));

const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-8 h-8 border-4 border-charcoal-20 border-t-charcoal-100 rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            
            {/* Placeholders for now */}
            <Route path="search" element={<div className="p-4">Search Page (Coming Soon)</div>} />
            <Route path="favorites" element={<div className="p-4">Favorites Page (Coming Soon)</div>} />
            <Route path="cart" element={<div className="p-4">Cart Page (Coming Soon)</div>} />
            <Route path="profile" element={<div className="p-4">Profile Page (Coming Soon)</div>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;