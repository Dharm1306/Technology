import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/animations/PageTransition';
import PageHero from '../components/common/PageHero';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';
import SpotlightTiltCard from '../components/animations/SpotlightTiltCard';
import { useFetch } from '../hooks/useFetch';
import { fetchPublicResource } from '../services/homepageService';
import { formatDate } from '../utils/formatDate';
import { useSEO } from '../hooks/useSEO';
import { useHomepage } from '../hooks/useHomepage';

const Blog = () => {
  const { siteData } = useHomepage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);

  const { data, loading, error, refetch } = useFetch(
    () =>
      fetchPublicResource('blogs', {
        page,
        limit: 9,
        ...(category ? { category } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      }),
    [page, category, search]
  );

  const { data: allRes } = useFetch(
    () => fetchPublicResource('blogs', { limit: 100 }),
    []
  );
  const categories = useMemo(
    () => Array.from(new Set((allRes?.data || []).map((b) => b.category).filter(Boolean))),
    [allRes]
  );

  const posts = data?.data || [];
  const pagination = data?.meta?.pagination;
  const sectionConfig = (siteData?.sections || []).find((s) => s.sectionKey === 'blog');

  useSEO({
    pageKey: 'blog',
    fallbackTitle: siteData?.company?.companyName
      ? `Blog | ${siteData.company.companyName}`
      : 'Blog',
  });

  return (
    <PageTransition>
      <PageHero
        eyebrow={sectionConfig?.subtitle || 'Journal'}
        title={sectionConfig?.heading || 'Blog'}
        description={sectionConfig?.description || ''}
      />

      <div className="bg-white py-16 md:py-24">
        <div className="section-container space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {categories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('');
                    setPage(1);
                  }}
                  className={`px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-all border ${
                    category === ''
                      ? 'bg-[#09090B] text-white border-[#09090B]'
                      : 'bg-white border-[#D4D4D8] text-[#52525B] hover:text-[#09090B] hover:border-[#09090B]'
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-all border ${
                      category === cat
                        ? 'bg-[#09090B] text-white border-[#09090B]'
                        : 'bg-white border-[#D4D4D8] text-[#52525B] hover:text-[#09090B] hover:border-[#09090B]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}

            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search articles..."
              className="studio-input md:w-72"
            />
          </div>

          {loading ? (
            <Loader />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : posts.length === 0 ? (
            <EmptyState title="No blog articles published yet" />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Link key={post._id} to={`/blog/${post.slug}`} className="group block h-full">
                    <SpotlightTiltCard className="overflow-hidden flex flex-col h-full">
                      <div className="aspect-[16/10] bg-[#FAFAFA] overflow-hidden border-b border-[#E4E4E7]">
                        {post.thumbnail?.url ? (
                          <img
                            src={post.thumbnail.url}
                            alt={post.thumbnail.altText || post.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full bg-white aww-grid flex items-center justify-center font-accent text-xs uppercase tracking-[0.16em] text-[#71717A]">
                            {post.category || 'Article'}
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between font-accent text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
                            <span>{post.category}</span>
                            <span className="text-[#71717A]">
                              {formatDate(post.publishedAt || post.createdAt)}
                            </span>
                          </div>
                          <h3 className="font-heading text-xl font-bold leading-snug text-[#09090B]">
                            {post.title}
                          </h3>
                          {post.excerpt ? (
                            <p className="text-sm text-[#52525B] line-clamp-3 leading-relaxed">
                              {post.excerpt}
                            </p>
                          ) : null}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase font-accent tracking-wider text-[#09090B]">
                          Read <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </SpotlightTiltCard>
                  </Link>
                ))}
              </div>
              <Pagination pagination={pagination} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Blog;
