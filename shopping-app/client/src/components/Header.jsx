import React from 'react';

const Header = ({ currentQuestion }) => {
    return (
        <header className="app-header">
            <div className="header-content">
                <div className="logo-badge">
                    <h1 className="font-display" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>
                        Omnes
                    </h1>
                    <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.875rem' }}>/</span>
                    <span className="beta-tag">
                        Beta
                    </span>
                </div>

                {/* Optional: User Profile or Settings could go here */}
                <div style={{ width: '2rem', height: '2rem', borderRadius: '9999px', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', opacity: 0.8 }}></div>
            </div>
        </header>
    );
};

export default Header;
