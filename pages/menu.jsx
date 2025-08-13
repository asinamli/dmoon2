import { Footer1, HeaderNavLeft, ScrollToTop } from '@/components'
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import Head from 'next/head'
import React, { useState, useEffect } from 'react'

export default function Menu() {
    const [expandedProduct, setExpandedProduct] = useState(null);
    const [visibleItems, setVisibleItems] = useState([]);

    const coffeeProducts = [
        {
            id: 1,
            name: "Americano",
            emoji: "☕",
            price: "25₺",
            description: "Klasik siyah kahve",
            ingredients: ["Espresso", "Sıcak su"]
        },
        {
            id: 2,
            name: "Cappuccino",
            emoji: "🤍",
            price: "30₺",
            description: "Espresso ve süt köpüğü",
            ingredients: ["Espresso", "Buharlanmış süt", "Süt köpüğü"]
        },
        {
            id: 3,
            name: "Latte",
            emoji: "🥛",
            price: "32₺",
            description: "Kremalı süt kahvesi",
            ingredients: ["Espresso", "Buharlanmış süt", "Az süt köpüğü"]
        },
        {
            id: 4,
            name: "Mocha",
            emoji: "🍫",
            price: "35₺",
            description: "Çikolatalı kahve",
            ingredients: ["Espresso", "Çikolata sosu", "Buharlanmış süt", "Krema"]
        },
        {
            id: 5,
            name: "Macchiato",
            emoji: "🎯",
            price: "28₺",
            description: "Espresso üstü süt köpüğü",
            ingredients: ["Espresso", "Süt köpüğü"]
        },
        {
            id: 6,
            name: "Flat White",
            emoji: "☁️",
            price: "33₺",
            description: "Güçlü espresso, mikroköpük",
            ingredients: ["Çift espresso", "Mikroköpük süt"]
        },
        {
            id: 7,
            name: "Türk Kahvesi",
            emoji: "�",
            price: "20₺",
            description: "Geleneksel Türk kahvesi",
            ingredients: ["Öğütülmüş kahve", "Su", "Şeker (isteğe bağlı)"]
        },
        {
            id: 8,
            name: "Filtre Kahve",
            emoji: "💧",
            price: "22₺",
            description: "Hafif ve aromalı",
            ingredients: ["Özel harman kahve", "Filtre demleme"]
        }
    ];

    const dessertProducts = [
        {
            id: 9,
            name: "Cheesecake",
            emoji: "🧀",
            price: "45₺",
            description: "Kremsi cheesecake",
            ingredients: ["Krem peynir", "Yumurta", "Şeker", "Bisküvi tabanı", "Vanilin"]
        },
        {
            id: 10,
            name: "Tiramisu",
            emoji: "🍫",
            price: "48₺",
            description: "İtalyan klasiği",
            ingredients: ["Mascarpone", "Ladyfinger bisküvi", "Espresso", "Kakao"]
        },
        {
            id: 11,
            name: "Brownie",
            emoji: "🔥",
            price: "35₺",
            description: "Sıcak çikolatalı",
            ingredients: ["Bitter çikolata", "Tereyağı", "Yumurta", "Un", "Ceviz"]
        },
        {
            id: 12,
            name: "Profiterol",
            emoji: "⭐",
            price: "40₺",
            description: "Çikolata soslu",
            ingredients: ["Choux hamuru", "Krema", "Çikolata sosu"]
        },
        {
            id: 13,
            name: "Milföy Tatlısı",
            emoji: "🥐",
            price: "38₺",
            description: "Katmerli hamur tatlısı",
            ingredients: ["Milföy hamuru", "Muhallebi", "Şeker", "Fıstık"]
        },
        {
            id: 14,
            name: "Sufle",
            emoji: "🌪️",
            price: "42₺",
            description: "Hafif ve havadar",
            ingredients: ["Çikolata", "Yumurta akı", "Şeker", "Krema"]
        },
        {
            id: 15,
            name: "Magnolia",
            emoji: "🍓",
            price: "44₺",
            description: "Meyveli pasta",
            ingredients: ["Pandispanya", "Krema", "Mevsim meyveleri", "Jelatin"]
        },
        {
            id: 16,
            name: "Ekler",
            emoji: "🍯",
            price: "32₺",
            description: "Krema dolgulu",
            ingredients: ["Choux hamuru", "Pastane kreması", "Pudra şekeri"]
        }
    ];

    const toggleProductDetail = (productId) => {
        setExpandedProduct(expandedProduct === productId ? null : productId);
    };

    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const productId = entry.target.getAttribute('data-product-id');
                    if (productId) {
                        console.log('Product görünür oldu:', productId); // Debug
                        setVisibleItems(prev => {
                            if (!prev.includes(productId)) {
                                console.log('Eklenen product:', productId); // Debug
                                return [...prev, productId];
                            }
                            return prev;
                        });
                    }
                }
            });
        }, observerOptions);

        // Observer'ı daha sonra çalıştır
        const timer = setTimeout(() => {
            const menuItems = document.querySelectorAll('.menu-item-card');
            menuItems.forEach((item) => observer.observe(item));
        }, 100);

        return () => {
            clearTimeout(timer);
            const menuItems = document.querySelectorAll('.menu-item-card');
            menuItems.forEach((item) => observer.unobserve(item));
        };
    }, []);
    return (
        <>
            <Head>
                <title>Lezzetli Premium Menümüz - D'Moon Patisserie</title>
                <meta name="description" content="D'Moon Patisserie'nin özel kahve karışımları ve el yapımı tatlıları. Premium lezzetler, günlük taze ürünler." />
                <meta name="keywords" content="dmoon premium menu, özel kahve, el yapımı tatlılar, luxury cafe, istanbul patisserie" />
            </Head>

            <HeaderNavLeft data={headerData.business} />

            <style jsx global>{`
                    @keyframes luxuryGlow {
                        0%, 100% { box-shadow: 0 0 30px rgba(0, 121, 126, 0.1); }
                        50% { box-shadow: 0 0 50px rgba(0, 121, 126, 0.2); }
                    }
                    
                    @keyframes premiumFloat {
                        0%, 100% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(-15px) rotate(3deg); }
                    }
                    
                    @keyframes elegantFade {
                        0% { opacity: 0; transform: translateY(40px); }
                        100% { opacity: 1; transform: translateY(0); }
                    } 
                        }
                        to { 
                            opacity: 1; 
                            transform: translateY(0) scale(1); 
                        }
                    }
                    
                    @keyframes slideInLeft {
                        0% { 
                            opacity: 0; 
                            transform: translateX(-100px) scale(0.8); 
                        }
                        100% { 
                            opacity: 1; 
                            transform: translateX(0) scale(1); 
                        }
                    }
                    
                    @keyframes slideInRight {
                        0% { 
                            opacity: 0; 
                            transform: translateX(100px) scale(0.8); 
                        }
                        100% { 
                            opacity: 1; 
                            transform: translateX(0) scale(1); 
                        }
                    }
                    
                    @keyframes float {
                        0%, 100% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(-20px) rotate(5deg); }
                    }
                    
                    @keyframes shimmer {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(100%); }
                    }
                    
                    .menu-item-card {
                        opacity: 0;
                        transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    }
                    
                    .menu-item-card:not(.visible-left):not(.visible-right) {
                        transform: translateX(-100px) scale(0.8);
                    }
                    
                    .coffee-card:not(.visible-left) {
                        transform: translateX(-100px) scale(0.8);
                    }
                    
                    .dessert-card:not(.visible-right) {
                        transform: translateX(100px) scale(0.8);
                    }
                    
                    .menu-item-card.visible-left {
                        animation: slideInLeft 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
                    }
                    
                    .menu-item-card.visible-right {
                        animation: slideInRight 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
                    }
                    
                    .menu-item-card:hover .shimmer-effect {
                        animation: shimmer 0.8s ease-out;
                    }
                    
                    .menu-item-card:hover .arrow-indicator {
                        opacity: 1 !important;
                        transform: translateX(5px);
                    }
                    
                    .arrow-indicator {
                        transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    }
                `}</style>

            <HeaderNavLeft data={headerData.business} />

            <main style={{position: 'relative', zIndex: 1}}>
                <section className="hero-page" style={{
                    paddingTop: '120px', 
                    paddingBottom: '80px', 
                    background: 'linear-gradient(135deg, #f8f9fa 0%, #e8f5f5 50%, #f0f8f8 100%)',
                    color: '#333',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Premium Background Elements */}
                    <div style={{
                        position: 'absolute',
                        top: '10%',
                        left: '5%',
                        width: '100px',
                        height: '100px',
                        background: 'radial-gradient(circle, rgba(0, 121, 126, 0.1) 0%, transparent 70%)',
                        borderRadius: '50%',
                        animation: 'premiumFloat 8s ease-in-out infinite'
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        top: '20%',
                        right: '10%',
                        width: '150px',
                        height: '150px',
                        background: 'radial-gradient(circle, rgba(0, 121, 126, 0.05) 0%, transparent 70%)',
                        borderRadius: '50%',
                        animation: 'premiumFloat 10s ease-in-out infinite -3s'
                    }}></div>
                    
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <div style={{
                                    fontSize: '64px', 
                                    marginBottom: '30px',
                                    animation: 'elegantFade 1s ease-out',
                                    textShadow: '0 5px 15px rgba(0, 121, 126, 0.1)'
                                }}>☕🍰</div>
                                <h1 style={{
                                    color: '#00797E', 
                                    marginBottom: '25px', 
                                    fontSize: '52px', 
                                    fontWeight: 'bold',
                                    textShadow: '0 5px 20px rgba(0, 121, 126, 0.1)',
                                    animation: 'elegantFade 1s ease-out 0.3s both'
                                }}>Lezzetli Menümüz</h1>
                                <p style={{
                                    fontSize: '20px', 
                                    color: '#666',
                                    maxWidth: '600px',
                                    margin: '0 auto',
                                    lineHeight: '1.6',
                                    animation: 'elegantFade 1s ease-out 0.6s both'
                                }}>Özenle seçilmiş kahve çekirdekleri ve günlük taze el yapımı tatlılarımızla size unutulmaz lezzetler sunuyoruz</p>
                                
                                {/* Premium Decorative Line */}
                                <div style={{
                                    width: '100px',
                                    height: '3px',
                                    background: 'linear-gradient(90deg, transparent, #00797E, transparent)',
                                    margin: '30px auto',
                                    borderRadius: '2px',
                                    animation: 'luxuryGlow 2s ease-in-out infinite'
                                }}></div>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{
                    padding: '100px 0', 
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fffe 50%, #f0f8f8 100%)', 
                    color: '#333', 
                    position: 'relative', 
                    overflow: 'hidden'
                }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <div style={{marginBottom: '50px', textAlign: 'center'}}>
                                    <div style={{
                                        fontSize: '72px', 
                                        marginBottom: '25px',
                                        animation: 'premiumFloat 6s ease-in-out infinite',
                                        filter: 'drop-shadow(0 5px 15px rgba(0, 121, 126, 0.1))'
                                    }}>☕</div>
                                    <h2 style={{
                                        color: '#00797E', 
                                        marginBottom: '40px', 
                                        fontSize: '40px',
                                        fontWeight: 'bold',
                                        textShadow: '0 5px 15px rgba(0, 121, 126, 0.1)',
                                        animation: 'elegantFade 1s ease-out 0.3s both'
                                    }}>Premium Kahve Çeşitlerimiz</h2>
                                </div>
                                
                                {coffeeProducts.map((product, index) => (
                                    <div 
                                        key={product.id}
                                        data-product-id={product.id}
                                        className={`menu-item-card coffee-card ${visibleItems.includes(product.id.toString()) ? 'visible-left' : ''}`}
                                        style={{
                                            marginBottom: '30px', 
                                            padding: '30px', 
                                            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)',
                                            backdropFilter: 'blur(15px)',
                                            borderRadius: '20px',
                                            border: '1px solid rgba(0, 121, 126, 0.15)',
                                            boxShadow: '0 15px 35px rgba(0, 121, 126, 0.1)',
                                            transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            animationDelay: `${index * 0.1}s`
                                        }}
                                        onClick={() => toggleProductDetail(product.id)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateX(12px) translateY(-8px) scale(1.03)';
                                            e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.15)';
                                            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 121, 126, 0.08) 0%, rgba(248, 249, 250, 0.95) 100%)';
                                            e.currentTarget.style.borderColor = 'rgba(0, 121, 126, 0.3)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateX(0) translateY(0) scale(1)';
                                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 121, 126, 0.1)';
                                            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)';
                                            e.currentTarget.style.borderColor = 'rgba(0, 121, 126, 0.15)';
                                        }}
                                    >
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <div style={{flex: 1}}>
                                                <h4 style={{color: '#00797E', fontSize: '20px', marginBottom: '8px', transition: 'all 0.3s ease'}}>
                                                    {product.emoji} {product.name}
                                                </h4>
                                                <p style={{fontSize: '14px', color: '#666', marginBottom: '12px', lineHeight: '1.4'}}>{product.description}</p>
                                                <div style={{fontSize: '18px', fontWeight: 'bold', color: '#00797E'}}>{product.price}</div>
                                            </div>
                                            <div 
                                                className="arrow-indicator"
                                                style={{
                                                    opacity: '0.4',
                                                    fontSize: '24px',
                                                    color: '#00797E',
                                                    marginLeft: '20px',
                                                    transform: expandedProduct === product.id ? 'rotate(90deg)' : 'rotate(0deg)',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                →
                                            </div>
                                        </div>
                                        
                                        {/* Expanded Product Details - Same Box */}
                                        {expandedProduct === product.id && (
                                            <div style={{
                                                marginTop: '20px',
                                                paddingTop: '20px',
                                                borderTop: '1px solid #00797E40',
                                                animation: 'slideUp 0.4s ease-out'
                                            }}>
                                                <h5 style={{color: '#00797E', marginBottom: '15px', fontSize: '16px'}}>
                                                    🥘 İçerikler
                                                </h5>
                                                <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
                                                    {product.ingredients.map((ingredient, index) => (
                                                        <li key={index} style={{
                                                            color: '#666',
                                                            padding: '4px 0',
                                                            fontSize: '14px'
                                                        }}>
                                                            • {ingredient}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        
                                        {/* Subtle glow effect on hover */}
                                        <div 
                                            className="shimmer-effect"
                                            style={{
                                                position: 'absolute',
                                                top: '-50%',
                                                right: '-50%',
                                                width: '200%',
                                                height: '200%',
                                                background: 'linear-gradient(45deg, transparent, rgba(0, 121, 126, 0.1), transparent)',
                                                transform: 'translateX(-100%)',
                                                pointerEvents: 'none'
                                            }} 
                                        />
                                    </div>
                                ))}
                            </div>

                            <div className="col-md-6">
                                <div style={{marginBottom: '50px', textAlign: 'center'}}>
                                    <div style={{
                                        fontSize: '72px', 
                                        marginBottom: '25px',
                                        animation: 'premiumFloat 6s ease-in-out infinite -2s',
                                        filter: 'drop-shadow(0 5px 15px rgba(0, 121, 126, 0.1))'
                                    }}>🍰</div>
                                    <h2 style={{
                                        color: '#00797E', 
                                        marginBottom: '40px', 
                                        fontSize: '40px',
                                        fontWeight: 'bold',
                                        textShadow: '0 5px 15px rgba(0, 121, 126, 0.1)',
                                        animation: 'elegantFade 1s ease-out 0.6s both'
                                    }}>El Yapımı Premium Tatlılarımız</h2>
                                </div>

                                {dessertProducts.map((product, index) => (
                                    <div 
                                        key={product.id}
                                        data-product-id={product.id}
                                        className={`menu-item-card dessert-card ${visibleItems.includes(product.id.toString()) ? 'visible-right' : ''}`}
                                        style={{
                                            marginBottom: '30px', 
                                            padding: '30px', 
                                            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)',
                                            backdropFilter: 'blur(15px)',
                                            borderRadius: '20px',
                                            border: '1px solid rgba(0, 121, 126, 0.15)',
                                            boxShadow: '0 15px 35px rgba(0, 121, 126, 0.1)',
                                            transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            animationDelay: `${index * 0.1}s`
                                        }}
                                        onClick={() => toggleProductDetail(product.id)}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateX(-12px) translateY(-8px) scale(1.03)';
                                            e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.15)';
                                            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 121, 126, 0.08) 0%, rgba(248, 249, 250, 0.95) 100%)';
                                            e.currentTarget.style.borderColor = 'rgba(0, 121, 126, 0.3)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateX(0) translateY(0) scale(1)';
                                            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 121, 126, 0.1)';
                                            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,249,250,0.95) 100%)';
                                            e.currentTarget.style.borderColor = 'rgba(0, 121, 126, 0.15)';
                                            e.currentTarget.style.borderColor = '#00797E20';
                                        }}
                                    >
                                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                            <div style={{flex: 1}}>
                                                <h4 style={{color: '#00797E', fontSize: '20px', marginBottom: '8px', transition: 'all 0.3s ease'}}>
                                                    {product.emoji} {product.name}
                                                </h4>
                                                <p style={{fontSize: '14px', color: '#666', marginBottom: '12px', lineHeight: '1.4'}}>{product.description}</p>
                                                <div style={{fontSize: '18px', fontWeight: 'bold', color: '#00797E'}}>{product.price}</div>
                                            </div>
                                            <div 
                                                className="arrow-indicator"
                                                style={{
                                                    opacity: '0.4',
                                                    fontSize: '24px',
                                                    color: '#DAA520',
                                                    marginLeft: '20px',
                                                    transform: expandedProduct === product.id ? 'rotate(90deg)' : 'rotate(0deg)',
                                                    transition: 'all 0.3s ease'
                                                }}
                                            >
                                                →
                                            </div>
                                        </div>
                                        
                                        {/* Expanded Product Details - Same Box */}
                                        {expandedProduct === product.id && (
                                            <div style={{
                                                marginTop: '20px',
                                                paddingTop: '20px',
                                                borderTop: '1px solid #00797E40',
                                                animation: 'slideUp 0.4s ease-out'
                                            }}>
                                                <h5 style={{color: '#00797E', marginBottom: '15px', fontSize: '16px'}}>
                                                    🥘 İçerikler
                                                </h5>
                                                <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
                                                    {product.ingredients.map((ingredient, index) => (
                                                        <li key={index} style={{
                                                            color: '#666',
                                                            padding: '4px 0',
                                                            fontSize: '14px'
                                                        }}>
                                                            • {ingredient}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        
                                        {/* Subtle glow effect on hover */}
                                        <div 
                                            className="shimmer-effect"
                                            style={{
                                                position: 'absolute',
                                                top: '-50%',
                                                left: '-50%',
                                                width: '200%',
                                                height: '200%',
                                                background: 'linear-gradient(45deg, transparent, rgba(218, 165, 32, 0.1), transparent)',
                                                transform: 'translateX(100%)',
                                                pointerEvents: 'none'
                                            }} 
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Floating decorative elements */}
                    <div style={{
                        position: 'absolute',
                        top: '10%',
                        right: '5%',
                        width: '120px',
                        height: '120px',
                        backgroundColor: '#00797E15',
                        borderRadius: '50%',
                        animation: 'float 8s ease-in-out infinite'
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        bottom: '15%',
                        left: '3%',
                        width: '100px',
                        height: '100px',
                        backgroundColor: '#DAA52015',
                        borderRadius: '50%',
                        animation: 'float 8s ease-in-out infinite -4s'
                    }}></div>
                </section>
            </main>

            <Footer1 data={footerData.business} />
            <ScrollToTop />
        </>
    )
}
