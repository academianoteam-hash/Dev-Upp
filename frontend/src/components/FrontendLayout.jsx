import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

export default function FrontendLayout({ children, user, role, onLogout }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('sidebar-open');
            if (saved !== null) return saved === 'true';
            return window.innerWidth > 991;
        }
        return true;
    });

    useEffect(() => {
        if (typeof window !== 'undefined') localStorage.setItem('sidebar-open', isSidebarOpen);
    }, [isSidebarOpen]);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 991) setIsSidebarOpen(false);
    }, [location.pathname]);

    const siteName = 'Dev up academy';
    const siteLogo = '/img/dev_up_logo.png'; // Make sure this exists or it will just fail gracefully

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

    const [theme, setTheme] = useState(localStorage.getItem('app-theme') || 'dark');
    
    useEffect(() => {
        localStorage.setItem('app-theme', theme);
    }, [theme]);
    
    const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.al-profile-container')) setIsProfileDropdownOpen(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const NavLink = ({ href, icon, label, exact = false }) => {
        const isActive = exact ? location.pathname === href : location.pathname.startsWith(href);
        return (
            <Link to={href} className={`al-nav-link ${isActive ? 'al-nav-active' : ''}`}>
                <span className="al-nav-icon"><i className={`fas ${icon}`}></i></span>
                <span className="al-nav-label">{label}</span>
                {isActive && <span className="al-nav-indicator"></span>}
            </Link>
        );
    };

    const userInitial = user?.name?.charAt(0)?.toUpperCase() || user?.student_name?.charAt(0)?.toUpperCase() || user?.teacher_name?.charAt(0)?.toUpperCase() || 'U';
    const userName = user?.name || user?.student_name || user?.teacher_name || 'User';
    const userRole = role?.toUpperCase() || 'USER';
    const userEmail = user?.email || '';

    return (
        <div className={`al-root ${theme === 'dark' ? 'al-dark' : 'al-light'} ${isSidebarOpen ? 'al-sidebar-open' : 'al-sidebar-closed'}`}>
            
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div className="al-overlay d-lg-none" onClick={() => setIsSidebarOpen(false)}></div>
            )}

            {/* ─── SIDEBAR ─── */}
            <aside className="al-sidebar">
                <div className="al-sidebar-glow"></div>
                <div className="al-sidebar-inner">
                    {/* Brand */}
                    <div className="al-brand">
                        <Link to="/" className="al-brand-link">
                            <div className="al-brand-ring">
                                {/* Use an icon if logo image fails */}
                                <i className="fas fa-graduation-cap" style={{color: 'white', fontSize: '1.2rem'}}></i>
                            </div>
                        </Link>
                        <div className="al-brand-info">
                            <div className="al-brand-name">{siteName}</div>
                            <div className="al-brand-tag">{role === 'student' ? 'Student Portal' : 'Teacher Portal'}</div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="al-nav custom-scrollbar">
                        {role === 'student' && (
                            <>
                                <div className="al-section-label">My Learning</div>
                                <NavLink href="/student" icon="fa-home" label="نظرة عامة" exact={true} />
                                <NavLink href="/student/schedule" icon="fa-calendar-alt" label="جدولي الأسبوعي" />
                                <NavLink href="/student/payments" icon="fa-credit-card" label="الدفعات والفواتير" />
                            </>
                        )}

                        {role === 'teacher' && (
                            <>
                                <div className="al-section-label">Instructor</div>
                                <NavLink href="/teacher" icon="fa-chalkboard-teacher" label="المجموعات" exact={true} />
                                <NavLink href="/teacher/students" icon="fa-users" label="الطلاب" />
                                <NavLink href="/teacher/schedule" icon="fa-clock" label="الجدول الزمني" />
                            </>
                        )}
                        
                        <div className="al-nav-section-divider" style={{marginTop: 'auto'}}></div>
                        <button onClick={onLogout} className="al-nav-link" style={{width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'right'}}>
                            <span className="al-nav-icon"><i className="fas fa-sign-out-alt text-danger"></i></span>
                            <span className="al-nav-label text-danger">تسجيل الخروج</span>
                        </button>
                    </nav>

                    {/* Sidebar Footer User Mini */}
                    <div className="al-sidebar-user">
                        <div className="al-user-avatar-sm">{userInitial}</div>
                        <div className="al-user-info">
                            <div className="al-user-name-sm">{userName}</div>
                            <div className="al-user-role-sm">{userRole}</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── MAIN CONTENT ─── */}
            <div className="al-main-wrap">

                {/* Top Navbar */}
                <header className="al-topbar">
                    <div className="al-topbar-inner">
                        {/* Left: Actions */}
                        <div className="d-flex align-items-center gap-2">
                            {/* Profile */}
                            <div className="al-profile-container">
                                <button className="al-profile-btn" onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}>
                                    <div className="al-profile-text d-none d-md-block">
                                        <div className="al-profile-name">{userName}</div>
                                        <div className="al-profile-role">{userRole}</div>
                                    </div>
                                    <div className="al-avatar">{userInitial}</div>
                                </button>

                                {/* Dropdown */}
                                <div className={`al-dropdown ${isProfileDropdownOpen ? 'al-dropdown-show' : ''}`}>
                                    <div className="al-dropdown-head">
                                        <div className="al-avatar al-avatar-lg">{userInitial}</div>
                                        <div>
                                            <div className="al-dropdown-name">{userName}</div>
                                            <div className="al-dropdown-email">{userEmail}</div>
                                        </div>
                                    </div>
                                    <div className="al-dropdown-footer">
                                        <button onClick={onLogout} className="al-dropdown-item al-dropdown-logout w-100 text-start border-0">
                                            <i className="fas fa-sign-out-alt"></i> تسجيل الخروج
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Theme Toggle */}
                            <button className="al-theme-btn" onClick={toggleTheme} title="Toggle Theme">
                                <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
                            </button>
                        </div>

                        {/* Right: Toggle */}
                        <div className="d-flex align-items-center gap-3">
                            <button className="al-toggle-btn" onClick={toggleSidebar}>
                                <i className={`fas ${isSidebarOpen ? 'fa-indent' : 'fa-outdent'}`}></i>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="al-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
