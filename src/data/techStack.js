// Used by both the moving strip and the "What I work with" list.
// Logos are in public/img/tech (from devicon.dev; Expo is from simpleicons.org).
// Add `white: true` to a logo that is too dark to see on the teal background.
export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'Java', logo: 'java', white: true },
      { name: 'Kotlin', logo: 'kotlin' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'C', logo: 'c' },
    ],
  },
  {
    group: 'Web',
    items: [
      { name: 'React', logo: 'react' },
      { name: 'HTML', logo: 'html5' },
      { name: 'CSS', logo: 'css3' },
      { name: 'Tailwind CSS', logo: 'tailwindcss' },
    ],
  },
  {
    group: 'Mobile',
    items: [
      { name: 'React Native with Expo', logo: 'expo', white: true },
      { name: 'Android Studio', logo: 'androidstudio' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Spring Boot', logo: 'spring' },
      { name: 'Node.js', logo: 'nodejs' },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql' },
      { name: 'MySQL', logo: 'mysql', white: true },
      { name: 'Supabase', logo: 'supabase' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', logo: 'git' },
      { name: 'GitHub', logo: 'github', white: true },
      { name: 'Figma', logo: 'figma' },
    ],
  },
];

export const techStack = skills.flatMap(({ items }) => items);
