import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Italian Cuisine Pension Wani no Ie | A Small Inn on a Hill Overlooking Lake Abashiri (Sample Site)',
    description:
      'A sample website for Italian Cuisine Pension Wani no Ie, a small inn on a wooded hill with a view of Lake Abashiri in Abashiri, Hokkaido.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Pension Wani no Ie',
  area: 'ABASHIRI, HOKKAIDO',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    rooms: { title: 'Rooms', lead: 'In 2022 we renovated the whole building and turned seven guest rooms into four larger ones.' },
    cuisine: { title: 'Dining', lead: 'The chef’s choice Italian full-course dinner, served one dish at a time.' },
    facilities: {
      title: 'Facilities',
      lead: 'Our dining room and baths, and what to enjoy around Abashiri each season.',
    },
    plans: { title: 'Plans', lead: 'Choose a plan and book it directly.' },
    access: { title: 'Access', lead: '15 minutes by car from Memanbetsu Airport, 8 minutes by car from JR Abashiri Station.' },
    sightseeing: { title: 'Sightseeing', lead: 'Places to visit around Abashiri and the Okhotsk coast, and travel times from nearby cities.' },
    guide: { title: 'Information & FAQ', lead: 'Check-in and check-out, payment, cancellation, children and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['On a hill above Lake Abashiri,', 'a small Italian inn.'],
    lead: 'A small pension surrounded by trees, on a hill with a view of Lake Abashiri.',
    introHeading: 'An Italian inn run by a couple',
    cards: {
      rooms: 'Twin and triple Western-style rooms',
      cuisine: 'Italian full-course dinner',
      facilities: 'Dining room, baths and seasonal fun',
      sightseeing: 'Places to visit around Abashiri',
      access: 'Getting here by car, plane or train',
      guide: 'Check-in, payment and cancellation',
    },
  },
  about: {
    concept: {
      body: [
        'Wani no Ie is a small pension run by a couple on a hill north of Lake Abashiri since 1983. We serve an Italian full-course dinner one dish at a time, with homemade bread and fresh pasta made from Hokkaido flour, local seafood and vegetables from nearby farms.',
      ],
    },
    story: {
      heading: 'The story of Wani no Ie',
      lead: 'More than 40 years since we opened in 1983 on a hill north of Lake Abashiri. Here is our story so far, and what lies ahead.',
      episodes: [
        {
          kind: 'craft',
          label: 'What we care about',
          title: 'Bread and pasta from Hokkaido wheat',
          body: [
            'Our bread, handmade fresh pasta and lasagna are made with Hokkaido flour (Haruyokoi). Most of our vegetables come from local farmers’ stands, and our seafood is local.',
          ],
        },
        {
          kind: 'land',
          label: 'This place',
          title: 'Seasons on the hill by Lake Abashiri',
          body: [
            'Outside the dining-room windows, flocks of long-tailed tits visit in winter and Ezo squirrels in autumn. From late January to early March, you can usually see the drift ice on the Sea of Okhotsk.',
          ],
        },
        {
          kind: 'future',
          label: 'Looking ahead',
          title: 'Take your time on the hill above the lake',
          body: [
            'In 2022 we renovated the whole building and turned seven guest rooms into four larger ones. On our quiet hill overlooking Lake Abashiri, enjoy an Italian full-course dinner made by the two of us, and your time in Abashiri. We hope to make your stay one you will want to come back to.',
          ],
        },
      ],
    },
    local: {
      heading: 'By Lake Abashiri',
      lead: 'A quiet spot surrounded by trees, on a hill north of Lake Abashiri.',
      items: [
        { title: 'Lake view', text: 'Lake Abashiri and the Yobito Peninsula lie beyond the trees, with beautiful sunsets.' },
        {
          title: 'Forest wildlife',
          text: 'Flocks of long-tailed tits (shima-enaga) can sometimes be seen from the dining room. Ezo squirrels visit in autumn.',
        },
        { title: 'Starry skies', text: 'With few lights around, the stars are clear at night.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'twin',
        name: 'Twin room',
        text: 'A Western-style room with Donan cedar on the wall behind the beds. Our four guest rooms are on the 2nd floor.',
        size: '17–22 m²',
        beds: 'Twin beds',
        capacity: '2 guests (junior high school age and up)',
        view: '',
        facilities: ['Wi-Fi', 'Non-smoking building', 'Shared bath and toilets (baths are used privately by each room)'],
      },
      {
        type: 'triple',
        name: 'Triple room',
        text: 'A Western-style room with three beds, for up to three guests.',
        size: '17–22 m²',
        beds: 'Three beds',
        capacity: '2–3 guests (junior high school age and up)',
        view: '',
        facilities: ['Wi-Fi', 'Non-smoking building', 'Shared bath and toilets (baths are used privately by each room)'],
      },
    ],
    amenities: {
      heading: 'Amenities',
      items: [
        'Yukata robe',
        'Bath towel and face towel',
        'Toothbrush',
        'Table mirror',
        'Sofa, desk and tea set',
        'Down duvet and spare blanket',
      ],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In the 1st-floor dining room',
        time: '18:20–20:00',
        text: 'The chef’s choice Italian full course: antipasto, lasagna, handmade fresh pasta, fish, meat, dolce, coffee and bread, served one dish at a time. Dinner starts at the same time for all guests.',
      },
      {
        name: 'Breakfast',
        style: 'In the 1st-floor dining room',
        time: '7:30–8:10',
        text: 'A Western breakfast with vegetable soup, salad with an egg dish, bread and coffee.',
      },
    ],
    menu: {
      heading: 'Sample dishes',
      note: 'The menu changes with the season and the day.',
      items: [
        'Homemade bread, fresh pasta and lasagna made with Hokkaido “Haruyokoi” flour',
        'Seafood antipasto platter',
        'Fresh pasta with snow crab cream sauce',
        'Grilled Okhotsk cod',
        'Beef tagliata',
        'Tiramisu',
      ],
    },
    allergy: {
      heading: 'Drinks and food allergies',
      text: 'Italian wine (from 4,000 yen per bottle, 900 yen per glass), beer and other drinks are available for a charge. If you have food allergies, please contact us before booking.',
    },
  },
  facilities: {
    items: [
      {
        name: 'Dining room',
        hours: '',
        text: 'Dinner and breakfast are served in the 1st-floor dining room (5 tables, 10 seats).',
      },
      {
        name: 'Baths',
        hours: 'Until 21:00',
        text: 'Two baths on the 1st floor, each locked and used privately by one room at a time, in order of arrival. Baths are not available in the morning. They are not hot springs.',
      },
      { name: 'Toilets and washrooms', hours: '', text: 'Separate men’s and women’s toilets and washrooms on the 1st and 2nd floors.' },
    ],
    activities: {
      heading: 'Seasonal fun',
      items: [
        { name: 'Moss phlox', text: 'The hill of Higashimokoto Shibazakura Park turns pink with moss phlox.', note: 'Spring' },
        {
          name: 'Coral grass and squirrels',
          text: 'The coral grass of Lake Notoro turns red, and Ezo squirrels visit the inn.',
          note: 'Autumn',
        },
        {
          name: 'Drift ice',
          text: 'Drift ice usually appears in late January and can be seen from February to early March.',
          note: 'Winter',
        },
      ],
    },
  },
  plans: {
    note: 'Prices are per adult per night, including tax and accommodation tax. Bookings are for two or more guests. Infants and elementary school children cannot stay.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '63-12 Yobito, Abashiri, Hokkaido 099-2421',
    map: 'Map',
    mapQuery: '北海道網走市呼人63-12',
    routes: [
      {
        label: 'By plane',
        value: 'About 15 minutes by car from Memanbetsu Airport. Or take a bus for Abashiri (about 15 minutes) to “Hotel Abashirikoso-mae” and walk about 5 minutes.',
      },
      {
        label: 'By train',
        value: 'About 8 minutes by car from JR Abashiri Station. Or take an airport bus from stop 2 in front of the station (about 8 minutes) to “Hotel Abashirikoso-mae” and walk about 5 minutes.',
      },
      {
        label: 'By car',
        value: 'On Route 39, turn at the Hotel Abashirikoso traffic light, cross the JR railway crossing and turn left. Go about 50 m toward the ski area, then up the slope on the right for about 100 m.',
      },
    ],
    parking: { heading: 'Parking', text: 'Free parking for 10 cars.' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 16:00 to 18:00. Dinner starts for all guests at 18:20, so please arrive by 18:00. We do not offer pick-up service.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Abashiri Prison Museum', distance: 'Abashiri', text: '' },
      { name: 'Hokkaido Museum of Northern Peoples', distance: 'Abashiri', text: '' },
      { name: 'Okhotsk Ryuhyo Museum', distance: 'Abashiri', text: '' },
      { name: 'Aurora drift ice sightseeing icebreaker', distance: 'Abashiri, winter', text: '' },
      { name: 'Coral grass of Lake Notoro', distance: 'Abashiri, autumn', text: '' },
      { name: 'Higashimokoto Shibazakura Park', distance: 'Ozora, spring', text: '' },
    ],
    course: {
      heading: 'Travel times by car',
      lead: 'Approximate driving times.',
      steps: [
        { time: 'About 8 min', title: 'From JR Abashiri Station', text: '' },
        { time: 'About 15 min', title: 'From Memanbetsu Airport', text: '' },
        { time: 'About 90 min', title: 'From Utoro (Shiretoko)', text: 'About 90 km' },
        { time: 'About 2.5–3 hours', title: 'From Asahikawa', text: 'About 210 km' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: '16:00–18:00 (please arrive by 18:00)' },
        { label: 'Check-out', value: 'By 9:30' },
        { label: 'Bookings', value: 'Two or more guests. Rooms cannot be booked for four or more guests' },
        { label: 'Children', value: 'Guests of junior high school age and up (infants and elementary school children cannot stay)' },
        { label: 'Payment', value: 'Cash or credit card (VISA, JCB, Mastercard, AMEX)' },
        { label: 'Smoking', value: 'The whole building is non-smoking' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 30 days before', value: '5% of the room rate' },
        { label: 'From 14 days before', value: '10% of the room rate' },
        { label: 'From 7 days before', value: '30% of the room rate' },
        { label: 'From 2 days before', value: '50% of the room rate' },
        { label: 'On the day', value: '100% of the room rate' },
      ],
      note: 'This is the policy on our official website. Bookings via travel sites follow each site’s policy.',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Do you have room-only or breakfast-only plans?',
          a: 'We do not offer room-only stays. All plans include the full-course dinner and breakfast.',
        },
        {
          q: 'Can we stay with children?',
          a: 'Guests of junior high school age and up are welcome. We are sorry, but infants and elementary school children cannot stay.',
        },
        { q: 'Can I stay alone?', a: 'Bookings are for two or more guests.' },
        {
          q: 'Do you offer pick-up service?',
          a: 'As the two of us prepare all the meals, we do not offer pick-up service. Please use a bus or taxi.',
        },
        {
          q: 'When can we see drift ice?',
          a: 'Drift ice usually appears in late January and can be seen from February to early March. In winter the lowest temperature reaches −10 to −15°C, and 10–30 cm of snow can fall in one night.',
        },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone or email.',
    phoneLabel: 'Phone',
    phone: '+81-152-48-2838',
    hours: 'Email: p.waninoie@sunny.ocn.ne.jp',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  news: {
    heading: 'News',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. We are celebrating an anniversary.',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
