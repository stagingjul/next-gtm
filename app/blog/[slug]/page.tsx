import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles } from '@/lib/articles';

export const revalidate = 3600; // Revalidate this page every hour

// Generate static params for all articles
export async function generateStaticParams() {
  const articles = await getArticles();
  
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Add metadata for SEO
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  
  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
    };
  }
  
  return {
    title: article.meta_title || article.title,
    description: article.meta_description || article.summary,
    openGraph: {
      title: article.meta_title || article.title,
      description: article.meta_description || article.summary,
      images: article.featured_image_url ? [article.featured_image_url] : [],
    },
  };
}

export default async function BlogDetail({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  
  if (!article) {
    notFound();
  }
  
  return (
    <article className="max-w-3xl mx-auto">
      <Link 
        href="/blog" 
        className="text-blue-600 dark:text-blue-400 hover:underline mb-6 inline-block"
      >
        ← Back to all articles
      </Link>
      
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
      
      {article.featured_image_url && (
        <div className="relative h-64 md:h-96 w-full mb-6 rounded-lg overflow-hidden">
          <Image
            src={article.featured_image_url}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>
      )}
      
      <div className="prose dark:prose-invert max-w-none">
        {/* 
          In a real application, you might want to use a markdown or rich text renderer here
          For this example, we're just using dangerouslySetInnerHTML
        */}
        <div dangerouslySetInnerHTML={{ __html: article.content }} />
      </div>
    </article>
  );
}
