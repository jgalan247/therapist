import { notFound } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { format } from 'date-fns';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = db.getBlogPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Blog
          </Link>

          <article className="bg-white rounded-lg shadow-lg overflow-hidden">
            {post.coverImage && (
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-96 object-cover"
              />
            )}

            <div className="p-8 md:p-12">
              <div className="text-sm text-gray-600 mb-4">
                {format(new Date(post.createdAt), 'MMMM d, yyyy')}
              </div>

              <h1 className="text-5xl font-bold mb-6 text-gray-900">
                {post.title}
              </h1>

              <div className="prose prose-lg max-w-none">
                {post.content.split('\n').map((paragraph, index) => {
                  if (paragraph.startsWith('# ')) {
                    return (
                      <h1 key={index} className="text-4xl font-bold mt-8 mb-4">
                        {paragraph.replace('# ', '')}
                      </h1>
                    );
                  } else if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-3xl font-bold mt-6 mb-3">
                        {paragraph.replace('## ', '')}
                      </h2>
                    );
                  } else if (paragraph.startsWith('### ')) {
                    return (
                      <h3 key={index} className="text-2xl font-bold mt-4 mb-2">
                        {paragraph.replace('### ', '')}
                      </h3>
                    );
                  } else if (paragraph.startsWith('- ')) {
                    return (
                      <li key={index} className="ml-4">
                        {paragraph.replace('- ', '')}
                      </li>
                    );
                  } else if (paragraph.trim() === '') {
                    return <br key={index} />;
                  } else {
                    return (
                      <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                        {paragraph}
                      </p>
                    );
                  }
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="bg-primary-50 rounded-lg p-6">
                  <h3 className="text-2xl font-bold mb-4">
                    Interested in Learning More?
                  </h3>
                  <p className="text-gray-700 mb-4">
                    If you found this article helpful and would like to explore these
                    topics further in a therapeutic setting, I&apos;m here to help.
                  </p>
                  <Link
                    href="/booking"
                    className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
                  >
                    Schedule a Session
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
