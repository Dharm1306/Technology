import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import PageTransition from '../components/animations/PageTransition';

const NotFound = () => (
  <PageTransition>
    <div className="min-h-[82vh] bg-white text-[#0F172A] flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 aww-grid aww-grid-mask opacity-60 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="font-heading font-bold text-[clamp(6rem,18vw,13rem)] leading-none text-gradient-brand opacity-25 select-none tracking-[-0.06em]">
          404
        </div>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-[#0F172A] -mt-12 md:-mt-16">
          Page Not Found
        </h1>
        <p className="text-[#475569] max-w-md leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="pt-2">
          <Button to="/" variant="primary" size="lg">
            <ArrowLeft className="w-4 h-4" /> Return Home
          </Button>
        </div>
      </div>
    </div>
  </PageTransition>
);

export default NotFound;
