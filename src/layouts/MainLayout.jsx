import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';

function MainLayout() {
    return (
        <div className="meki-app">

            {/* Main Navigation */}
            <Navbar />

            {/* Page Content */}
            <main className="meki-main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default MainLayout