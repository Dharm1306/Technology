import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import { useFetch } from '../hooks/useFetch';
import { fetchPublicResource } from '../services/homepageService';
import { formatDate } from '../utils/formatDate';
import { useSEO } from '../hooks/useSEO';

const BlogDetails = () => {
  const { slug } = useParams();
  const { data: res, loading, error, refetch } = useFetch(
    () => fetchPublicResource(`blogs/${slug}`),
    [slug]
  );
  const post = res?.data;

  const { data: relatedRes } = useFetch(
    () =>
      post?.category
        ? fetchPublicResource('blogs', { category: post.category, limit: 4 })
        : Promise.resolve({ data: [] }),
    [post?.category]
  );
  const related = (relatedRes?.data || []).filter((b) => b.slug !== slug).slice(0, 3);

  useSEO({
    override: post?.seo?.metaTitle ? post.seo : null,
    fallbackTitle: post?.title || 'Blog Article',
  });

  return (
    <PageTransition>
      <PageHero eyebrow={post?.category || 'Journal'} title={post?.title || 'Article'} compact>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#52525B]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-accent uppercase tracking-[0.12em] text-[#09090B] hover:opacity-70 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>
          {post ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#09090B]" />
                {formatDate(post.publishedAt || post.createdAt)}
              </span>
              {post.readingTime ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#09090B]" /> {post.readingTime}
                </span>
              ) : null}
              {post.author?.name ? (
                <span>
                  By <strong className="text-[#09090B] font-medium">{post.author.name}</strong>
                  {post.author.designation ? ` · ${post.author.designation}` : ''}
                </span>
              ) : null}
            </>
          ) : null}
        </div>
      </PageHero>

      <div className="bg-white py-16 md:py-24">
        <div className="section-container max-w-4xl">
          {loading ? (
            <Loader />
          ) : error || !post ? (
            <ErrorState message={error || 'Article not found.'} onRetry={refetch} />
          ) : (
            <article className="space-y-10">
              {post.thumbnail?.url ? (
                <img
                  src={post.thumbnail.url}
                  alt={post.thumbnail.altText || post.title}
                  className="w-full rounded-3xl border border-[#E4E4E7] max-h-[520px] object-cover"
                />
              ) : null}

              <div className="text-[#3F3F46] text-base md:text-lg leading-[1.85] whitespace-pre-line border-t border-[#E4E4E7] pt-8">
                {post.content}
              </div>

              {post.tags?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-[#E4E4E7] bg-white font-accent text-xs text-[#09090B]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              ) : null}

              {related.length > 0 ? (
                <div className="border-t border-[#E4E4E7] pt-12 space-y-6">
                  <h2 className="font-heading text-2xl font-bold text-[#09090B]">
                    Related Articles
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {related.map((item) => (
                      <Link
                        key={item._id}
                        to={`/blog/${item.slug}`}
                        className="aww-card rounded-2xl p-5 hover:border-[#09090B] transition-colors"
                      >
                        <span className="font-accent text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                          {item.category}
                        </span>
                        <h3 className="font-heading text-base font-bold text-[#09090B] mt-2">
                          {item.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </article>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default BlogDetails;
