export type EducationEntry = {
  institution: string
  degree: string
  period: string
  location?: string
  logo?: string
}

export const education: EducationEntry[] = [
  {
    institution: 'Vishwakarma Institute Of Technology',
    degree: 'BTech - Artificial Intelligence',
    period: 'Sep 2023 – Aug 2027',
    location: 'Pune',
    logo: '/images/education/vit-logo.png',
  },
]
