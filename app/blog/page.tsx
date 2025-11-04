import Link from 'next/link';
import { db } from '@/lib/db';
import { format } from 'date-fns';

export default function BlogPage() {
  const posts = db.getPublishedBlogPosts().sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Initialize with sample posts if empty
  if (posts.length === 0) {
    const samplePosts = [
      {
        title: 'Understanding Anxiety: A Guide to Managing Your Worries',
        slug: 'understanding-anxiety',
        excerpt: 'Anxiety is a common experience, but when it becomes overwhelming, it can significantly impact your daily life. Learn practical strategies to manage anxiety effectively.',
        content: `
# Understanding Anxiety: A Guide to Managing Your Worries

Anxiety is a natural human emotion that everyone experiences from time to time. However, when anxiety becomes persistent and overwhelming, it can interfere with your daily activities, relationships, and overall quality of life.

## What is Anxiety?

Anxiety is your body's natural response to stress. It's characterized by feelings of worry, nervousness, or unease about something with an uncertain outcome. While occasional anxiety is normal, chronic anxiety can be debilitating.

## Common Symptoms

- Racing thoughts
- Rapid heartbeat
- Difficulty concentrating
- Sleep problems
- Physical tension
- Avoidance of certain situations

## Coping Strategies

### 1. Deep Breathing Exercises
Practice deep, slow breathing to activate your body's relaxation response. Try the 4-7-8 technique: breathe in for 4 counts, hold for 7, and exhale for 8.

### 2. Mindfulness and Meditation
Regular mindfulness practice can help you stay grounded in the present moment rather than worrying about the future.

### 3. Physical Exercise
Regular physical activity is one of the most effective ways to reduce anxiety. Even a 30-minute walk can make a significant difference.

### 4. Challenge Negative Thoughts
Learn to identify and question anxious thoughts. Ask yourself: "Is this thought based on facts or feelings?"

### 5. Maintain a Healthy Lifestyle
- Get adequate sleep (7-9 hours)
- Limit caffeine and alcohol
- Eat a balanced diet
- Stay connected with supportive people

## When to Seek Professional Help

If anxiety is significantly impacting your life, interfering with work, relationships, or daily activities, it's time to seek professional help. Therapy, particularly Cognitive Behavioral Therapy (CBT), has been proven highly effective in treating anxiety disorders.

Remember, seeking help is a sign of strength, not weakness. You don't have to face anxiety alone.
        `,
        published: true,
        authorId: 'default',
      },
      {
        title: '5 Signs You Might Benefit from Therapy',
        slug: '5-signs-you-might-benefit-from-therapy',
        excerpt: 'Wondering if therapy is right for you? Here are five common signs that indicate you could benefit from professional support.',
        content: `
# 5 Signs You Might Benefit from Therapy

Many people wonder whether they should seek therapy. The truth is, you don't need to be in crisis to benefit from professional support. Here are five signs that therapy might be helpful for you.

## 1. You Feel Overwhelmed

If you're constantly feeling like you can't keep up with life's demands, therapy can provide you with coping strategies and a safe space to process your feelings.

## 2. Your Relationships Are Suffering

Recurring conflicts, communication issues, or feelings of disconnection in your relationships are all valid reasons to seek therapy.

## 3. You're Using Unhealthy Coping Mechanisms

If you find yourself relying on alcohol, food, or other substances to manage stress and emotions, therapy can help you develop healthier coping strategies.

## 4. You Can't Stop Worrying

Persistent worry that interferes with your daily life, sleep, or ability to enjoy activities is a sign that professional support could be beneficial.

## 5. You've Experienced a Major Life Change

Major transitions—whether positive or negative—can be challenging to navigate. Therapy provides support during times of change.

## Taking the First Step

If any of these signs resonate with you, consider reaching out to a mental health professional. Remember, seeking help is an act of self-care and strength.
        `,
        published: true,
        authorId: 'default',
      },
    ];

    samplePosts.forEach(post => db.createBlogPost(post));
    return <BlogPage />; // Reload with new posts
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-4">Our Blog</h1>
          <p className="text-xl text-center text-gray-600 mb-12">
            Insights, tips, and resources for your mental health journey
          </p>

          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                {post.coverImage && (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                )}
                <div className="p-8">
                  <div className="text-sm text-gray-600 mb-2">
                    {format(new Date(post.createdAt), 'MMMM d, yyyy')}
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-gray-800">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary-600 transition"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-gray-700 text-lg mb-4">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
                  >
                    Read More
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
