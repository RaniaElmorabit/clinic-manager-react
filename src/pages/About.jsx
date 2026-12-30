const team = [
    { name: 'Rania El Morabit', role: 'Redux store, Auth & Login' },
    { name: 'Salma Gheziel', role: 'Patients, Register & Navbar' },
    { name: 'Yassmine Arrab', role: 'Médecins, Dashboard & Sidebar' },
    { name: 'Yassmine Ben Yerou', role: 'Rendez-vous & Routing' },
];

function About() {
    return (
        <div className="section">
            <div className="container">
                <h2>À propos de Health care NABD</h2>
                <div className="card" style={{ marginBottom: 28 }}>
                    <p>
                        Health care NABD est une application de gestion de clinique réalisée avec React et Redux.
                        Elle permet de gérer les patients, les médecins et les rendez-vous depuis une interface unique.
                    </p>
                </div>

                <h2>L'équipe</h2>
                <div className="grid grid-4">
                    {team.map((m) => (
                        <div key={m.name} className="card member">
                            <div className="avatar">{m.name[0]}</div>
                            <h3>{m.name}</h3>
                            <small>{m.role}</small>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default About;
