// =========================================================
// NAYRA PROPERTIES - PROPERTY DATA
// This is the ONE place your listings live. The Properties
// page, the Home page and every detail page read from here.
//
// PHOTOS: each photo is written like an <img> tag:
//   { src: 'images/your-file.jpeg', alt: 'what the photo shows' },
// The FIRST photo of each property is its cover photo.
// Every line needs a comma at the end, except the last one in the list.
// To add a photo, copy one line and change the src and alt.
// To remove a photo, delete its line.
//
// To add a property: copy one block (from { to },), paste it
// into the list, and change the details.
//
// featured: true  -> shows on the Home page (the first one is the big card)
// type: 'sale' or 'rent'
// =========================================================

const PROPERTIES = [

    // ---------------------------------------------------------
    // 1. NGOINGWA, THIKA - MAISONETTE
    // ---------------------------------------------------------
    {
        id: 'ngoingwa-maisonette',
        type: 'sale',
        featured: true,
        title: '4 bedroom en suite maisonette',
        location: 'Ngoingwa, Thika',
        price: 'KES 38,000,000',
        priceNote: 'cash or mortgage',
        summary: 'A newly built, uniquely designed maisonette with a family room, a DSQ and a separate studio apartment. Ready for occupation.',
        description: 'A newly built, uniquely designed 4 bedroom maisonette, all en suite, with a family room and a domestic staff quarter (DSQ), plus a separate studio apartment. It is ready for occupation, with a ready freehold title deed.',
        specs: ['4 bedrooms, all en suite', '327 m² plinth area', 'Plot 50 × 100'],
        photos: [
            { src: 'images/ngoingwa-maisonette-1.jpeg', alt: 'Front of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 1.jpeg', alt: 'Living area of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 2.jpeg', alt: 'Another view of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 3.jpeg', alt: 'The backyard garden of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 4.jpeg', alt: 'The roof terrace of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 5.jpeg', alt: 'The domestic staff quarter of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 6.jpeg', alt: 'The separate studio apartment of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 7.jpeg', alt: 'The kitchen of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 8.jpeg', alt: 'One of the bedrooms of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 9.jpeg', alt: 'One of the bathrooms of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 10.jpeg', alt: 'The family room of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 11.jpeg', alt: 'The dining area of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 12.jpeg', alt: 'The laundry area of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 13.jpeg', alt: 'The study or office of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 14.jpeg', alt: 'The half bath of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 15.jpeg', alt: 'The master en suite bedroom of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 16.jpeg', alt: 'One of the other en suite bedrooms of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 17.jpeg', alt: 'The family room of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 18.jpeg', alt: 'The backyard garden of the maisonette in Ngoingwa, Thika' },
            { src: 'images/ngoingwa 19.jpeg', alt: 'The roof terrace of the maisonette in Ngoingwa, Thika' },
           
        ],
        rooms: [
            {
                name: 'Living and dining',
                title: 'Light-filled and open',
                text: 'A spacious lounge and a separate dining area with a balcony, with large glass windows for natural light.',
                facts: ['Spacious lounge', 'Dining area with balcony', 'Large glass windows']
            },
            {
                name: 'Kitchen and laundry',
                title: 'Fully fitted and ready to use',
                text: 'An ultra-modern fully fitted kitchen with an inbuilt cooker, oven and microwave, and a laundry area.',
                facts: ['Fully fitted kitchen', 'Inbuilt cooker, oven and microwave', 'Laundry area']
            },
            {
                name: 'Bedrooms and bathrooms',
                title: 'Four en suite bedrooms',
                text: 'Every bedroom has inbuilt MDF wardrobes. Each bathroom has a shower cubicle, a rain head shower and a vanity basin, and the master bedroom has a bathtub provision.',
                facts: ['Inbuilt MDF wardrobes', 'Rain head showers', 'Bathtub provision in master', '2 guest cloakrooms']
            },
            {
                name: 'Also in the house',
                title: 'Family room, DSQ and studio',
                text: 'A family room and a domestic staff quarter, plus a separate studio apartment.',
                facts: ['Family room', 'DSQ', 'Separate studio apartment']
            },
            {
                name: 'Outdoors and parking',
                title: 'Garden, terrace and parking',
                text: 'A spacious backyard garden, a roof terrace, and ample parking for at least 4 cars.',
                facts: ['Backyard garden', 'Roof terrace', 'Parking for 4+ cars']
            },
            {
                name: 'Security and utilities',
                title: 'Secure and well connected',
                text: '24-hour security with CCTV cameras, a WiFi connection, city council water with underground storage tanks, and a biodigester.',
                facts: ['24-hour security and CCTV', 'WiFi connected', 'Council water and storage tanks', 'Biodigester']
            },
            {
                name: 'Plot and title',
                title: 'Ready freehold title deed',
                text: 'Plot size 50 by 100, with a plinth area of 327 sqm. Cash and mortgage buyers are welcome.',
                facts: ['Freehold title deed ready', 'Plot 50 × 100', '327 m² plinth area']
            }
        ]
    },

    // ---------------------------------------------------------
    // 2. THIKA GREENS - BRAND NEW HOUSE
    // ---------------------------------------------------------
    {
        id: 'thika-greens-house',
        type: 'sale',
        featured: true,
        title: 'Brand new house in Thika Greens',
        location: 'Thika Greens',
        price: 'KES 70,000,000',
        priceNote: 'or nearest offer',
        summary: 'A brand new house in a gated community with an open-concept ground floor, a rooftop entertainment room and a detached DSQ.',
        description: 'A brand new house in a gated community, with an open-concept ground floor, five en suite bedrooms, a rooftop entertainment room and a detached one bedroom DSQ.',
        specs: ['5 en suite bedrooms', 'Detached 1 bedroom DSQ', 'Parking for about 6 cars'],
        photos: [
            { src: 'images/greens 1.jpeg', alt: 'Front of the house in Thika Greens' },
            { src: 'images/greens 2.jpeg', alt: 'Living area of the house in Thika Greens' },
            { src: 'images/greens 3.jpeg', alt: 'Another view of the house in Thika Greens' },
            { src: 'images/greens 4.jpeg', alt: 'The rooftop entertainment room of the house in Thika Greens' },
            { src: 'images/greens 5.jpeg', alt: 'The detached DSQ of the house in Thika Greens' },
            { src: 'images/greens 6.jpeg', alt: 'The backyard garden of the house in Thika Greens' },
            { src: 'images/greens 7.jpeg', alt: 'The front yard lawn of the house in Thika Greens' },
            { src: 'images/greens 8.jpeg', alt: 'The garage of the house in Thika Greens' },
            { src: 'images/greens 9.jpeg', alt: 'The kitchen of the house in Thika Greens' },
            { src: 'images/greens 10.jpeg', alt: 'One of the bedrooms of the house in Thika Greens' },
            { src: 'images/greens 11.jpeg', alt: 'One of the bathrooms of the house in Thika Greens' },
        ],
        rooms: [
            {
                name: 'Ground floor',
                title: 'Open-concept living',
                text: 'An open-concept living room, dining and kitchen, with a pantry, laundry, a study or office, a half bath, and a ground-floor master en suite bedroom.',
                facts: ['Open-concept living, dining and kitchen', 'Pantry', 'Laundry', 'Study or office', 'Half bath', 'Ground-floor master en suite']
            },
            {
                name: 'Upstairs',
                title: 'Four en suite bedrooms and a family room',
                text: 'A master en suite bedroom and 3 other en suite bedrooms, with a family room.',
                facts: ['Master en suite', '3 more en suite bedrooms', 'Family room']
            },
            {
                name: 'Rooftop',
                title: 'An entertainment room',
                text: 'An entertainment room with a kitchenette and a half bath.',
                facts: ['Entertainment room', 'Kitchenette', 'Half bath']
            },
            {
                name: 'The DSQ',
                title: 'A detached one bedroom DSQ',
                text: 'A detached one bedroom domestic staff quarter with a kitchenette and a half bath, plus an external half bath attached to it.',
                facts: ['1 bedroom', 'Kitchenette', 'Half bath', 'External half bath']
            },
            {
                name: 'Outdoors and parking',
                title: 'Lawns, garage and parking',
                text: 'A front yard lawn and a backyard lawn, a 2 car garage with a store, and parking for about 6 cars. There is also a half bath in the open space.',
                facts: ['Front and back lawns', '2 car garage with store', 'Parking for about 6 cars']
            },
            {
                name: 'Water and security',
                title: 'Constant water in a gated community',
                text: 'A shallow well gives a constant water supply, and the house is in a gated community.',
                facts: ['Shallow well', 'Gated community']
            }
        ]
    },

    // ---------------------------------------------------------
    // 3. THOME, NAIROBI - HOUSE ON HALF AN ACRE
    // ---------------------------------------------------------
    {
        id: 'thome-house',
        type: 'sale',
        featured: false,
        title: '5 bedroom house on half an acre',
        location: 'Thome, Nairobi',
        price: 'KES 100,000,000',
        priceNote: '',
        summary: 'A modern house on half an acre in a gated, green neighbourhood, 100 metres from the Nairobi-Thika Superhighway.',
        description: 'A modern one-storey house on half an acre, in a gated and strictly controlled neighbourhood within Nairobi, 100 metres from the Nairobi-Thika Superhighway. It has five en suite bedrooms, a suspended swimming pool and a clean title.',
        specs: ['5 en suite bedrooms', 'Half an acre', 'Gated community'],
        photos: [
            { src: 'images/thome 1.jpeg', alt: 'Front of the house in Thome, Nairobi' },
            { src: 'images/thome 2.jpeg', alt: 'Suspended swimming pool at the house in Thome, Nairobi' },
            { src: 'images/thome 3.jpeg', alt: 'Another view of the house in Thome, Nairobi' }
        ],
        rooms: [
            {
                name: 'Location',
                title: 'Within Nairobi, by the Thika Superhighway',
                text: '100 metres from the Nairobi-Thika Superhighway and 50 metres from Safari Park Hotel, near Kasarani and KBL.',
                facts: ['Thome, within Nairobi', '100 m from the Thika Superhighway', 'Near Kasarani and KBL']
            },
            {
                name: 'The neighbourhood',
                title: 'Gated, green and secure',
                text: 'A strictly controlled development in an affluent green neighbourhood, with paved roads and guaranteed 24/7 security. The police post is 200 metres away.',
                facts: ['Gated community', '24/7 security', 'Police post 200 m away', 'Paved roads']
            },
            {
                name: 'Living spaces',
                title: 'A room for every part of family life',
                text: 'A sitting room, dining room, family TV room and kitchen, with a large open-floor gallery above the garage for family relaxation and parties.',
                facts: ['Sitting room', 'Dining room', 'Family (TV) room', 'Kitchen', 'Open-floor gallery']
            },
            {
                name: 'Bedrooms and extras',
                title: 'Five en suite bedrooms',
                text: 'Five en suite bedrooms including an expansive master bedroom, a secret fortified private room for personal privacy and security, and a whole attic floor for a gym, prayers, sports, a library or an archive.',
                facts: ['5 en suite bedrooms', 'Expansive master bedroom', 'Fortified private room', 'Attic floor']
            },
            {
                name: 'Pool and outdoors',
                title: 'A suspended pool and two lawns',
                text: 'A suspended swimming pool on a first-floor extension, two lawn gardens at the front and rear, and parking for 8 cars.',
                facts: ['Suspended swimming pool', 'Front and rear lawn gardens', 'Parking for 8 cars']
            },
            {
                name: 'Power, water and staff',
                title: 'Backup power and secure water',
                text: 'A solar electric system for power backup, clean county water plus a borehole, a 2 bedroom servant quarter, and an electrified perimeter wall.',
                facts: ['Solar power backup', 'County water and borehole', '2 bedroom servant quarter', 'Electrified perimeter wall']
            },
            {
                name: 'Ownership',
                title: 'Clean title',
                text: 'The property comes with a clean title.',
                facts: ['Clean title']
            }
        ]
    },

    // ---------------------------------------------------------
    // 4. GITHINGIRI - EIGHT BEDROOM HOUSE
    // ---------------------------------------------------------
    {
        id: 'githingiri-house',
        type: 'sale',
        featured: true,
        title: '8 bedroom house in Githingiri',
        location: 'Githingiri',
        price: 'KES 30,000,000',
        priceNote: '',
        summary: 'A magnificent eight bedroom house on a quarter acre, 300 metres from the tarmac, with clean documents ready.',
        description: 'A magnificent house with eight bedrooms on a quarter acre plot, 300 metres from the tarmac, with clean, ready documents.',
        specs: ['8 bedrooms', 'Quarter acre', '300 m from tarmac'],
        photos: [
            { src: 'images/g 1.jpeg', alt: 'Front of the eight bedroom house in Githingiri' },
            { src: 'images/g 2.jpeg', alt: 'Side view of the eight bedroom house in Githingiri' },
            { src: 'images/g 3.jpeg', alt: 'Another view of the eight bedroom house in Githingiri' },
            { src: 'images/g 4.jpeg', alt: 'The backyard of the eight bedroom house in Githingiri' },
            { src: 'images/g 5.jpeg', alt: 'The living room of the eight bedroom house in Githingiri' },
            { src: 'images/g 6.jpeg', alt: 'One of the bedrooms of the eight bedroom house in Githingiri' },
            { src: 'images/g 7.jpeg', alt: 'One of the bathrooms of the eight bedroom house in Githingiri' },
            { src: 'images/g 8.jpeg', alt: 'The kitchen of the eight bedroom house in Githingiri' },
            { src: 'images/g 9.jpeg', alt: 'The dining area of the eight bedroom house in Githingiri' },
            { src: 'images/g 10.jpeg', alt: 'The entrance of the eight bedroom house in Githingiri' },
            { src: 'images/g 11.jpeg', alt: 'The front yard of the eight bedroom house in Githingiri' },
            { src: 'images/g 12.jpeg', alt: 'The garage of the eight bedroom house in Githingiri' },
            { src: 'images/g 13.jpeg', alt: 'The laundry area of the eight bedroom house in Githingiri' },
            { src: 'images/g 14.jpeg', alt: 'The study or office of the eight bedroom house in Githingiri' },
            { src: 'images/g 15.jpeg', alt: 'The half bath of the eight bedroom house in Githingiri' },
            { src: 'images/g 16.jpeg', alt: 'The master en suite bedroom of the eight bedroom house in Githingiri' },
            { src: 'images/g 17.jpeg', alt: 'One of the other en suite bedrooms of the eight bedroom house in Githingiri' },
            { src: 'images/g 18.jpeg', alt: 'The family room of the eight bedroom house in Githingiri' },
            { src: 'images/g 19.jpeg', alt: 'The backyard garden of the eight bedroom house in Githingiri' },
            { src: 'images/g 20.jpeg', alt: 'The roof terrace of the eight bedroom house in Githingiri' },
            { src: 'images/g 21.jpeg', alt: 'The domestic staff quarter of the eight bedroom house in Githingiri' },
            { src: 'images/g 22.jpeg', alt: 'The separate studio apartment of the eight bedroom house in Githingiri' },
            { src: 'images/g 23.jpeg', alt: 'The kitchen of the eight bedroom house in Githingiri' },
            { src: 'images/g 24.jpeg', alt: 'One of the bedrooms of the eight bedroom house in Githingiri' },
            { src: 'images/g 25.jpeg', alt: 'One of the bathrooms of the eight bedroom house in Githingiri' },
        ],
        rooms: [
            {
                name: 'The house',
                title: 'Eight bedrooms',
                text: 'A magnificent house with eight bedrooms, on a quarter acre plot.',
                facts: ['8 bedrooms', 'Quarter acre plot']
            },
            {
                name: 'Location',
                title: 'Close to the tarmac',
                text: 'The property is 300 metres from the tarmac road in Githingiri.',
                facts: ['300 m from tarmac']
            },
            {
                name: 'Documents',
                title: 'Clean and ready',
                text: 'The documents are clean and ready.',
                facts: ['Clean documents']
            }
        ]
    },

    // ---------------------------------------------------------
    // 5. RIVERSIDE - HOUSE (NOT YET COMPLETE)
    // ---------------------------------------------------------
    {
        id: 'riverside-house',
        type: 'sale',
        featured: false,
        title: '4 bedroom house with an extra 2 bedroom house',
        location: 'Riverside',
        price: 'KES 15,000,000',
        priceNote: '',
        summary: 'A flat-roof house with four en suite bedrooms and a separate two bedroom house in the same compound. The main house is not yet complete.',
        description: 'A flat-roof house in Riverside with four en suite bedrooms, plus a separate two bedroom house in the same compound. The main house is not yet complete.',
        specs: ['4 bedrooms, all en suite', 'Extra 2 bedroom house', 'Not yet complete'],
        photos: [
            { src: 'images/lando.jpeg', alt: 'Front of the flat-roof house in Riverside' },
            { src: 'images/lando 1.jpeg', alt: 'Side view of the flat-roof house in Riverside' },
            { src: 'images/lando 2.jpeg', alt: 'The two bedroom house in the Riverside compound' },
            { src: 'images/lando 3.jpeg', alt: 'Another view of the flat-roof house in Riverside' },
            { src: 'images/lando 4.jpeg', alt: 'The backyard of the flat-roof house in Riverside' },
            { src: 'images/lando 5.jpeg', alt: 'The front yard of the flat-roof house in Riverside' },
            { src: 'images/lando 6.jpeg', alt: 'The garage of the flat-roof house in Riverside' },
            { src: 'images/lando 7.jpeg', alt: 'The kitchen of the flat-roof house in Riverside' },
            { src: 'images/lando 8.jpeg', alt: 'One of the bedrooms of the flat-roof house in Riverside' },
            { src: 'images/lando 9.jpeg', alt: 'One of the bathrooms of the flat-roof house in Riverside' },
            { src: 'images/lando 10.jpeg', alt: 'The dining area of the flat-roof house in Riverside' },
            { src: 'images/lando 11.jpeg', alt: 'The laundry area of the flat-roof house in Riverside' },
            { src: 'images/lando 12.jpeg', alt: 'The study or office of the flat-roof house in Riverside' },
            { src: 'images/lando 13.jpeg', alt: 'The half bath of the flat-roof house in Riverside' },
            { src: 'images/lando 14.jpeg', alt: 'The master en suite bedroom of the flat-roof house in Riverside' },
            { src: 'images/lando 15.jpeg', alt: 'One of the other en suite bedrooms of the flat-roof house in Riverside' },
            { src: 'images/lando 16.jpeg', alt: 'The family room of the flat-roof house in Riverside' },
            { src: 'images/lando 17.jpeg', alt: 'The backyard garden of the flat-roof house in Riverside' },
            { src: 'images/lando 18.jpeg', alt: 'The roof terrace of the flat-roof house in Riverside' },
            { src: 'images/lando 19.jpeg', alt: 'The domestic staff quarter of the flat-roof house in Riverside' },
            { src: 'images/lando 20.jpeg', alt: 'The separate studio apartment of the flat-roof house in Riverside' },
        ],
        rooms: [
            {
                name: 'The main house',
                title: 'Four en suite bedrooms',
                text: 'A flat-roof house with four bedrooms, all en suite. The house is not yet complete.',
                facts: ['Flat roof', '4 en suite bedrooms', 'Not yet complete']
            },
            {
                name: 'In the compound',
                title: 'A second house',
                text: 'A two bedroom house is also in the compound.',
                facts: ['2 bedroom house', 'Same compound']
            }
        ]
    },

    // ---------------------------------------------------------
    // 6. INDUSTRIAL PLOT - 4 ACRES
    // ---------------------------------------------------------
    {
        id: 'industrial-plot',
        type: 'sale',
        featured: false,
        title: '4 acre industrial plot',
        location: 'Off Garissa Highway',
        // CONFIRM: is 130M the TOTAL price for the 4 acres, or the price per acre?
        price: 'KES 130,000,000',
        priceNote: '',
        summary: 'A 4 acre industrial plot touching the tarmac road, 2 km from the Garissa Highway.',
        description: 'A 4 acre industrial plot that touches the tarmac road, 2 km from the Garissa Highway.',
        specs: ['4 acres', 'Touches tarmac road', '2 km from Garissa Highway'],
        roomsHeading: 'About the land',
        photos: [
            { src: 'images/industrial 1.jpeg', alt: 'The 4 acre industrial plot off Garissa Highway' },
            { src: 'images/industrial 2.jpeg', alt: 'The tarmac road along the industrial plot' },
            { src: 'images/industrial 3.jpeg', alt: 'Another view of the industrial plot' }
        ],
        rooms: [
            {
                name: 'Location',
                title: 'On the tarmac road',
                text: 'The plot touches the tarmac road and is 2 km from the Garissa Highway.',
                facts: ['Touches tarmac road', '2 km from Garissa Highway']
            },
            {
                name: 'Size',
                title: 'Four acres',
                text: 'A 4 acre plot for industrial use.',
                facts: ['4 acres', 'Industrial']
            }
        ]
    }

];