import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';
import { formatDate } from '../../utils/formatDate';

const BlogSection = ({ blogs = [], sectionConfig }) => {
  if (!blogs || blogs.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-white text-[#09090B] border-y border-[#E4E4E7]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            subtitle={sectionConfig?.subtitle || 'Journal'}
            heading={sectionConfig?.heading || 'Latest Insights'}
            description={sectionConfig?.description}
            className="mb-0"
          />
          <Button to={sectionConfig?.buttonUrl || '/blog'} variant="outline" className="shrink-0">
            {sectionConfig?.buttonText || 'All Articles'} <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((post) => (
            <Link key={post._id || post.slug} to={`/blog/${post.slug}`} className="group block h-full">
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
                    <div className="w-full h-full bg-white aww-grid flex items-center justify-center font-accent text-xs uppercase tracking-[0.18em] text-[#71717A]">
                      {post.category || 'Article'}
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-accent text-[10px] uppercase tracking-[0.14em] text-[#52525B]">
                      <span>{post.category}</span>
                      <span className="text-[#71717A]">
                        {formatDate(post.publishedAt || post.createdAt)}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold leading-snug line-clamp-2 text-[#09090B]">
                      {post.title}
                    </h3>
                    {post.excerpt ? (
                      <p className="text-sm text-[#52525B] line-clamp-2 leading-relaxed">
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
      </div>
    </section>
  );
};

export default BlogSection;
