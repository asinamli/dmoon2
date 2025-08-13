import { About1, Blog1, CallToAction1, Clients1, Cursor, Facts1, Footer1, HeaderTransparentLight, Hero1, HrDiagonal, Process1, ScrollToTop, Services1, SlidingText, Testimonial1 } from '@/components'
import { aboutData } from '@/components/About/AboutData';
import { blogData } from '@/components/Blog/BlogData';
import { callToActionData } from '@/components/CalltoAction/CallToActionData';
import { clientsData } from '@/components/Clients/ClientsData';
import { factsData } from '@/components/Facts/FactsData';
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import { heroData } from '@/components/Hero/HeroData';
import { processData } from '@/components/Process/ProcessData';
import { servicesData } from '@/components/Services/ServicesData';
import { slidingData } from '@/components/Sliding/SlidingData';
import { testimonialData } from '@/components/Testimonial/TestimonialData';
import { mainData } from '@/lib/data'
import Head from 'next/head'
import React from 'react'

export default function IndexBusiness() {
    const themeData = mainData.business;

    return (
        <>
            <Head>
                <title>{`${mainData.websiteTitle} - ${themeData.title}`}</title>
                <meta name="description" content={themeData.description} />
                <meta name="keywords" content={themeData.keywords} />
                <style jsx global>{`
                    @keyframes luxuryGlow {
                        0%, 100% { box-shadow: 0 0 20px rgba(0, 121, 126, 0.1); }
                        50% { box-shadow: 0 0 40px rgba(0, 121, 126, 0.2); }
                    }
                    
                    @keyframes premiumFloat {
                        0%, 100% { transform: translateY(0px) rotate(0deg); }
                        50% { transform: translateY(-20px) rotate(5deg); }
                    }
                    
                    @keyframes elegantFade {
                        0% { opacity: 0; transform: translateY(30px); }
                        100% { opacity: 1; transform: translateY(0); }
                    }
                    
                    .luxury-section {
                        background: linear-gradient(135deg, #f8f9fa 0%, #e8f5f5 50%, #f0f8f8 100%);
                        position: relative;
                        overflow: hidden;
                    }
                    
                    .luxury-section::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: radial-gradient(circle at 20% 20%, rgba(0, 121, 126, 0.03) 0%, transparent 70%),
                                   radial-gradient(circle at 80% 80%, rgba(0, 121, 126, 0.03) 0%, transparent 70%);
                        pointer-events: none;
                    }
                    
                    .premium-glass {
                        background: rgba(255, 255, 255, 0.9);
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(0, 121, 126, 0.1);
                    }
                    
                    .elegant-shadow {
                        box-shadow: 0 10px 40px rgba(0, 121, 126, 0.08);
                    }
                `}</style>
            </Head>

            {/* Header */}
            <HeaderTransparentLight data={headerData.business} />

            <main className="luxury-section">
                {/* Hero Section - Premium */}
                <div style={{animation: 'elegantFade 1s ease-out'}}>
                    <Hero1 data={heroData.business} />
                </div>

                {/* Premium Clients Section */}
                <div className="premium-glass elegant-shadow" style={{
                    margin: '0 20px',
                    borderRadius: '20px',
                    animation: 'luxuryGlow 4s ease-in-out infinite',
                    position: 'relative',
                    zIndex: 1
                }}>
                    <Clients1 data={clientsData.business} />
                </div>

                {/* Elegant About Section */}
                <div style={{animation: 'elegantFade 1s ease-out 0.3s both'}}>
                    <About1 data={aboutData.business} />
                </div>

                {/* Premium Facts Section */}
                <div className="premium-glass" style={{
                    margin: '40px 20px',
                    borderRadius: '20px',
                    animation: 'premiumFloat 6s ease-in-out infinite'
                }}>
                    <Facts1 data={factsData.business} />
                </div>

                {/* Elegant Divider */}
                <HrDiagonal />

                {/* Luxury Testimonials */}
                <div className="premium-glass elegant-shadow" style={{
                    margin: '40px 20px',
                    borderRadius: '20px'
                }}>
                    <Testimonial1 data={testimonialData.business} />
                </div>

                {/* Premium Sliding Text */}
                <div style={{animation: 'elegantFade 1s ease-out 0.6s both'}}>
                    <SlidingText data={slidingData.business} />
                </div>

                {/* Elegant Process Section */}
                <div className="premium-glass" style={{
                    margin: '40px 20px',
                    borderRadius: '20px',
                    animation: 'luxuryGlow 5s ease-in-out infinite'
                }}>
                    <Process1 data={processData.business} />
                </div>

                {/* Premium CTA */}
                <div style={{animation: 'elegantFade 1s ease-out 0.9s both'}}>
                    <CallToAction1 data={callToActionData.business} />
                </div>

                {/* Luxury Services */}
                <div className="premium-glass elegant-shadow" style={{
                    margin: '40px 20px',
                    borderRadius: '20px',
                    animation: 'premiumFloat 7s ease-in-out infinite'
                }}>
                    <Services1 data={servicesData.business} />
                </div>

                {/* Elegant Blog Section */}
                <div style={{animation: 'elegantFade 1s ease-out 1.2s both'}}>
                    <Blog1 data={blogData.business} />
                </div>

                {/* Premium Footer */}
                <Footer1 data={footerData.business} />
            </main>

            {/* Cursors */}
            <Cursor />

            {/* Scroll to Top */}
            <ScrollToTop />
        </>
    )
}
