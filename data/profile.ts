// Facts the Ask Ali chat can share. Keep these true: it repeats them to visitors as you.
export const profile = {
  name: 'Ali',
  bio: 'I’m a software engineer with 4+ years of experience in automotive and fintech. I design, code, and ship products. I’m passionate about web development, building tools, and sharing what I learn along the way.',
  availability: 'Yes, I’m available for work. Tell me about your project and we can take it from there.',
  email: 'ali.arelee48@gmail.com',
  github: 'Fortune-04',
  linkedin: 'https://www.linkedin.com/in/ali-hussin-0734b1188/'
}

export interface Faq {
  // Words or phrases that trigger this answer. Lowercase, no punctuation.
  keywords: string[]
  answer: string
}

// Skills from my resume. Asking about one of these gets a "yes".
export const skills = [
  'Java', 'Go', 'SQL', 'PL/SQL', 'JavaScript', 'Python', 'XQuery',
  'Spring Boot', 'React', 'Node.js', 'Tailwind CSS', 'Electron',
  'Azure', 'GitHub Actions', 'CI/CD', 'Docker', 'Kubernetes', 'Nginx', 'Git',
  'Oracle Database', 'Oracle APEX', 'PostgreSQL', 'MySQL', 'Kafka',
  'REST APIs', 'OpenAPI', 'JSON Schema', 'Salesforce', 'Microservices',
  'JUnit', 'Mockito', 'utPLSQL', 'SonarQube', 'golangci-lint', 'Black Duck', 'SecHub',
  'Agile', 'Scrum', 'Code Review', 'Jira', 'Confluence'
]

// The first entry with a matching keyword wins.
export const faqs: Faq[] = [
  {
    keywords: ['mercedes', 'benz', 'current job', 'current role', 'where do you work', 'where are you working'],
    answer: 'I’ve been a Full Stack Developer at Mercedes-Benz Malaysia since June 2023. I work on a customer data management and integration platform using Java and Oracle PL/SQL, including deduplication logic that cut duplicate customer records by about 30%. I also build Kafka-based microservices that sync with Salesforce, Go services on Azure Functions, and CI/CD pipelines with GitHub Actions.'
  },
  {
    keywords: ['fave', 'fintech', 'paylater', 'pay later'],
    answer: 'At Fave in Kuala Lumpur (July to December 2022), I was a Software Engineer on the PayLater product. I built REST APIs for online and offline transactions with Java, Spring Boot and PostgreSQL, reached about 80% test coverage on my features, and resolved 50+ SonarQube issues.'
  },
  {
    keywords: ['mimos', 'intern', 'internship', 'palm oil'],
    answer: 'I interned at MIMOS Berhad in Kuala Lumpur (September 2020 to February 2021). I worked with the Photonics team on a near-infrared analyzer for palm oil quality, and built a web app to visualise the quality grades with JavaScript, PHP and PostgreSQL.'
  },
  {
    keywords: ['work experience', 'years of experience', 'how many years', 'your experience', 'work history', 'career', 'background', 'where have you worked', 'resume', 'cv'],
    answer: 'I have 4+ years of software engineering experience:\n\nFull Stack Developer, Mercedes-Benz Malaysia (June 2023 to present)\nSoftware Engineer, Fave (July to December 2022)\nSoftware Engineering Intern, MIMOS Berhad (September 2020 to February 2021)\n\nAsk me about any of them.'
  },
  {
    keywords: ['study', 'studied', 'degree', 'university', 'education', 'cgpa', 'graduate', 'graduated'],
    answer: 'I have a Bachelor of Computer Science (Software Engineering) from the University of Malaya, Kuala Lumpur. I graduated in 2022 with a CGPA of 3.67.'
  },
  {
    keywords: ['where are you', 'where do you live', 'based', 'location', 'located', 'where are you from'],
    answer: 'I’m based in Seremban, Negeri Sembilan, Malaysia.'
  },
  {
    keywords: ['speak', 'spoken', 'malay', 'english'],
    answer: 'I speak Malay (native) and English (full professional proficiency).'
  },
  {
    keywords: ['specialise', 'specialize', 'specialisation', 'specialization', 'expertise', 'strengths'],
    answer: 'I specialise in Java, Go, Oracle PL/SQL and Microsoft Azure, especially customer data integration and deduplication, Kafka-based microservices, serverless security services and CI/CD.'
  }
]
