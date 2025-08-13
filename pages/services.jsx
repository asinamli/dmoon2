import { Footer1, HeaderNavLeft, ScrollToTop, Services1 } from '@/components'
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import { servicesData } from '@/components/Services/ServicesData';
import Head from 'next/head'
import React from 'react'

export default function Services() {
    return (
        <>
            <Head>
                <title>Hizmetlerimiz - D'Moon Patisserie</title>
                <meta name="description" content="D'Moon Patisserie hizmetleri. Üçüncü nesil kahve, el yapımı tatlılar, çalışma alanı ve catering hizmetleri." />
                <meta name="keywords" content="dmoon hizmetler, kahve catering, çalışma alanı, wifi, istanbul patisserie" />
            </Head>

            <HeaderNavLeft data={headerData.business} />

            <main style={{position: 'relative', zIndex: 1}}>
                <section className="hero-page" style={{paddingTop: '120px', paddingBottom: '60px', backgroundColor: '#f8f9fa', color: '#333'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <h1 style={{color: '#00797E', marginBottom: '20px', fontSize: '42px', fontWeight: 'bold'}}>Hizmetlerimiz</h1>
                                <p style={{fontSize: '18px', color: '#666'}}>D'Moon Patisserie'de sunduğumuz özel deneyimler</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{padding: '100px 0', backgroundColor: '#ffffff', color: '#333', position: 'relative', overflow: 'hidden'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6" style={{marginBottom: '60px'}}>
                                <div 
                                    className="service-card"
                                    style={{
                                        padding: '40px', 
                                        backgroundColor: '#f8f9fa', 
                                        borderRadius: '15px', 
                                        height: '100%',
                                        transform: 'translateY(-10px)',
                                        transition: 'all 0.4s ease',
                                        border: '2px solid #00797E20',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-20px) scale(1.05)';
                                        e.target.closest('.service-card').style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.2)';
                                        e.target.closest('.service-card').style.backgroundColor = '#00797E15';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-10px) scale(1)';
                                        e.target.closest('.service-card').style.boxShadow = 'none';
                                        e.target.closest('.service-card').style.backgroundColor = '#f8f9fa';
                                    }}
                                >
                                    <div style={{fontSize: '48px', marginBottom: '20px', transition: 'all 0.3s ease'}}>☕</div>
                                    <h3 style={{color: '#00797E', marginBottom: '25px', fontSize: '24px', transition: 'all 0.3s ease'}}>Yarı Self Servis & Masada Servis</h3>
                                    <p style={{lineHeight: '1.8', fontSize: '16px', transition: 'all 0.3s ease', color: '#666'}}>
                                        D'Moon Patisserie'de kahve keyfinizi dilediğiniz gibi yaşarsınız. Yarı self servis konseptimiz sayesinde 
                                        siparişinizi hızlıca verip kahvenize kısa sürede kavuşabilirsiniz. Masada servisimiz ile de, 
                                        sohbetinize ara vermeden tatlınız ve kahveniz size gelir.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6" style={{marginBottom: '60px'}}>
                                <div 
                                    className="service-card"
                                    style={{
                                        padding: '40px', 
                                        backgroundColor: '#f8f9fa', 
                                        borderRadius: '15px', 
                                        height: '100%',
                                        transform: 'translateY(10px)',
                                        transition: 'all 0.4s ease',
                                        border: '2px solid #00797E20',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-10px) scale(1.05)';
                                        e.target.closest('.service-card').style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.2)';
                                        e.target.closest('.service-card').style.backgroundColor = '#00797E15';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(10px) scale(1)';
                                        e.target.closest('.service-card').style.boxShadow = 'none';
                                        e.target.closest('.service-card').style.backgroundColor = '#f8f9fa';
                                    }}
                                >
                                    <div style={{fontSize: '48px', marginBottom: '20px', transition: 'all 0.3s ease'}}>🥡</div>
                                    <h3 style={{color: '#00797E', marginBottom: '25px', fontSize: '24px', transition: 'all 0.3s ease'}}>Al-Götür / Paket Servis</h3>
                                    <p style={{lineHeight: '1.8', fontSize: '16px', transition: 'all 0.3s ease', color: '#666'}}>
                                        Yoğun tempoda, kahve molasından vazgeçmek istemeyenler için al-götür hizmetimiz var. 
                                        Sıcak ya da soğuk kahvenizi, yanında günlük taze tatlılarınızı paketleyip 
                                        dilediğiniz yerde keyifle tüketebilirsiniz.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6" style={{marginBottom: '60px'}}>
                                <div 
                                    className="service-card"
                                    style={{
                                        padding: '40px', 
                                        backgroundColor: '#f8f9fa', 
                                        borderRadius: '15px', 
                                        height: '100%',
                                        transform: 'translateY(10px)',
                                        transition: 'all 0.4s ease',
                                        border: '2px solid #00797E20',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-10px) scale(1.05)';
                                        e.target.closest('.service-card').style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.2)';
                                        e.target.closest('.service-card').style.backgroundColor = '#00797E15';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(10px) scale(1)';
                                        e.target.closest('.service-card').style.boxShadow = 'none';
                                        e.target.closest('.service-card').style.backgroundColor = '#f8f9fa';
                                    }}
                                >
                                    <div style={{fontSize: '48px', marginBottom: '20px', transition: 'all 0.3s ease'}}>💻</div>
                                    <h3 style={{color: '#00797E', marginBottom: '25px', fontSize: '24px', transition: 'all 0.3s ease'}}>Çalışma ve Dinlenme Alanları</h3>
                                    <p style={{lineHeight: '1.8', fontSize: '16px', transition: 'all 0.3s ease', color: '#666'}}>
                                        D'Moon Patisserie, sadece kahve içilen bir kafe değil; aynı zamanda rahat koltuklar, geniş masalar ve 
                                        loş ışıklı köşeleriyle çalışabileceğiniz veya kitap okuyabileceğiniz bir buluşma noktasıdır. 
                                        Laptop ile çalışmak, toplantı yapmak ya da sadece dinlenmek için ideal bir ortam sunuyoruz.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6" style={{marginBottom: '60px'}}>
                                <div 
                                    className="service-card"
                                    style={{
                                        padding: '40px', 
                                        backgroundColor: '#f8f9fa', 
                                        borderRadius: '15px', 
                                        height: '100%',
                                        transform: 'translateY(-10px)',
                                        transition: 'all 0.4s ease',
                                        border: '2px solid #00797E20',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-20px) scale(1.05)';
                                        e.target.closest('.service-card').style.boxShadow = '0 25px 50px rgba(0, 121, 126, 0.2)';
                                        e.target.closest('.service-card').style.backgroundColor = '#00797E15';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.closest('.service-card').style.transform = 'translateY(-10px) scale(1)';
                                        e.target.closest('.service-card').style.boxShadow = 'none';
                                        e.target.closest('.service-card').style.backgroundColor = '#f8f9fa';
                                    }}
                                >
                                    <div style={{fontSize: '48px', marginBottom: '20px', transition: 'all 0.3s ease'}}>🍰</div>
                                    <h3 style={{color: '#00797E', marginBottom: '25px', fontSize: '24px', transition: 'all 0.3s ease'}}>Günlük Taze Ürün Garantisi</h3>
                                    <p style={{lineHeight: '1.8', fontSize: '16px', transition: 'all 0.3s ease', color: '#666'}}>
                                        Tüm tatlılarımız ve atıştırmalıklarımız günlük olarak hazırlanır. 
                                        Kahvenizi, o gün mutfağımızdan çıkan en taze lezzetlerle eşleştirebilirsiniz.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div style={{
                        position: 'absolute',
                        top: '20%',
                        right: '-50px',
                        width: '200px',
                        height: '200px',
                        backgroundColor: '#00797E10',
                        borderRadius: '50%',
                        zIndex: 0
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        bottom: '10%',
                        left: '-80px',
                        width: '300px',
                        height: '300px',
                        backgroundColor: '#DAA52010',
                        borderRadius: '50%',
                        zIndex: 0
                    }}></div>
                </section>
            </main>

            <Footer1 data={footerData.business} />
            <ScrollToTop />
        </>
    )
}
