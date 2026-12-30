import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { closeModal } from '../redux/modalSlice';

// Petite fenêtre centrée, fond flou. Fermeture: bouton de fermeture, clic dehors ou touche Échap.
function Modal({ title, children }) {
    const dispatch = useDispatch();

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') dispatch(closeModal()); };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [dispatch]);

    return (
        <div className="modal-overlay" onClick={() => dispatch(closeModal())}>
            <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{title}</h3>
                    <button className="modal-close" aria-label="Fermer" onClick={() => dispatch(closeModal())}><i className="bi bi-x-lg" aria-hidden="true"></i></button>
                </div>
                <div className="modal-body">{children}</div>
            </div>
        </div>
    );
}

// Contenu "Confirmer la suppression" à mettre dans <Modal>
export function ConfirmDelete({ message, onConfirm }) {
    const dispatch = useDispatch();
    return (
        <>
            <p className="confirm-text">{message}</p>
            <p style={{ color: 'var(--muted)', marginTop: 0 }}>Cette action est définitive.</p>
            <div className="actions modal-footer">
                <button className="btn btn-outline" onClick={() => dispatch(closeModal())}>Annuler</button>
                <button className="btn btn-danger" onClick={() => { onConfirm(); dispatch(closeModal()); }}>Supprimer</button>
            </div>
        </>
    );
}

export default Modal;
