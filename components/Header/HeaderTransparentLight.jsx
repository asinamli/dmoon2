import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const HeaderTransparentLight = ({ data }) => {
    const [isMenuVisible, setMenuVisible] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState({});
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState({}); // YENİ EKLENEN
    const [isMobile, setIsMobile] = useState(false); // YENİ EKLENEN

    const toggleMobileMenu = () => {
        setMenuVisible(!isMenuVisible);
    };

    const toggleDropdown = (index) => {
        setDropdownOpen(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    // YENİ EKLENEN FONKSİYON
    const toggleMobileDropdown = (index) => {
        setMobileDropdownOpen(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    useEffect(() => {
        // YENİ EKLENEN - MOBİL KONTROL
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth <= 992);
        };

        checkIfMobile();
        window.addEventListener('resize', checkIfMobile);

        const handleOutsideClick = (event) => {
            if (isMenuVisible && !event.target.closest('.header-menu-show, .mobile-menu-toggle')) {
                setMenuVisible(false);
            }
        };

        document.addEventListener('click', handleOutsideClick);

        return () => {
            window.removeEventListener('resize', checkIfMobile); // YENİ EKLENEN
            document.removeEventListener('click', handleOutsideClick);
        };
    }, [isMenuVisible]);

    return (
        <div className={`header header-lg ${isMenuVisible ? 'header-menu-show' : ''} transparent-light`}>
            <div className="container-fluid px-xxl-5">
                {/* Logo */}
                {/* Logo */}
<div className="header-logo">
    <h5 className="uppercase" style={{ 
        color: data.logoColor || '#00797E', // YENİ EKLENEN - Dinamik renk
        margin: 0,
        fontWeight: 'bold',
        fontSize: '24px',
        letterSpacing: '2px'
    }}>
        {data.logoText}
    </h5>
</div>

                {/* Menu */}
                <div className="header-menu nav-link-hover-line">
                    <ul className="nav">
                       {data.menuItems.map((item, index) => (
    <li 
        className={`nav-item ${item.submenu ? 'dropdown' : ''}`} 
        key={index}
        onMouseEnter={() => {
            // GÜNCELLENEN KISIM - SADECE DESKTOP'TA HOVER
            if (!isMobile && item.submenu) {
                setDropdownOpen(prev => ({ ...prev, [index]: true }));
            }
        }}
        onMouseLeave={() => {
            // GÜNCELLENEN KISIM - SADECE DESKTOP'TA HOVER
            if (!isMobile && item.submenu) {
                setDropdownOpen(prev => ({ ...prev, [index]: false }));
            }
        }}
    >
        {item.submenu ? (
            <>
                <a 
                    className={`nav-link dropdown-toggle ${mobileDropdownOpen[index] ? 'active' : ''}`} // GÜNCELLENEN KISIM
                    href="#" 
                    onClick={(e) => {
                        e.preventDefault();
                        // GÜNCELLENEN KISIM - MOBİL VE DESKTOP AYRI KONTROL
                        if (isMobile) {
                            toggleMobileDropdown(index);
                        } else {
                            toggleDropdown(index);
                        }
                    }}
                >
                    {item.text}
                </a>
                <ul className={`dropdown-menu ${
                    // GÜNCELLENEN KISIM - MOBİL VE DESKTOP AYRI KONTROL
                    isMobile 
                        ? (mobileDropdownOpen[index] ? 'show' : '') 
                        : (dropdownOpen[index] ? 'show' : '')
                }`}>
                    {item.submenu.map((subItem, subIndex) => (
                        <li key={subIndex}>
                            <Link className="dropdown-item" href={subItem.href}>
                                {subItem.text}
                            </Link>
                        </li>
                    ))}
                </ul>
            </>
        ) : (
            <Link className="nav-link" href={item.href}>{item.text}</Link>
        )}
    </li>
))}
                    </ul>
                </div>

                {/* Extras */}
                <div className="header-extra ms-4">
                    <ul className="list-inline-lg">
                        {data.socialLinks.map((link, index) => (
                            <li key={index}>
                                <a href={link.href}><i className={link.iconClass}></i></a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mobile Menu Toggle */}
                <button className={`mobile-menu-toggle ${isMenuVisible ? 'toggle-close' : ''}`} onClick={toggleMobileMenu}>
                    <span></span>
                </button>
            </div>
        </div>
    );
};

export default HeaderTransparentLight;