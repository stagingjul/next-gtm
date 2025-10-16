import Link from 'next/link';

export default function ArticleNotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        The article you're looking for doesn't exist or has been removed.
      </p>
      <Link 
        href="/blog" 
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Back to Blog
      </Link>
    </div>
  );
}
