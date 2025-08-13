import { Blog1, Footer1, HeaderTransparentLight, ScrollToTop } from '@/components'
import { blogData } from '@/components/Blog/BlogData';
import { footerData } from '@/components/Footer/FooterData';
import { headerData } from '@/components/Header/HeaderData';
import Head from 'next/head'
import React from 'react'

export default function Blog() {
    return (
        <>
            <Head>
                <title>Blog - D'Moon Patisserie</title>
                <meta name="description" content="D'Moon Patisserie blog. Müşteri yorumları, kahve hikayeleri ve patisserie haberleri." />
                <meta name="keywords" content="dmoon blog, müşteri yorumları, kahve hikayeleri, patisserie haberler" />
            </Head>

            <HeaderTransparentLight data={headerData.business} />

            <main>
                <section className="hero-page" style={{paddingTop: '120px', paddingBottom: '60px', backgroundColor: '#1a1a1a', color: '#e6e6e6'}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <h1 style={{color: '#00797E', marginBottom: '20px'}}>Blog</h1>
                                <p style={{fontSize: '18px', color: '#e6e6e6'}}>Müşteri deneyimleri ve haberlerimiz</p>
                            </div>
                        </div>
                    </div>
                </section>

                <Blog1 data={blogData.business} />
            </main>

            <Footer1 data={footerData.business} />
            <ScrollToTop />
        </>
    )
}
