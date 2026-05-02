import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="footer-content">
                <h2 className="footer-title">READY TO DOMINATE?</h2>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=shubhadeepmahato123@gmail.com" target="_blank" rel="noopener noreferrer" className="btn pulse-btn hover-target">EMAIL US</a>
                    <a href="https://www.instagram.com/drop_notch/" target="_blank" rel="noopener noreferrer" className="btn pulse-btn hover-target">DM US ON IG</a>
                </div>
            </div>
            <div className="footer-bottom tech-text">
                &copy; 2026 DROPNOTCH MEDIA. ALL RIGHTS RESERVED.
            </div>
        </footer>
    );
};

export default Footer;
