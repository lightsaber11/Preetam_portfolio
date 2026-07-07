export interface Role {
  title: string;
  employmentType: string;
  period: string;
  duration: string;
}

export interface CompanyGroup {
  company: string;
  logo: string;
  totalDuration: string;
  location: string;
  // Roles at this company, most recent first (current role on top).
  roles: Role[];
  skills: string;
}

// Add more company groups below as the real history grows.
export const experience: CompanyGroup[] = [
  {
    company: 'Beetexting',
    logo: '🐝',
    totalDuration: '11 mos',
    location: 'Hyderabad, Telangana, India · On-site',
    roles: [
      { title: 'AI Developer', employmentType: 'Full-time', period: 'Apr 2026 - Present', duration: '4 mos' },
      { title: 'AI/ML Engineer Intern', employmentType: 'Internship', period: 'Sep 2025 - Mar 2026', duration: '7 mos' },
    ],
    skills: 'Python (Programming Language), Docker and +2 skills',
  },
];
