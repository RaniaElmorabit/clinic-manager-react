import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addDoctor, updateDoctor, deleteDoctor } from '../redux/doctorsSlice';
import { setSearch } from '../redux/searchSlice';
import { openModal, closeModal } from '../redux/modalSlice';
import Modal, { ConfirmDelete } from '../components/Modal';

const empty = { name: '', specialty: '', phone: '', email: '' };

function DoctorForm({ initial, onSave }) {
    const dispatch = useDispatch();
    const [form, setForm] = useState(initial || empty);
    const [error, setError] = useState('');

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.specialty.trim()) {
            setError('Nom et spécialité sont obligatoires.');
            return;
        }
        onSave({
        ...form,
        name: form.name.trim().toLowerCase().startsWith('dr.')
            ? form.name.trim()
            : `Dr. ${form.name.trim()}`
                });
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <p className="error-text">{error}</p>}
            <div className="form-grid">
                <div className="field"><label>Nom</label><input name="name" value={form.name} onChange={handleChange} autoFocus /></div>
                <div className="field">
                    <label>Spécialité</label>
                    <select name="specialty" value={form.specialty} onChange={handleChange}>
                        <option value="">-- Choisir une spécialité --</option>
                        <option value="Médecine générale">Médecine générale</option>
                        <option value="Cardiologie">Cardiologie</option>
                        <option value="Pédiatrie">Pédiatrie</option>
                        <option value="Dermatologie">Dermatologie</option>
                        <option value="Neurologie">Neurologie</option>
                        <option value="Gynécologie">Gynécologie</option>
                        <option value="Ophtalmologie">Ophtalmologie</option>
                        <option value="Psychiatrie">Psychiatrie</option>
                        <option value="Orthopédie">Orthopédie</option>
                        <option value="Radiologie">Radiologie</option>
                        <option value="Endocrinologie">Endocrinologie</option>
                        <option value="ORL">ORL</option>
                        <option value="Urologie">Urologie</option>
                    </select>
            </div>
                <div className="field"><label>Téléphone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
                <div className="field"><label>Email</label><input name="email" type="email" value={form.email} onChange={handleChange} /></div>
            </div>
            <div className="actions modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => dispatch(closeModal())}>Annuler</button>
                <button type="submit" className="btn">{initial ? 'Enregistrer' : 'Ajouter'}</button>
            </div>
        </form>
    );
}

function Doctors() {
    const dispatch = useDispatch();
    const doctors = useSelector((state) => state.doctors);
    const search = useSelector((state) => state.search.doctors);
    const modal = useSelector((state) => state.modal);

    const filtered = doctors.filter((d) =>
        (d.name + d.specialty + d.email).toLowerCase().includes(search.toLowerCase())
    );

    const open = (type, item) => dispatch(openModal({ type, page: 'doctors', item }));

    const handleSave = (data) => {
        if (modal.type === 'edit') dispatch(updateDoctor({ ...data, id: modal.item.id }));
        else dispatch(addDoctor({ ...data, id: Date.now() }));
        dispatch(closeModal());
    };

    return (
        <>
            <div className="page-header">
                <div><h1>Médecins</h1><p>{doctors.length} médecin(s) dans l'équipe</p></div>
                <div className="header-tools">
                    <div className="search-box">
                        <i className="bi bi-search" aria-hidden="true"></i>
                        <input className="search" placeholder="Rechercher..." value={search}
                        onChange={(e) => dispatch(setSearch({ page: 'doctors', value: e.target.value }))} />
                    </div>
                    <button className="btn btn-gradient" onClick={() => open('add')}>+ Ajouter un médecin</button>
                </div>
            </div>

            <div className="grid grid-3">
                {filtered.length === 0 && <div className="card empty">Aucun médecin trouvé</div>}
                {filtered.map((d) => (
                    <div key={d.id} className="card member" style={{ textAlign: 'left' }}>
                        <div className="avatar" style={{ margin: '0 0 12px' }}>{d.name.replace('Dr. ', '')[0]}</div>
                        <h3>{d.name}</h3>
                        <span className="badge" style={{ background: 'rgba(15,181,165,.15)', color: 'var(--primary)' }}>{d.specialty}</span>
                        <p style={{ margin: '12px 0' }}><i className="bi bi-telephone" aria-hidden="true"></i> {d.phone}<br /><i className="bi bi-envelope" aria-hidden="true"></i> {d.email}</p>
                        <div className="actions">
                            <button className="btn btn-sm" onClick={() => open('edit', d)}>Modifier</button>
                            <button className="btn btn-sm btn-danger" onClick={() => open('delete', d)}>Supprimer</button>
                        </div>
                    </div>
                ))}
            </div>

            {modal.page === 'doctors' && modal.type === 'add' && (
                <Modal title="Ajouter un médecin"><DoctorForm onSave={handleSave} /></Modal>
            )}
            {modal.page === 'doctors' && modal.type === 'edit' && (
                <Modal title="Modifier le médecin"><DoctorForm initial={modal.item} onSave={handleSave} /></Modal>
            )}
            {modal.page === 'doctors' && modal.type === 'delete' && (
                <Modal title="Supprimer le médecin">
                    <ConfirmDelete message={`Supprimer ${modal.item.name} ?`} onConfirm={() => dispatch(deleteDoctor(modal.item.id))} />
                </Modal>
            )}
        </>
    );
}

export default Doctors;
