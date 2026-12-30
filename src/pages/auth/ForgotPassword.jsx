import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { clearMessages, resetPassword } from '../../redux/authSlice';
import logoIcon from '../../assets/logo-icon.png';
import logoName from '../../assets/logo-name.png';

function ForgotPassword() {
    const dispatch = useDispatch();
    const { error, resetMessage } = useSelector((state) => state.auth);

    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [localError, setLocalError] = useState('');

    useEffect(() => { dispatch(clearMessages()); }, [dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim()) {
            setLocalError("Merci d'entrer votre email.");
            return;
        }
        setLocalError('');
        dispatch(resetPassword({ email, newPassword }));
    };

    return (
        <div className="auth-page">
            <div className="auth-box">
                <div className="auth-brand">
                    <img src={logoIcon} alt="" className="auth-logo" />
                    <img src={logoName} alt="Health care NABD" className="auth-name" />
                </div>
                <h1>Mot de passe oublié</h1>
                <p>Entre ton email pour recevoir un lien, ou choisis directement un nouveau mot de passe.</p>
                {(localError || error) && <p className="error-text">{localError || error}</p>}
                {resetMessage && <p className="success-text">{resetMessage}</p>}

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input id="email" type="email" placeholder="admin@clinic.com" value={email}
                            onChange={(e) => { setEmail(e.target.value); dispatch(clearMessages()); }} />
                    </div>
                    <div>
                        <label htmlFor="newPassword">Nouveau mot de passe (optionnel)</label>
                        <input id="newPassword" type="password" value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="btn">Réinitialiser</button>
                </form>

                <div className="auth-links">
                    <Link to="/login">← Retour à la connexion</Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
