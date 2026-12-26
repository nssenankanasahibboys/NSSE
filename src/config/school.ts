export const SCHOOL_LINKS = {
  admissionForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSeiW5kkC2Q87Q4SDHfeqk23oJsKS7fFzePM_QJSHI97_9dzTw/viewform?usp=dialog',
  campusMap: 'https://maps.app.goo.gl/LweuMu8R46ywCJU86',
  instagram: 'https://www.instagram.com/nsse.nankana.sahib_boys/',
  facebook: 'https://www.facebook.com/profile.php?id=61596297509380',
  phoneHref: 'tel:+923334046555',
  phoneDisplay: '0333 404 6555',
  emailHref: 'mailto:nssenankanasahibboys@gmail.com',
  emailDisplay: 'nssenankanasahibboys@gmail.com',
  address: '2-km Mangtanwala Road, Nankana Sahib, Pakistan',
  plusCode: 'CPJP+2M Nankana Sahib, Pakistan',
} as const;

export interface CampusPhoto {
  id: string;
  src: string;
  alt: string;
  kicker: string;
  caption: string;
}

export const CAMPUS_GALLERY: CampusPhoto[] = [
  {
    id: 'campus-hero',
    src: '/assets/aistudio/campus_front_centered.jpg',
    alt: 'Campus building exterior of Nawaz Sharif School of Eminence, Nankana Sahib',
    kicker: 'Free Education · Limited Seats & Time',
    caption: 'Nawaz Sharif School of Eminence, Nankana Sahib',
  },
  {
    id: 'classroom-about',
    src: '/assets/aistudio/about_classroom_cropped.jpg',
    alt: 'Bright modern learning classroom inside Nawaz Sharif School of Eminence, Nankana Sahib',
    kicker: 'Learning Environment',
    caption: 'Inside Our Classroom, Nankana Sahib',
  },
  {
    id: 'smartboard',
    src: '/assets/aistudio/nsse_smartboard_wall_clean_1795344138970_e3e3d310.jpg',
    alt: 'Interactive smart board mounted inside a classroom at Nawaz Sharif School of Eminence',
    kicker: 'Modern Classroom Technology',
    caption: 'Interactive Smart Boards & Visual Learning',
  },
  {
    id: 'open-air',
    src: '/assets/aistudio/open_air_campus_cropped.jpg',
    alt: 'Green campus lawns, trees, and brick walkway at Nawaz Sharif School of Eminence',
    kicker: 'Open-Air Campus',
    caption: 'Playgrounds & Lush Green Spaces',
  },
];

export interface LabDiscipline {
  id: string;
  index: string;
  name: string;
  focus: string;
  summary: string;
}

export const LAB_DISCIPLINES: LabDiscipline[] = [
  {
    id: 'computer-science',
    index: '01',
    name: 'Computer Science',
    focus: 'Digital Literacy & Computing',
    summary:
      'A dedicated learning space helping students build practical computing skills, structured problem-solving, and confidence with modern technology.',
  },
  {
    id: 'biology',
    index: '02',
    name: 'Biology',
    focus: 'Living Systems & Inquiry',
    summary:
      'Encourages observation and hands-on understanding of life sciences, connecting classroom concepts directly to the living world.',
  },
  {
    id: 'chemistry',
    index: '03',
    name: 'Chemistry',
    focus: 'Matter & Practical Exploration',
    summary:
      'Supports guided scientific inquiry where students explore reactions, materials, and core chemistry principles beyond textbooks.',
  },
  {
    id: 'physics',
    index: '04',
    name: 'Physics',
    focus: 'Forces, Motion & Discovery',
    summary:
      'Gives students a clear practical grasp of how the physical world works through active demonstration and curiosity-driven study.',
  },
  {
    id: 'robotics',
    index: '05',
    name: 'Robotics',
    focus: 'Innovation & Engineering',
    summary:
      'Introduces practical STEM exploration, teamwork, and creative engineering thinking tailored to preparing students for the future.',
  },
];
