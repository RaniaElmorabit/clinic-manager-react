import { useSelector } from 'react-redux';

const badgeClass = (s) => s === 'Confirmé' ? 'badge-success' : s === 'En attente' ? 'badge-warning' : 'badge-error';

function Dashboard() {
    const user = useSelector((state) => state.auth.user);
    const patients = useSelector((state) => state.patients);
    const doctors = useSelector((state) => state.doctors);
    const appointments = useSelector((state) => state.appointments);

    const pending = appointments.filter((a) => a.status === 'En attente').length;
    const upcoming = [...appointments].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 5);

    const patientName = (id) => patients.find((p) => p.id === id)?.name || '—';
    const doctorName = (id) => doctors.find((d) => d.id === id)?.name || '—';

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Bonjour {user?.name} <i className="bi bi-emoji-smile" aria-hidden="true"></i></h1>
                    <p>Voici un aperçu de ta clinique aujourd'hui.</p>
                </div>
            </div>

            <div className="grid grid-4" style={{ marginBottom: 22 }}>
                <div className="card stat s1"><div className="num">{patients.length}</div><div className="label">Patients</div></div>
                <div className="card stat s2"><div className="num">{doctors.length}</div><div className="label">Médecins</div></div>
                <div className="card stat s3"><div className="num">{appointments.length}</div><div className="label">Rendez-vous</div></div>
                <div className="card stat s4"><div className="num">{pending}</div><div className="label">En attente</div></div>
            </div>

            <div className="card">
                <h3>Prochains rendez-vous</h3>
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>Patient</th><th>Médecin</th><th>Date</th><th>Heure</th><th>Statut</th></tr></thead>
                        <tbody>
                            {upcoming.length === 0 && <tr><td colSpan="5" className="empty">Aucun rendez-vous</td></tr>}
                            {upcoming.map((a) => (
                                <tr key={a.id}>
                                    <td>{patientName(a.patientId)}</td>
                                    <td>{doctorName(a.doctorId)}</td>
                                    <td>{a.date}</td>
                                    <td>{a.time}</td>
                                    <td><span className={`badge ${badgeClass(a.status)}`}>{a.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

export default Dashboard;
