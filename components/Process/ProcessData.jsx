import Image from '@/public/images/700x467.png';
import CanlıMüzikImage from '@/public/images/canlımüzik.jpeg';

export const processData = {
    business: {
        title: {
            first: "HABERLER & DUYURULAR  " ,
            highlight: "D'MOON",
            last: " Kafe'den son gelişmeler",
        },
        image: {
            src: CanlıMüzikImage,
            alt: "D'Moon Kafe Duyuruları"
        },
        process: [
            {
                title: "🎵 Canlı Müzik Geceleri",
                description: "Her Cuma 20:00-22:00 arası yerel sanatçılarla akustik performanslar. Rezervasyon önerilir.",
                date: "15 Aralık 2024",
                category: "Etkinlik"
            },
            {
                title: "❄️ Kış Menüsü Açıldı",
                description: "Sıcak çikolata, baharatlı chai latte ve özel kış tatlılarımız menümüze eklendi.",
                date: "10 Aralık 2024", 
                category: "Menü"
            },
            {
                title: "🍰 Yeni Pasta Çeşitleri",
                description: "Cheesecake, Tiramisu ve San Sebastian tatlıları artık her gün taze olarak servis ediliyor.",
                date: "5 Aralık 2024",
                category: "Tatlı"
            },
        ]
    },
    corporate: {
        title: {
            first: "ETKİNLİK",
            highlight: "TAKVİMİ",
            last: "yaklaşan özel etkinlikler",
        },
        image: {
            src: Image,
            alt: "Etkinlik Takvimi"
        },
        process: [
            {
                title: "🎄 Yılbaşı Özel Menüsü",
                description: "31 Aralık akşamı özel yılbaşı menüsü ve gece yarısı sürprizi. Rezervasyon gerekli.",
                date: "31 Aralık 2024",
                category: "Özel Etkinlik"
            },
            {
                title: "☕ Kahve Tadım Gecesi", 
                description: "Dünyanın farklı bölgelerinden özel kahve çekirdekleri tadım etkinliği.",
                date: "20 Aralık 2024",
                category: "Workshop"
            },
            {
                title: "🎨 Sanat Sergisi Açılışı",
                description: "Yerel sanatçıların eserlerinin sergileneceği sanat gecesi ve kokteyl ikramı.",
                date: "18 Aralık 2024", 
                category: "Sanat"
            },
        ]
    },
    startup: [
        {
            number: '🔥',
            title: 'Günün Özel Menüsü',
            description: 'Her gün farklı özel lezzetler ve kampanyalar için takipte kalın',
            date: 'Günlük',
            category: 'Kampanya'
        },
        {
            number: '📱',
            title: 'Sosyal Medya',
            description: 'Instagram ve Facebook hesaplarımızdan anlık duyuruları takip edin',
            date: 'Sürekli',
            category: 'Sosyal Medya'
        },
        {
            number: '🎁',
            title: 'Sadakat Programı',
            description: '10 kahve alana 1 kahve hediye! Kartınızı almayı unutmayın',
            date: 'Sürekli',
            category: 'Hediye'
        },
    ],
    creativeAgencyServices: {
        title: "ÖZEL ETKİNLİKLER & REZERVASYON",
        image: {
            src: Image,
            alt: "Özel Etkinlikler"
        },
        process: [
            {
                title: "🎂 Doğum Günü Organizasyonları",
                description: "Özel pasta, dekorasyon ve sürpriz organizasyonları için önceden rezervasyon yapın.",
                date: "Rezervasyon Gerekli",
                category: "Organizasyon"
            },
            {
                title: "💼 İş Toplantıları",
                description: "Sessiz ortam, WiFi ve projeksiyon imkanı ile profesyonel toplantı alanı.",
                date: "Önceden Rezervasyon",
                category: "İş"
            },
            {
                title: "👥 Grup Etkinlikleri",
                description: "15+ kişilik gruplar için özel menü ve alan düzenlemesi hizmeti.",
                date: "3 Gün Önceden",
                category: "Grup"
            },
        ]
    },
};