import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logoIcon from '../assets/logo-icon.png';

const features = [
    { icon: 'bi-people', title: 'Gestion des patients', text: 'Ajoute, modifie et retrouve les dossiers patients en un clic.' },
    { icon: 'bi-heart-pulse', title: 'Équipe médicale', text: 'Organise les médecins et leurs spécialités facilement.' },
    { icon: 'bi-calendar-event', title: 'Rendez-vous', text: 'Planifie, confirme ou annule les rendez-vous sans confusion.' },
];

function Home() {
    const { isAuthenticated } = useSelector((state) => state.auth);

    return (
        <>
            <section className="hero">
                {/* Logo 3D: plusieurs copies empilées en profondeur */}
                <div className="logo3d" aria-hidden="true">
                    <div className="logo3d-body">
                        {Array.from({ length: 18 }, (_, i) => (
                            <img key={i} src={logoIcon} alt="" style={{ transform: `translateZ(${-i * 2}px)` }} />
                        ))}
                    </div>
                </div>
                <div className="container">
                    <h1>La gestion de ta clinique, simple et moderne.</h1>
                    <p>Patients, médecins et rendez-vous au même endroit, avec une interface claire et rassurante.</p>
                    <div className="actions">
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="btn btn-light">Ouvrir le dashboard</Link>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-light">Se connecter</Link>
                                <Link to="/register" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>Créer un compte</Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2>Tout ce dont tu as besoin</h2>
                    <div className="grid grid-3">
                        {features.map((f) => (
                            <div key={f.title} className="card feature">
                                <div className="icon"><i className={`bi ${f.icon}`} aria-hidden="true"></i></div>
                                <h3>{f.title}</h3>
                                <p>{f.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta">
                <h2>Prêt à commencer ?</h2>
                <p>Connecte-toi avec <strong>admin@clinic.com</strong> / <strong>123456</strong> pour tester.</p>
                <Link to="/login" className="btn btn-light">Essayer maintenant</Link>
            </section>
        </>
    );
}

export default Home;
