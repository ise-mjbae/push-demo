import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import GroupList from './pages/GroupList';
import GroupCreate from './pages/GroupCreate';
import OrganizationList from './pages/OrganizationList';
import NotificationList from './pages/NotificationList';
import NotificationCreate from './pages/NotificationCreate';
import NotificationDetail from './pages/NotificationDetail';
import './App.css';

function App() {
  return (
    <Router basename="/push-demo">
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/groups" replace />} />
            <Route path="/groups" element={<GroupList />} />
            <Route path="/groups/create" element={<GroupCreate />} />
            <Route path="/organizations" element={<OrganizationList />} />
            <Route path="/notifications" element={<NotificationList />} />
            <Route path="/notifications/create" element={<NotificationCreate />} />
            <Route path="/notifications/:id" element={<NotificationDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
