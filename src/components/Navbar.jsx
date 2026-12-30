import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/authSlice';
import logoIcon from '../assets/logo-icon.png';

function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                <img src={logoIcon} alt="" className="brand-logo" />
                <span className="brand-name">Health care<small>NABD</small></span>
            </Link>

            <nav>
                <NavLink to="/">Accueil</NavLink>
                <NavLink to="/about">À propos</NavLink>
                {isAuthenticated ? (
                    <>
                        <NavLink to="/dashboard">Dashboard</NavLink>
                        <span className="user-chip"><i className="bi bi-person-circle" aria-hidden="true"></i> {user?.name}</span>
                        <button className="btn btn-light btn-sm" onClick={handleLogout}>Déconnexion</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-light btn-sm">Connexion</Link>
                        <Link to="/register" className="btn btn-outline btn-sm" style={{ color: '#fff', borderColor: '#fff' }}>Inscription</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
