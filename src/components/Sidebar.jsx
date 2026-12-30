import { NavLink } from 'react-router-dom';

function Sidebar() {
    return (
        <aside className="sidebar">
            <h4>Menu</h4>
            <NavLink to="/dashboard"><i className="bi bi-speedometer2" aria-hidden="true"></i> Dashboard</NavLink>
            <NavLink to="/patients"><i className="bi bi-people" aria-hidden="true"></i> Patients</NavLink>
            <NavLink to="/doctors"><i className="bi bi-heart-pulse" aria-hidden="true"></i> Médecins</NavLink>
            <NavLink to="/appointments"><i className="bi bi-calendar-event" aria-hidden="true"></i> Rendez-vous</NavLink>
        </aside>
    );
}

export default Sidebar;
