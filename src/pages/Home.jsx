import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const features = [
    {
        id: 1,
        icon: "🧑‍🤝‍🧑",
        title: "Gestion des patients",
        text: "Ajoutez, modifiez et retrouvez facilement les dossiers des patients."
    },
    {
        id: 2,
        icon: "🩺",
        title: "Équipe médicale",
        text: "Gérez les médecins et leurs spécialités."
    },
    {
        id: 3,
        icon: "📅",
        title: "Rendez-vous",
        text: "Planifiez, confirmez et annulez les rendez-vous facilement."
    }
];

export default function Home() {
    const isAuthenticated = useSelector(
        (state) => state.auth.isAuthenticated
    );

    return (
        <main className="home">

            <section className="hero">
                <div className="container">
                    <h1>
                        Gérez votre clinique simplement et efficacement.
                    </h1>

                    <p>
                        Centralisez la gestion des patients, des médecins
                        et des rendez-vous dans une interface moderne,
                        claire et intuitive.
                    </p>

                    <div className="actions">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="btn btn-light"
                            >
                                Accéder au tableau de bord
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn btn-light"
                                >
                                    Se connecter
                                </Link>

                                <Link
                                    to="/register"
                                    className="btn btn-outline-light"
                                >
                                    Créer un compte
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2>Nos fonctionnalités</h2>

                    <div className="grid grid-3">
                        {features.map(({ id, icon, title, text }) => (
                            <article key={id} className="card feature">
                                <div className="icon" aria-hidden="true">
                                    {icon}
                                </div>

                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section Call To Action */}
            <section className="cta">
                <div className="container">
                    <h2>Prêt à commencer ?</h2>

                    <p>
                        {isAuthenticated
                            ? "Retrouvez toutes vos fonctionnalités dans votre tableau de bord."
                            : "Connectez-vous pour découvrir notre solution de gestion de clinique."}
                    </p>

                    <Link
                        to={isAuthenticated ? "/dashboard" : "/login"}
                        className="btn btn-light"
                    >
                        {isAuthenticated
                            ? "Accéder au tableau de bord"
                            : "Commencer maintenant"}
                    </Link>
                </div>
            </section>

        </main>
    );
}