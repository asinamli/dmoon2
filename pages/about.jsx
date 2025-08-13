import { About1, Footer1, HeaderNavLeft, ScrollToTop } from '@/components'
import { aboutData } from '@/components/About/AboutData';
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import { mainData } from '@/lib/data'
import Head from 'next/head'
import React from 'react'

export default function About() {
    return (
        <>
            <Head>
                <title>Hakkımızda - D'Moon Patisserie</title>
                <meta name="description" content="D'Moon Patisserie hakkında bilgi. 2020'den beri İstanbul'da üçüncü nesil kahve ve günlük taze tatlılar." />
                <meta name="keywords" content="dmoon patisserie hakkımızda, istanbul cafe, üçüncü nesil kahve, el yapımı tatlılar" />
            </Head>

            <HeaderNavLeft data={headerData.business} />

            <main style={{position: 'relative', zIndex: 1}}>
                <section className="hero-page" style={{paddingTop: '120px', paddingBottom: '60px', backgroundColor: '#f8f9fa', color: '#333'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <h1 style={{color: '#00797E', marginBottom: '20px'}}>D'Moon Patisserie – Şehrin Kahve ve Tatlı Durağı</h1>
                                <p style={{fontSize: '18px', color: '#666'}}>Üçüncü nesil kahve anlayışını günlük tatlı keyfiyle buluşturan modern kafe deneyimi</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{padding: '80px 0', backgroundColor: '#ffffff', color: '#333', position: 'relative', overflow: 'hidden'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div style={{maxWidth: '800px', margin: '0 auto', textAlign: 'center'}}>
                                    <div
                                        style={{
                                            padding: '40px',
                                            backgroundColor: '#E0F2F1',
                                            borderRadius: '20px',
                                            border: '2px solid #00797E30',
                                            transition: 'all 0.4s ease',
                                            cursor: 'pointer',
                                            position: 'relative'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = 'translateY(-10px) scale(1.02)';
                                            e.target.style.boxShadow = '0 20px 40px rgba(0, 121, 126, 0.2)';
                                            e.target.style.backgroundColor = '#B2DFDB';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = 'translateY(0) scale(1)';
                                            e.target.style.boxShadow = 'none';
                                            e.target.style.backgroundColor = '#E0F2F1';
                                        }}
                                    >
                                        <div style={{fontSize: '48px', marginBottom: '20px'}}>☕</div>
                                        <p style={{fontSize: '18px', lineHeight: '1.8', marginBottom: '30px', transition: 'all 0.3s ease', color: '#333'}}>
                                            D'Moon Patisserie, üçüncü nesil kahve anlayışını günlük tatlı keyfiyle buluşturan modern bir kafe deneyimi sunar. 
                                            Koyu tonlarda, sakin bir atmosferde; ister çalışmak, ister dostlarla sohbet etmek, 
                                            ister sadece kendinize bir mola vermek için tasarlandık.
                                        </p>
                                        
                                        <div style={{fontSize: '40px', marginBottom: '15px'}}>🍰</div>
                                        <p style={{fontSize: '16px', lineHeight: '1.7', marginBottom: '30px', transition: 'all 0.3s ease', color: '#666'}}>
                                            Menümüzde, özenle seçilmiş çekirdeklerden hazırlanan espresso bazlı kahveler, filtre kahveler ve soğuk içeceklerin yanında 
                                            günlük ürettiğimiz pastalar, cheesecake'ler ve atıştırmalıklar bulunur. Yarı self servis konseptimiz ile kahvenizi 
                                            kolayca alabilir, masada servisimiz ile rahatınıza devam edebilirsiniz.
                                        </p>
                                        
                                        <div style={{fontSize: '40px', marginBottom: '15px'}}>🌙</div>
                                        <p style={{fontSize: '16px', lineHeight: '1.7', marginBottom: '40px', transition: 'all 0.3s ease', color: '#666'}}>
                                            D'Moon Patisserie, şehir temposundan uzaklaşmak isteyen kahve severler için bir buluşma noktasıdır. 
                                            Gelin, kahvenin sıcaklığı ve tatlının mutluluğunu birlikte yaşayalım.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Floating decorative elements */}
                    <div style={{
                        position: 'absolute',
                        top: '15%',
                        right: '10%',
                        width: '100px',
                        height: '100px',
                        backgroundColor: '#00797E20',
                        borderRadius: '50%',
                        animation: 'float 6s ease-in-out infinite'
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        bottom: '20%',
                        left: '5%',
                        width: '80px',
                        height: '80px',
                        backgroundColor: '#DAA52020',
                        borderRadius: '50%',
                        animation: 'float 6s ease-in-out infinite -3s'
                    }}></div>
                </section>
            </main>

            <Footer1 data={footerData.business} />
            <ScrollToTop />
        </>
    )
}
