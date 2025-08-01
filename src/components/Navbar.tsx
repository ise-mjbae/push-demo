import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <h2>푸시 알림 관리</h2>
      </div>
      <ul className="navbar-menu">
        <li className="navbar-item">
          <Link 
            to="/groups" 
            className={location.pathname.startsWith('/groups') ? 'active' : ''}
          >
            알림 그룹
          </Link>
        </li>
        <li className="navbar-item">
          <Link 
            to="/notifications" 
            className={location.pathname.startsWith('/notifications') ? 'active' : ''}
          >
            발송 관리
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;