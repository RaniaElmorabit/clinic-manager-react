import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAppointment, updateAppointment, deleteAppointment } from '../redux/appointmentsSlice';
import { setSearch } from '../redux/searchSlice';
import { openModal, closeModal } from '../redux/modalSlice';
import Modal, { ConfirmDelete } from '../components/Modal';

const STATUSES = ['En attente', 'Confirmé', 'Annulé'];
const badgeClass = (s) => s === 'Confirmé' ? 'badge-success' : s === 'En attente' ? 'badge-warning' : 'badge-error';
const empty = { patientId: '', doctorId: '', date: '', time: '', status: 'En attente' };

function AppointmentForm({ initial, onSave }) {
    const dispatch = useDispatch();
    const patients = useSelector((state) => state.patients);
    const doctors = useSelector((state) => state.doctors);
    const [form, setForm] = useState(initial || empty);
    const [error, setError] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.patientId || !form.doctorId || !form.date || !form.time) {
            setError('Patient, médecin, date et heure sont obligatoires.');
            return;
        }
        onSave({ ...form, patientId: Number(form.patientId), doctorId: Number(form.doctorId) });
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p className="error-text">{error}</p>}
            <div className="form-grid">
                <div className="field"><label>Patient</label>
                    <select name="patientId" value={form.patientId} onChange={handleChange}>
                        <option value="">-- Choisir --</option>
                        {patients.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </div>
                <div className="field"><label>Médecin</label>
                    <select name="doctorId" value={form.doctorId} onChange={handleChange}>
                        <option value="">-- Choisir --</option>
                        {doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                </div>
                <div className="field"><label>Date</label><input name="date" type="date" value={form.date} onChange={handleChange} /></div>
                <div className="field"><label>Heure</label><input name="time" type="time" value={form.time} onChange={handleChange} /></div>
                <div className="field"><label>Statut</label>
                    <select name="status" value={form.status} onChange={handleChange}>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                </div>
            </div>
            <div className="actions modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => dispatch(closeModal())}>Annuler</button>
                <button type="submit" className="btn">{initial ? 'Enregistrer' : 'Planifier'}</button>
            </div>
        </form>
    );
}

function Appointments() {
    const dispatch = useDispatch();
    const patients = useSelector((state) => state.patients);
    const doctors = useSelector((state) => state.doctors);
    const appointments = useSelector((state) => state.appointments);
    const search = useSelector((state) => state.search.appointments);
    const modal = useSelector((state) => state.modal);

    const patientName = (id) => patients.find((p) => p.id === id)?.name || '—';
    const doctorName = (id) => doctors.find((d) => d.id === id)?.name || '—';

    const sorted = [...appointments]
        .filter((a) =>
            (patientName(a.patientId) + doctorName(a.doctorId) + a.date + a.status)
                .toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    const open = (type, item) => dispatch(openModal({ type, page: 'appointments', item }));

    const handleSave = (data) => {
        if (modal.type === 'edit') dispatch(updateAppointment({ ...data, id: modal.item.id }));
        else dispatch(addAppointment({ ...data, id: Date.now() }));
        dispatch(closeModal());
    };

    return (
        <>
            <div className="page-header">
                <div><h1>Rendez-vous</h1><p>{appointments.length} rendez-vous planifié(s)</p></div>
                <div className="header-tools">
                    <div className="search-box">
                        <i className="bi bi-search" aria-hidden="true"></i>
                        <input className="search" placeholder="Rechercher..." value={search}
                        onChange={(e) => dispatch(setSearch({ page: 'appointments', value: e.target.value }))} />
                    </div>
                    <button className="btn btn-gradient" onClick={() => open('add')}>+ Nouveau rendez-vous</button>
                </div>
            </div>

            <div className="card">
                <div className="table-wrap">
                    <table>
                        <thead><tr><th>Patient</th><th>Médecin</th><th>Date</th><th>Heure</th><th>Statut</th><th>Actions</th></tr></thead>
                        <tbody>
                            {sorted.length === 0 && <tr><td colSpan="6" className="empty">Aucun rendez-vous</td></tr>}
                            {sorted.map((a) => (
                                <tr key={a.id}>
                                    <td><strong>{patientName(a.patientId)}</strong></td>
                                    <td>{doctorName(a.doctorId)}</td>
                                    <td>{a.date}</td><td>{a.time}</td>
                                    <td><span className={`badge ${badgeClass(a.status)}`}>{a.status}</span></td>
                                    <td>
                                        <div className="actions">
                                            <button className="btn btn-sm" onClick={() => open('edit', a)}>Modifier</button>
                                            <button className="btn btn-sm btn-danger" onClick={() => open('delete', a)}>Supprimer</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {modal.page === 'appointments' && modal.type === 'add' && (
                <Modal title="Nouveau rendez-vous"><AppointmentForm onSave={handleSave} /></Modal>
            )}
            {modal.page === 'appointments' && modal.type === 'edit' && (
                <Modal title="Modifier le rendez-vous"><AppointmentForm initial={modal.item} onSave={handleSave} /></Modal>
            )}
            {modal.page === 'appointments' && modal.type === 'delete' && (
                <Modal title="Supprimer le rendez-vous">
                    <ConfirmDelete
                        message={`Supprimer le rendez-vous de ${patientName(modal.item.patientId)} le ${modal.item.date} ?`}
                        onConfirm={() => dispatch(deleteAppointment(modal.item.id))}
                    />
                </Modal>
            )}
        </>
    );
}

export default Appointments;
