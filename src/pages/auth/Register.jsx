import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearMessages, register } from '../../redux/authSlice';
import logoIcon from '../../assets/logo-icon.png';
import logoName from '../../assets/logo-name.png';

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, error } = useSelector((state) => state.auth);

    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [localError, setLocalError] = useState('');

    useEffect(() => { dispatch(clearMessages()); }, [dispatch]);
    useEffect(() => { if (isAuthenticated) navigate('/dashboard'); }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (localError) setLocalError('');
        if (error) dispatch(clearMessages());
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.password) {
            setLocalError('Tous les champs sont obligatoires.');
            return;
        }
        if (form.password.length < 6) {
            setLocalError('Le mot de passe doit contenir au moins 6 caractères.');
            return;
        }
        if (form.password !== form.confirm) {
            setLocalError('Les mots de passe ne correspondent pas.');
            return;
        }
        dispatch(register({ name: form.name, email: form.email, password: form.password }));
    };

    return (
        <div className="auth-page">
            <div className="auth-box">
                <div className="auth-brand">
                    <img src={logoIcon} alt="" className="auth-logo" />
                    <img src={logoName} alt="Health care NABD" className="auth-name" />
                </div>
                <h1>Créer un compte</h1>
                <p>Rejoins la plateforme en quelques secondes</p>
                {(localError || error) && <p className="error-text">{localError || error}</p>}

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Nom complet</label>
                        <input id="name" name="name" placeholder="Salma ..." value={form.name} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input id="email" name="email" type="email" placeholder="vous@clinic.com" value={form.email} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="password">Mot de passe</label>
                        <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="confirm">Confirmer le mot de passe</label>
                        <input id="confirm" name="confirm" type="password" value={form.confirm} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn">S'inscrire</button>
                </form>

                <div className="auth-links">
                    Déjà un compte ? <Link to="/login">Se connecter</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;
