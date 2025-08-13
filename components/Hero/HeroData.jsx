import Image from '@/public/images/388.png';
import Image2 from '@/public/images/1260x500.png';

export const heroData = {
    business: {
        logoText: 'D\'MOON PATISSERIE',
        logoColor: '#00797E',
        backgroundImage: 'images/hero-dmoon-main.jpg',
        text1: 'Üçüncü nesil kahve ile',
        text2: 'günlük taze',
        text3: 'lezzetler',
        slides: [
            {
                image: '/images/hero-dmoon-1.jpg',
                title: 'Üçüncü Nesil Kahve Deneyimi',
                subtitle: 'D\'Moon Patisserie\'de',
                description: 'Özenle seçilmiş kahve çekirdekleri ile hazırlanan özel karışımlarımız ve el yapımı tatlılarımızla gününüze keyif katın.',
                buttonText: 'Menümüzü Keşfet',
                buttonLink: '/menu'
            },
            {
                image: '/images/hero-dmoon-2.jpg',
                title: 'Günlük Taze El Yapımı Tatlılar',
                subtitle: 'Her Gün Yeniden',
                description: 'San Sebastian cheesecake\'ten tiramisu\'ya, günlük taze hazırladığımız tatlılarımızla damak zevkinizi şımartın.',
                buttonText: 'Tatlı Çeşitlerimiz',
                buttonLink: '/menu#desserts'
            },
            {
                image: '/images/hero-dmoon-3.jpg',
                title: 'Çalışma ve Sosyalleşme Alanı',
                subtitle: 'Rahat Ortam',
                description: 'Hızlı WiFi, şarj imkanları ve sakin atmosferi ile çalışmak, ders yapmak veya arkadaşlarınızla vakit geçirmek için ideal.',
                buttonText: 'Bizi Ziyaret Et',
                buttonLink: '/contact'
            }
        ]
    },
    corporate: {
        backgroundImage: 'images/d.moon.jpg',
        title: "D'MOON",
        button1: {
            text: 'Learn More',
            href: '#'
        },
        button2: {
            text: 'Get In Touch',
            href: '#'
        }
    },
    creativeAgency: {
        title: "Creativity is thinking up",
        subtitle: "new things. Innovation is doing new things",
        button1: {
            text: 'Learn More',
            href: '#'
        },
        button2: {
            text: 'Get In Touch',
            href: '#'
        },
        image: {
            src: Image,
            alt: ''
        },
        awardText: "We're an award winning digital agency",
    },
    interior: {
        title: "Interior Design Studio",
        videoSrc: "images/bg-video.mp4",
    },
    marketing: {
        title: "We're an award winning marketing agency",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
        button: {
            text: 'More About Us',
            href: '#'
        },
    },
    mediaAgency: {
        title: "Media Agency based in Australia",
        image: {
            src: Image2,
            alt: ''
        },
        videoSrc: "images/bg-video.mp4",
        text1: {
            number: '4,000',
            text: 'Satisfied Customers'
        },
        text2: {
            number: '23k+',
            text: 'Hours of Experience'
        },
    },
    portfolioGrid: {
        title: "We Create & Elevate",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation",
        button: {
            text: 'Get in Touch',
            href: '#'
        },
    },
    startup: {
        title: "Revolutionizing",
        subtitle: "the Industry",
        videoSrc: "images/bg-video.mp4",
    },
};