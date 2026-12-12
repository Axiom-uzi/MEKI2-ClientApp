import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar navbar-expand-lg meki-navbar">
            <div className="container-fluid px-4">

                {/* Brand */}
                <NavLink
                    className="navbar-brand meki-logo"
                    to="/"
                    onClick={closeMenu}
                >
                    MEKI<span>.</span>
                </NavLink>

                {/* Mobile menu button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation links */}
                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                        <NavLink
                            className="nav-link"
                            to="/dashboard"
                            onClick={closeMenu}
                        >
                            Overview
                        </NavLink>

                        <NavLink
                            className="nav-link"
                            to="/groups"
                            onClick={closeMenu}
                        >
                            My Groups
                        </NavLink>

                        <NavLink
                            className="nav-link"
                            to="/contributions"
                            onClick={closeMenu}
                        >
                            Contributions
                        </NavLink>

                        <NavLink
                            className="nav-link"
                            to="/notices"
                            onClick={closeMenu}
                        >
                            Notice Board
                        </NavLink>

                        <NavLink
                            className="nav-link"
                            to="/profile"
                            onClick={closeMenu}
                        >
                            Profile
                        </NavLink>

                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;