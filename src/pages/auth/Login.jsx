import {useEffect,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {Link,useNavigate} from 'react-router-dom';
import {clearMessages,login} from '../../redux/authSlice';
import logoIcon from '../../assets/logo-icon.png';
import logoName from '../../assets/logo-name.png';

function Login(){
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const {isAuthenticated,error}=useSelector((state)=>state.auth);

    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [localError,setLocalError]=useState('');

    useEffect(()=>{
        dispatch(clearMessages());
    }, [dispatch]);

    useEffect(()=>{
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    },[isAuthenticated,navigate]);

    const handleSubmit =(e) =>{
        e.preventDefault();

        if(!email.trim() || !password.trim()){
            setLocalError("Merci d'entrer votre email et votre mot de passe!");
            return;
        }

        setLocalError('');
        dispatch(login({email,password}));
    };

    return(
        <div className="login-page">
            <div className="login-box">
                <div className="auth-brand">
                    <img src={logoIcon} alt="" className="auth-logo" />
                    <img src={logoName} alt="Health care NABD" className="auth-name" />
                </div>
                <h1>Connexion</h1>
                <p>Connecte-toi pour accéder à l'application</p>
                {(localError || error) && (
                    <p className="error-text">{localError || error}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor='email'>Email</label>
                        <input
                        id="email"
                        type="email"
                        placeholder="admin@clinic.com"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if(localError) setLocalError('');
                            if (error) dispatch(clearMessages());
                        }}
                        />
                    </div>

                    <div>
                        <label htmlFor="password">Mot de passe</label>
                        <input
                        id="password"
                        type="password"
                        placeholder="123456"
                        value={password}
                        onChange={(e)=>{
                            setPassword(e.target.value);
                            if(localError) setLocalError('');
                            if(error) dispatch(clearMessages());
                        }}
                        />
                    </div>

                    <button type="submit">Se connecter</button>
                </form>

                <div className="login-links">
                    <Link to="/forgot-password">Mot de passe oublié ?</Link>
                    <span>•</span>
                    <Link to="/register">Créer un compte</Link>
                </div>
            </div>
        </div>
    )
}

export default Login;
