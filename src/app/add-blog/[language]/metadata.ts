import { Metadata } from 'next';

const languages = [
  { value: 'english', label: 'English' },
  { value: 'tamil', label: 'Tamil' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'kannada', label: 'Kannada' },
  { value: 'hindi', label: 'Hindi' }
];

export function generateMetadata({ params }: { params: { language: string } }): Metadata {
  const currentLanguage = languages.find(lang => lang.value === params.language);
  
  return {
    title: `Add Blog Post in ${currentLanguage?.label || params.language} | Hare Krishna Blog`,
    description: `Create and publish a new blog post in ${currentLanguage?.label || params.language}`,
  };
}

export function generateStaticParams() {
  return languages.map((language) => ({
    language: language.value,
  }));
}
