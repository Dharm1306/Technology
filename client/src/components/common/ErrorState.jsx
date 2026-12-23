import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from './Button';

const ErrorState = ({ message = 'Unable to load content.', onRetry }) => (
  <div className="aww-card rounded-2xl border border-[#E4E4E7] bg-white p-10 text-center max-w-lg mx-auto my-12">
    <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center mx-auto mb-4">
      <AlertTriangle className="w-5 h-5" />
    </div>
    <p className="text-[#09090B] font-heading text-xl font-bold mb-2">Something went wrong</p>
    <p className="text-[#52525B] text-sm mb-6 leading-relaxed">{message}</p>
    {onRetry ? (
      <Button variant="primary" onClick={onRetry}>
        Try Again
      </Button>
    ) : null}
  </div>
);

export default ErrorState;
