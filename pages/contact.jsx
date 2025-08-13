import { Contact1, Footer1, HeaderTransparentLight, ScrollToTop } from '@/components'
import { contactData } from '@/components/Contact/ContactData';
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import Head from 'next/head'
import React from 'react'

export default function Contact() {
    return (
        <>
            <Head>
                <title>İletişim - D'Moon Patisserie</title>
                <meta name="description" content="D'Moon Patisserie iletişim bilgileri. Galata'da bulunan cafe ve patisserie için adres, telefon ve çalışma saatleri." />
                <meta name="keywords" content="dmoon iletişim, galata cafe, istanbul patisserie adres, telefon" />
            </Head>

            <HeaderTransparentLight data={headerData.business} />

            <main>
                <section className="hero-page" style={{paddingTop: '120px', paddingBottom: '60px', backgroundColor: '#1a1a1a', color: '#e6e6e6'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <h1 style={{color: '#00797E', marginBottom: '20px'}}>İletişim</h1>
                                <p style={{fontSize: '18px', color: '#e6e6e6'}}>Bize ulaşın, sizi bekliyoruz</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{padding: '80px 0', backgroundColor: '#2d2d2d', color: '#e6e6e6'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-md-6">
                                <h2 style={{color: '#00797E', marginBottom: '30px'}}>İletişim Bilgileri</h2>
                                <div style={{marginBottom: '25px'}}>
                                    <h4 style={{color: '#DAA520', marginBottom: '10px'}}>Adres</h4>
                                    <p>{contactData.business.address}</p>
                                </div>
                                <div style={{marginBottom: '25px'}}>
                                    <h4 style={{color: '#DAA520', marginBottom: '10px'}}>Telefon</h4>
                                    <p>{contactData.business.phoneNumbers[0]}</p>
                                    <p>{contactData.business.phoneNumbers[1]}</p>
                                </div>
                                <div style={{marginBottom: '25px'}}>
                                    <h4 style={{color: '#DAA520', marginBottom: '10px'}}>E-posta</h4>
                                    <p>{contactData.business.email}</p>
                                </div>
                                <div style={{marginBottom: '25px'}}>
                                    <h4 style={{color: '#DAA520', marginBottom: '10px'}}>Çalışma Saatleri</h4>
                                    <p>{contactData.business.workingHours}</p>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <h2 style={{color: '#00797E', marginBottom: '30px'}}>Mesaj Gönderin</h2>
                                <form>
                                    <div style={{marginBottom: '20px'}}>
                                        <input 
                                            type="text" 
                                            placeholder="Adınız" 
                                            style={{
                                                width: '100%', 
                                                padding: '12px', 
                                                backgroundColor: '#444', 
                                                border: '1px solid #666', 
                                                color: '#e6e6e6',
                                                borderRadius: '5px'
                                            }} 
                                        />
                                    </div>
                                    <div style={{marginBottom: '20px'}}>
                                        <input 
                                            type="email" 
                                            placeholder="E-posta" 
                                            style={{
                                                width: '100%', 
                                                padding: '12px', 
                                                backgroundColor: '#444', 
                                                border: '1px solid #666', 
                                                color: '#e6e6e6',
                                                borderRadius: '5px'
                                            }} 
                                        />
                                    </div>
                                    <div style={{marginBottom: '20px'}}>
                                        <textarea 
                                            placeholder="Mesajınız" 
                                            rows="5"
                                            style={{
                                                width: '100%', 
                                                padding: '12px', 
                                                backgroundColor: '#444', 
                                                border: '1px solid #666', 
                                                color: '#e6e6e6',
                                                borderRadius: '5px'
                                            }} 
                                        />
                                    </div>
                                    <button 
                                        type="submit"
                                        style={{
                                            backgroundColor: '#00797E',
                                            color: 'white',
                                            padding: '12px 30px',
                                            border: 'none',
                                            borderRadius: '5px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Gönder
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer1 data={footerData.business} />
            <ScrollToTop />
        </>
    )
}
