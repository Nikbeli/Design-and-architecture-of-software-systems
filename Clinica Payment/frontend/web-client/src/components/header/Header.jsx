import React, { useContext, useState } from 'react';
import { Container, Navbar, Image } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

import { AuthContext } from '../../context/AuthContext';
import Logo from '../../assets/Logo.png';
import profileImage from '../../assets/profileImage.jpg';
import './Header.css';

const Header = ({ routes }) => {
  const navigate = useNavigate();
  const { isAuthenticated, userInfo } = useContext(AuthContext);

  const userRole = userInfo?.role;
  const userFullName = userInfo?.fullName;

  const [menuOpen, setMenuOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  // Разделение публичных и приватных маршрутов
  const publicRoutes = routes.filter(route => !route.roles || route.roles.length === 0);
  const privateRoutes = routes.filter(route => route.roles && route.roles.length > 0 && isAuthenticated && userRole && route.roles.includes(userRole));

  // Группируем приватные маршруты по категориям
  const categorizedPrivateRoutes = privateRoutes.reduce((acc, route) => {
    if (!route.category) return acc;
    if (!acc[route.category]) acc[route.category] = [];
    acc[route.category].push(route);
    return acc;
  }, {});

  // Обработчик открытия категории
  const toggleCategory = (cat) => {
    setOpenCategory(openCategory === cat ? null : cat);
  };

  // Закрыть меню при клике на ссылку
  const handleLinkClick = () => {
    setMenuOpen(false);
    setOpenCategory(null);
  };

  // Тогглер для мобильного меню
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (menuOpen) setOpenCategory(null);
  };

  return (
    <header>
      <Navbar expand="md" className="custom-navbar shadow-sm" sticky="top">
        <Container fluid className="d-flex justify-content-between align-items-center">
          {/* Кнопка-гамбургер */}
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
          >
            <span className="toggler-icon" />
            <span className="toggler-icon" />
            <span className="toggler-icon" />
          </button>

          {/* Меню навигации */}
          <nav className={`nav-links-container${menuOpen ? ' active' : ''}`}>
            <div className="navbar-brand d-flex align-items-center" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
              <img src={Logo} className="logo" alt="Логотип" />
              <span className="brand-name">Clinic Payment</span>
            </div>

            {/* Публичные ссылки */}
            {publicRoutes.map(route =>
              route.title ? (
                <NavLink
                  key={route.path}
                  to={route.path}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                  onClick={handleLinkClick}
                >
                  {route.title}
                </NavLink>
              ) : null
            )}

            {/* Приватные маршруты с группировкой */}
            {Object.entries(categorizedPrivateRoutes).map(([category, routesInCat]) => (
              <div
                key={category}
                className={`nav-category${openCategory === category ? ' open' : ''}`}
                tabIndex={0}
                onClick={() => toggleCategory(category)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCategory(category);
                  }
                }}
                aria-expanded={openCategory === category}
                role="button"
              >
                {category}
                <div className="dropdown-menu">
                  {routesInCat.map(route => (
                    <NavLink
                      key={route.path}
                      to={route.path}
                      className={({ isActive }) =>
                        `nav-link${isActive ? ' active' : ''}`
                      }
                      onClick={handleLinkClick}
                    >
                      {route.title}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}

            {/* Профиль */}
            {isAuthenticated && (
              <div
                className="profile-container d-flex align-items-center ms-auto"
                onClick={() => {
                  navigate('/profile');
                  setMenuOpen(false);
                }}
                style={{ cursor: 'pointer', marginLeft: '1.5rem' }}
                title="Профиль"
              >
                <Image
                  src={profileImage}
                  alt="Аватар пользователя"
                  roundedCircle
                  className="avatar-icon"
                />
                <div className="greeting-text">Здравствуйте, {userFullName}</div>
              </div>
            )}
          </nav>
        </Container>
      </Navbar>
    </header>
  );
};

Header.propTypes = {
  routes: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      title: PropTypes.string,
      category: PropTypes.string,
      roles: PropTypes.arrayOf(PropTypes.string),
    })
  ).isRequired,
};

export default Header;
