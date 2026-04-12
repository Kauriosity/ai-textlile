"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../context/AppContext';
import ResultCard from '../../components/ResultCard';

export default function ResultPage() {
  const { resultData } = useAppContext();
  const router = useRouter();

  // Redirect if no data is found (e.g. user refreshed the page)
  useEffect(() => {
    if (!resultData) {
      router.push('/');
    }
  }, [resultData, router]);

  if (!resultData) {
    return (
      <div style={{ textAlign: 'center', marginTop: '4rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading design...</p>
      </div>
    );
  }

  return (
    <div className="animation-fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 600 }}>Your Upcycled Design</h2>
        <button 
          onClick={() => router.push('/')}
          className="btn btn-secondary"
          style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}
        >
          Start New Design
        </button>
      </div>
      
      <ResultCard data={resultData} />
    </div>
  );
}
