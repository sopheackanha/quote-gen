'use client'

import { useState } from 'react';
import type { Quote, QuoteState } from '@/lib/types';

export default function Homepage() {
  const [quote, setQuote] = useState<QuoteState | null>(null);
  const [loading, setLoading] = useState(false);

  const getRandomQuote = async () => {
    setLoading(true);
    try{
      const response = await fetch('/api/quotes');
      const data = await response.json();
      if (response.ok) {
        setQuote(data);
      } else {
        setQuote({error: 'Failed to fetch a quote. Please try again. :('});
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setQuote({ error: 'Network error. Check your connection.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-16 text-center shadow-2xl border border-white border-opacity-30 max-w-2xl w-full relative z-20 animate-container-float">
        <h1 className="text-4xl font-semibold text-gray-800 mb-4 drop-shadow-sm">Daily Dose of Quote</h1>
        <p className="text-lg text-gray-800 mb-10 font-light">Get a random quote to brighten your day</p>

        <div className="min-h-32 flex items-center justify-center mb-10 p-5 bg-gray bg-opacity-20 rounded-2xl border border-white border-opacity-30">
          <div>
            {loading ? (
              <div className="text-xl text-gray-800 italic leading-relaxed font-normal drop-shadow-sm animate-pulse">
                Loading...
              </div>
            ) : quote ? (
              'error' in quote ? (
                <div>
                  {quote.error}
                </div>
              ) : (
                <>
                  <div className="text-xl text-gray-800 italic leading-relaxed font-normal drop-shadow-sm">{quote.text}</div>
                  <div className="text-base text-gray-600 mt-4 font-light"> — {quote.author} </div>
                </>
              ) 
            ) : (
              <div className="text-xl text-gray-800 italic leading-relaxed font-normal drop-shadow-sm">Click the button below to discover a quote that will warm your heart! &lt;3</div>
            )
          }
          </div>
        </div>

        <button 
          onClick={getRandomQuote} disabled={loading}
          className={`btn-gradient animate-gradient-move border-none py-5 px-10 rounded-full text-white text-lg font-semibold cursor-pointer transition-all duration-300 shadow-xl hover:transform hover:-translate-y-1 hover:shadow-2xl active:transform active:-translate-y-0.5 uppercase tracking-wide ${loading ? 'opacity-70 pointer-events-none' : ''}`}>
            {loading ? 'Finding your quote...' : quote ? 'Get Another Quote' : 'Get My Quote'}
          </button>
      </div>
    </div>
  )
}