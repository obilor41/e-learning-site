import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          ALPHA Tech Site
        </Link>

        {/* Navigation Links */}
        <ul className="navbar-nav">
          <li>
            <Link to="/" className="nav-link">Home</Link>
          </li>
          {isAuthenticated && (
            <li>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            </li>
          )}
          {!isAuthenticated ? (
            <>
              <li>
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li>
                <Link to="/signup" className="nav-link">Signup</Link>
              </li>
            </>
          ) : (
            <>
              <li className="nav-greeting">
                Hello, {user?.name}
              </li>
              <li>
                <Link to="/profile" className="profile-pic-link">
                  <img 
                    src={user?.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random`} 
                    alt="Profile"
                    className="profile-pic"
                  />
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;