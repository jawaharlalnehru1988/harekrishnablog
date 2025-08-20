import AddBlogClient from './AddBlogClient';

interface AddBlogProps {
  params: Promise<{
    language: string;
  }>;
}

export default async function AddBlog({ params }: AddBlogProps) {
  const { language } = await params;
  
  return <AddBlogClient language={language} />;
}

export async function generateMetadata({ params }: AddBlogProps) {
  const { language } = await params;
  
  const languages = [
    { value: 'english', label: 'English' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'kannada', label: 'Kannada' },
    { value: 'hindi', label: 'Hindi' }
  ];
  
  const currentLanguage = languages.find(lang => lang.value === language);
  
  return {
    title: `Add Blog Post in ${currentLanguage?.label || language} | Hare Krishna Blog`,
    description: `Create and publish a new blog post in ${currentLanguage?.label || language}`,
  };
}

export async function generateStaticParams() {
  const languages = [
    { value: 'english', label: 'English' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'kannada', label: 'Kannada' },
    { value: 'hindi', label: 'Hindi' }
  ];
  
  return languages.map((language) => ({
    language: language.value,
  }));
}


