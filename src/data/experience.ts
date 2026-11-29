export type Role = { when: string; title: string; logo: { alt: string; src: string }; text: string }

const SILVERBERRY = { alt: 'Silverberry.ai logo', src: '/logos/silverberry-mask.png' }
const YORK = { alt: 'York University logo', src: '/logos/york.svg' }

export const ROLES: Role[] = [
  { when: 'May – Aug 2026', title: 'Software Development Intern at Silverberry.ai (WoundScribe)', logo: SILVERBERRY, text: 'Designed a Firestore schema, built Plot v1 (PDFs to videos & GIFs), shipped a website with 30 pages and ran QA.' },
  { when: 'May 2026 – now', title: 'Undergraduate Research Assistant at York University', logo: YORK, text: 'Building a Unity campus game with a team of 5, with levels modelled in Blender.' },
  { when: '2025 – 26', title: 'Peer Tutor at York University', logo: YORK, text: 'Tutored math & CS weekly and helped students debug code. Recognized with a Certificate of Recognition from Bethune College.' },
]

export const EDUCATION = {
  title: 'B.Sc. Computer Science, York University',
  dates: 'Sep 2023 – Dec 2027, Toronto, ON',
  courses: 'Key courses: Software Design, Data Structures, Databases, Software Tools (C and Linux), Applied Machine Learning',
}
