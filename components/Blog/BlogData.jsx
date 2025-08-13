import Image from '@/public/images/660x412.png';
import Image2 from '@/public/images/515x321.png';
import Image3 from '@/public/images/1046x415.png';
import Image4 from '@/public/images/500.png';

export const blogData = {
    business: {
        title: "Müşteri Yorumları",
        description: "Müşterilerimizin deneyimleri ve kafe'miz hakkındaki görüşleri",
        posts: [
            {
                title: "Harika Kahve ve Sıcak Ortam",
                slug: "harika-kahve-sicak-ortam",
                description: "Çok uzun zamandır böyle lezzetli kahve içmemiştim. Personel çok ilgili ve ortam gerçekten sıcak. Kesinlikle tekrar geleceğim!",
                author: {
                    name: "Ayşe Demir",
                    website: "#"
                },
                date: "Ara 18, 2024",
                postedOn: "Ara 18",
                category: "⭐⭐⭐⭐⭐",
                // ...existing image and content...
                image: {
                    src: Image,
                    alt: "Müşteri yorumu",
                },
                content: '<h2 class="fw-medium">Harika bir kahve deneyimi yaşadım</h2><p>Kafe\'nin atmosferi gerçekten çok sıcak ve samimi. Personel son derece ilgili ve güler yüzlü. Kahvelerin lezzeti mükemmel!</p>',
                content2: '<h2 class="fw-medium">Neden bu kadar beğendim?</h2><div class="row g-4"><div class="col-12 col-lg-6"><p>• Kahve kalitesi çok yüksek</p><p>• Personel son derece ilgili</p></div><div class="col-12 col-lg-6"><p>• Ortam çok sıcak ve samimi</p><p>• Fiyatlar gayet makul</p></div></div>',
                media: [
                    { image: Image2, alt: 'Kafe içi' },
                    { image: Image2, alt: 'Kahve' },
                ],
                tags: [
                    { name: 'Kahve', url: '' },
                    { name: 'Hizmet', url: '' },
                    { name: 'Atmosfer', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Pastalar Muhteşem!",
                slug: "pastalar-muhtesem",
                description: "Cheesecake'i denedim ve gerçekten ev yapımı olduğu çok belli. Lezzeti harika, konsistesi mükemmel. Tebrikler!",
                author: {
                    name: "Mehmet Kaya",
                    website: "#"
                },
                date: "Ara 15, 2024",
                postedOn: "Ara 15", 
                category: "⭐⭐⭐⭐⭐",
                // ...existing image and content...
                image: {
                    src: Image,
                    alt: "Pasta yorumu",
                },
                content: '<h2 class="fw-medium">Ev yapımı lezzeti</h2><p>Cheesecake gerçekten mükemmeldi. Ev yapımı olduğu çok belli, lezzeti ve konsistesi harika!</p>',
                content2: '<h2 class="fw-medium">Denediğim tatlılar</h2><div class="row g-4"><div class="col-12 col-lg-6"><p>• Cheesecake - 10/10</p><p>• Tiramisu - 9/10</p></div><div class="col-12 col-lg-6"><p>• Brownie - 9/10</p><p>• San Sebastian - 10/10</p></div></div>',
                media: [
                    { image: Image2, alt: 'Pastalar' },
                    { image: Image2, alt: 'Tatlılar' },
                ],
                tags: [
                    { name: 'Pasta', url: '' },
                    { name: 'Tatlı', url: '' },
                    { name: 'Ev Yapımı', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Çalışmak İçin İdeal",
                slug: "calismak-icin-ideal",
                description: "WiFi hızlı, masalar rahat ve sessiz ortam. Laptop'ımla gelip saatlerce çalışabiliyorum. Kahveleri de çok başarılı.",
                author: {
                    name: "Zeynep Özkan",
                    website: "#"
                },
                date: "Ara 12, 2024",
                postedOn: "Ara 12",
                category: "⭐⭐⭐⭐",
                // ...existing image and content...
                image: {
                    src: Image,
                    alt: "Çalışma ortamı yorumu",
                },

            },
        ]
    },


    // burdan itibaren güncelleme almadım
    corporate: {
        title: "Latest Blog Posts",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
        button: {
            text: "View More Posts",
            link: "#",
        },
        posts: [
            {
                title: "First Blog Post Title Here",
                slug: "corporate-slug-1",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "corporate-slug-2",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "corporate-slug-3",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "corporate-slug-4",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
        ]
    },
    startup: {
        title: "Latest Blog Posts",
        description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
        button: {
            text: "View More Posts",
            link: "#",
        },
        posts: [
            {
                title: "First Blog Post Title Here",
                slug: "startup-slug-1",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "startup-slug-2",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "startup-slug-3",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "First Blog Post Title Here",
                slug: "startup-slug-4",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
        ]
    },
    featuredPosts: {
        title: "Featured Posts",
        posts: [
            {
                title: "Featured Post Title",
                slug: "featured-slug-1",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image4,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            }
            ,
            {
                title: "Featured Post Title",
                slug: "featured-slug-2",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image4,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Featured Post Title",
                slug: "featured-slug-3",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image4,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Featured Post Title",
                slug: "featured-slug-4",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image4,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
        ]
    },
    recentPosts: {
        title: "Recent Posts",
        posts: [
            {
                title: "Dummy Blog Post Title",
                slug: "recent-slug-1",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            }
            ,
            {
                title: "Dummy Blog Post Title",
                slug: "recent-slug-2",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Dummy Blog Post Title",
                slug: "recent-slug-3",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
            {
                title: "Dummy Blog Post Title",
                slug: "recent-slug-4",
                description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation..",
                author: {
                    name: "admin",
                    website: "#"
                },
                date: "Mar 21, 2024",
                postedOn: "Mar 21",
                category: "Category",
                image: {
                    src: Image,
                    alt: "",
                },
                content: '<h2 class="fw-medium">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>',
                content2: '<figure class="bg-pattern-diagonal p-4 p-lg-5 mt-4 mt-lg-5"> <blockquote class="blockquote font-family-tertiary fst-italic fs-4"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi</p> </blockquote> <figcaption class="blockquote-footer sm-heading mt-0 mb-0 text-dark-40"> Alexander Warren </figcaption> </figure><h2 class="fw-medium mt-4 mt-lg-5">Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2><div class="row g-4"> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> <div class="col-12 col-lg-6"> <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip</p> </div> </div>',
                media: [
                    { image: Image2, alt: 'image' },
                    { image: Image2, alt: 'image' },
                ],
                tags: [
                    { name: 'Tag1', url: '' },
                    { name: 'Tag2', url: '' },
                    { name: 'Tag3', url: '' },
                ],
                videoImage: Image3,
                videoUrl: '/images/bg-video.mp4',
            },
        ]
    },
}