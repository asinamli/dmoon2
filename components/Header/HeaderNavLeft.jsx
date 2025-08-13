import Link from 'next/link';
import React, { useEffect, useState } from 'react'

const HeaderNavLeft = ({ data }) => {
    const [isMenuVisible, setMenuVisible] = useState(false);

    const toggleMobileMenu = () => {
        setMenuVisible(!isMenuVisible);
    };

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (isMenuVisible && !event.target.closest('.header-menu-show, .mobile-menu-toggle')) {
                setMenuVisible(false);
            }
        };

        document.addEventListener('click', handleOutsideClick);

        return () => {
            document.removeEventListener('click', handleOutsideClick);
        };
    }, [isMenuVisible]);

    return (
        <div className={`header nav-left ${isMenuVisible ? 'header-menu-show' : ''}`} style={{position: 'relative', zIndex: 1000}}>
            <div className="container-fluid px-xxl-5">
                <div className="header-logo">
                    <h5 className="uppercase" style={{
                        color: data.logoColor || '#00797E',
                        margin: 0,
                        fontWeight: 'bold',
                        fontSize: '20px',
                        letterSpacing: '1px'
                    }}>{data.logoText}</h5>
                </div>
                <div className="header-menu nav-link-hover-line">
                    <ul className="nav">
                        {data.menuItems.map((item, index) => (
                            <li className="nav-item" key={index}>
                                <Link className="nav-link" href={item.href}>{item.text}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="header-extra ms-4">
                    <ul className="list-inline-lg">
                        {data.socialLinks.map((link, index) => (
                            <li key={index}>
                                <a 
                                    href={link.href} 
                                    style={{
                                        color: '#00797E',
                                        fontSize: '18px',
                                        transition: 'all 0.3s ease',
                                        padding: '8px'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.color = '#005f63';
                                        e.target.style.transform = 'scale(1.2)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.color = '#00797E';
                                        e.target.style.transform = 'scale(1)';
                                    }}
                                >
                                    <i className={link.iconClass}></i>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <button className={`mobile-menu-toggle ${isMenuVisible ? 'toggle-close' : ''}`} onClick={toggleMobileMenu}>
                    <span></span>
                </button>
            </div>
        </div>
    )
}

export default HeaderNavLeft