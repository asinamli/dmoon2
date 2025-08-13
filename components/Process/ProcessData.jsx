import Image from '@/public/images/700x467.png';
import CanlıMüzikImage from '@/public/images/canlımüzik.jpeg';

export const processData = {
    business: {
        title: {
            first: "HABERLER & DUYURULAR",
            highlight: "D'MOON",
            last: "Patisserie'den son gelişmeler",
        },
        image: {
            src: CanlıMüzikImage,
            alt: "D'Moon Kafe Duyuruları"
        },
        process: [
            {
                title: "☕ Yeni Cold Brew Çeşitleri",
                description: "Soğuk kahve severlere özel, 12 saat soğuk demleme tekniği ile hazırlanan yeni çeşitlerimiz menümüze eklendi.",
                date: "15 Aralık 2024",
                category: "Yeni Ürün"
            },
            {
                title: "❄️ Kış Menüsü Açıldı",
                description: "Sıcak çikolata, baharatlı chai latte ve özel kış tatlılarımız menümüze eklendi.",
                date: "10 Aralık 2024", 
                category: "Menü"
            },
            {
                title: "🍰 Hafta Sonu Özel",
                description: "Cumartesi ve Pazar günleri özel brunch tatlıları ve öğleden sonra fresh pasta çeşitleri sunuyoruz.",
                date: "5 Aralık 2024",
                category: "Özel Menü"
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