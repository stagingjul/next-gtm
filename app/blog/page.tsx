import Link from 'next/link';
import Image from 'next/image';
import { getArticles } from '@/lib/articles';

export const revalidate = 3600; // Revalidate this page every hour

export default async function BlogList() {
  const articles = await getArticles();

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Our Blog</h1>
      
      {articles.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-lg">No articles found.</p>
          <p className="text-sm text-gray-500 mt-2">Check back soon for new content!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          {articles.map((article) => (
            <div 
              key={article.id} 
              className="flex flex-col border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden"
            >
              {article.featured_image_url && (
                <div className="relative h-48 w-full">
                  <Image
                    src={article.featured_image_url}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}
              
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-xl font-semibold mb-2">
                  <Link 
                    href={`/blog/${article.slug}`}
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {article.title}
                  </Link>
                </h2>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                  {article.summary}
                </p>
                
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-blue-600 dark:text-blue-400 hover:underline self-start mt-2"
                >
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
