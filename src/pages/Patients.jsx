import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPatient, updatePatient, deletePatient } from '../redux/patientsSlice';
import { setSearch } from '../redux/searchSlice';
import { openModal, closeModal } from '../redux/modalSlice';
import Modal, { ConfirmDelete } from '../components/Modal';

const empty = { name: '', age: '', gender: 'Female', phone: '', email: '', address: '' };
const badgeClass = (s) => s === 'Confirmé' ? 'badge-success' : s === 'En attente' ? 'badge-warning' : 'badge-error';

// Formulaire (ajout / modification)
function PatientForm({ initial, onSave }) {
    const dispatch = useDispatch();
    const [form, setForm] = useState(initial || empty);
    const [error, setError] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.age || !form.phone.trim()) {
            setError('Nom, âge et téléphone sont obligatoires.');
            return;
        }
        onSave({ ...form, age: Number(form.age) });
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p className="error-text">{error}</p>}
            <div className="form-grid">
                <div className="field"><label>Nom</label><input name="name" value={form.name} onChange={handleChange} autoFocus /></div>
                <div className="field"><label>Âge</label><input name="age" type="number" min="0" value={form.age} onChange={handleChange} /></div>
                <div className="field"><label>Genre</label>
                    <select name="gender" value={form.gender} onChange={handleChange}>
                        <option>Female</option><option>Male</option>
                    </select>
                </div>
                <div className="field"><label>Téléphone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
                <div className="field"><label>Email</label><input name="email" type="email" value={form.email} onChange={handleChange} /></div>
                <div className="field"><label>Adresse</label><input name="address" value={form.address} onChange={handleChange} /></div>
            </div>
            <div className="actions modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => dispatch(closeModal())}>Annuler</button>
                <button type="submit" className="btn">{initial ? 'Enregistrer' : 'Ajouter'}</button>
            </div>
        </form>
    );
}

// Fiche détaillée (modal "Voir")
function PatientDetails({ patient }) {
    const dispatch = useDispatch();
    const doctors = useSelector((state) => state.doctors);
    const appointments = useSelector((state) => state.appointments).filter((a) => a.patientId === patient.id);
    const doctorName = (id) => doctors.find((d) => d.id === id)?.name || '—';

    return (
        <>
            <div className="detail-head">
                <div className="avatar">{patient.name[0]}</div>
                <div><h3 style={{ margin: 0 }}>{patient.name}</h3><small style={{ color: 'var(--muted)' }}>Patient #{patient.id}</small></div>
            </div>
            <div className="detail-list">
                <div className="detail-row"><span>Âge</span><strong>{patient.age} ans</strong></div>
                <div className="detail-row"><span>Genre</span><strong>{patient.gender}</strong></div>
                <div className="detail-row"><span>Téléphone</span><strong>{patient.phone}</strong></div>
                <div className="detail-row"><span>Email</span><strong>{patient.email || '—'}</strong></div>
                <div className="detail-row"><span>Adresse</span><strong>{patient.address || '—'}</strong></div>
            </div>

            <strong>Rendez-vous ({appointments.length})</strong>
            <ul className="mini-list">
                {appointments.length === 0 && <li>Aucun rendez-vous</li>}
                {appointments.map((a) => (
                    <li key={a.id}>
                        <span>{a.date} à {a.time} — {doctorName(a.doctorId)}</span>
                        <span className={`badge ${badgeClass(a.status)}`}>{a.status}</span>
                    </li>
                ))}
            </ul>

            <div className="actions modal-footer" style={{ marginTop: 16 }}>
                <button className="btn btn-outline" onClick={() => dispatch(closeModal())}>Fermer</button>
                <button className="btn" onClick={() => dispatch(openModal({ type: 'edit', page: 'patients', item: patient }))}>Modifier</button>
            </div>
        </>
    );
}

function Patients() {
    const dispatch = useDispatch();
    const patients = useSelector((state) => state.patients);
    const search = useSelector((state) => state.search.patients);
    const modal = useSelector((state) => state.modal);

    const filtered = patients.filter((p) =>
        (p.name + p.email + p.phone).toLowerCase().includes(search.toLowerCase())
    );

    const open = (type, item) => dispatch(openModal({ type, page: 'patients', item }));

    const handleSave = (data) => {
        if (modal.type === 'edit') dispatch(updatePatient({ ...data, id: modal.item.id }));
        else dispatch(addPatient({ ...data, id: Date.now() }));
        dispatch(closeModal());
    };

    const isOpen = (type) => modal.page === 'patients' && modal.type === type;

    return (
        <>
            <div className="page-header">
                <div><h1>Patients</h1><p>{patients.length} patient(s) enregistré(s)</p></div>
                <div className="header-tools">
                    <div className="search-box">
                        <i className="bi bi-search" aria-hidden="true"></i>
                        <input className="search" placeholder="Rechercher..." value={search}
                        onChange={(e) => dispatch(setSearch({ page: 'patients', value: e.target.value }))} />
                    </div>
                    <button className="btn btn-gradient" onClick={() => open('add')}>+ Ajouter un patient</button>
                </div>
            </div>

            <div className="card">
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr><th>Nom</th><th>Âge</th><th>Téléphone</th><th>Email</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 && (
                                <tr><td colSpan="5" className="empty">Aucun patient trouvé</td></tr>
                            )}
                            {filtered.map((p) => (
                                <tr key={p.id}>
                                    <td><strong>{p.name}</strong></td>
                                    <td>{p.age}</td>
                                    <td>{p.phone}</td>
                                    <td>{p.email}</td>
                                    <td>
                                        <div className="actions">
                                            <button className="btn btn-sm btn-light" style={{ border: '1.5px solid var(--primary)' }} onClick={() => open('view', p)}>Voir</button>
                                            <button className="btn btn-sm" onClick={() => open('edit', p)}>Modifier</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => open('delete', p)}>Supprimer</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isOpen('add') && (
                <Modal title="Ajouter un patient"><PatientForm onSave={handleSave} /></Modal>
            )}
            {isOpen('edit') && (
                <Modal title="Modifier le patient"><PatientForm initial={modal.item} onSave={handleSave} /></Modal>
            )}
            {isOpen('view') && (
                <Modal title="Informations du patient"><PatientDetails patient={modal.item} /></Modal>
            )}
            {isOpen('delete') && (
                <Modal title="Supprimer le patient">
                    <ConfirmDelete
                        message={`Supprimer ${modal.item.name} ?`}
                        onConfirm={() => dispatch(deletePatient(modal.item.id))}
                    />
                </Modal>
            )}
        </>
    );
}

export default Patients;
