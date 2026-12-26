// Images go in public/img. Use `screens` for phone screenshots, `web` for a website screenshot,
// or both.
export const projects = [
  {
    name: 'FinTrack Mobile',
    kind: 'Freelance project, in progress',
    screens: [
      { src: 'img/fintrack-landing.jpg', alt: 'FinTrack welcome screen with an illustrated barbershop' },
      { src: 'img/fintrack-home.jpg', alt: 'FinTrack dashboard with monthly income, expenses and a tax deadline' },
      { src: 'img/fintrack-transactions.jpg', alt: 'FinTrack list of income and expense records' },
    ],
    about: 'A bookkeeping and tax-compliance app for Filipino non-VAT small businesses.',
    highlights: [
      'Recording, editing and deleting transactions',
      'Tax calendar with BIR filing deadlines',
      'Guided tour that walks new users through the app',
    ],
    tech: ['React Native (Expo)', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'FinTrack Web',
    kind: 'Freelance project, in progress',
    web: { src: 'img/fintrack-web.jpg', alt: 'FinTrack website landing page with a sample store dashboard' },
    about: 'The website for FinTrack, where businesses sign up and see their finances, and administrators review new accounts.',
    highlights: [
      'Landing, login and registration pages',
      'Customer dashboard with live business figures',
      'Admin dashboard for approving submitted businesses',
      'Email verification with a 6-digit code',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'EventQR',
    kind: 'Capstone team project, completed',
    screens: [
      { src: 'img/eventqr-1.png', alt: 'EventQR landing screen with a sample event pass' },
      { src: 'img/eventqr-2.png', alt: 'EventQR attendee pass with a QR code for a hackathon' },
      { src: 'img/eventqr-3.png', alt: 'EventQR event details with schedule, location and registration' },
    ],
    about: 'An Android event app that registers attendees, checks them in by QR code and tracks attendance.',
    highlights: [
      'Built the landing, login and registration screens',
      'Improved the organizer screens for events, attendees, rewards and reports',
      'Moved QR code creation from the app to the backend',
    ],
    tech: ['Kotlin', 'Java', 'Spring Boot', 'Supabase'],
  },
  {
    name: 'Wedding invitation site',
    kind: 'Freelance project',
    web: { src: 'img/wedding-web.jpg', alt: 'Wedding invitation home page with a floral logo over a photo of the couple' },
    about: 'A responsive, interactive invitation built as a freelance frontend project in February 2026.',
    highlights: [
      'Countdown to the wedding day',
      'Venue details with a map link and QR code',
      'Photo gallery, dress code and FAQ pages',
      'RSVP page that opens a short form',
    ],
    tech: ['React', 'Tailwind CSS'],
  },
];
