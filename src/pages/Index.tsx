import { useEffect, useState } from "react";
import { QuoteDisplay } from "@/components/quote-display";
import { QuotesList } from "@/components/quotes-list";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Quote, quotes as allQuotes, shuffleArray } from "@/lib/quotes";

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewedQuotes, setViewedQuotes] = useState<Set<number>>(new Set());

  // Shuffle quotes on initial load
  useEffect(() => {
    setQuotes(shuffleArray(allQuotes));
  }, []);

  // Mark current quote as viewed
  useEffect(() => {
    if (quotes.length > 0) {
      setViewedQuotes(prev => {
        const newSet = new Set(prev);
        newSet.add(quotes[currentIndex].id);
        return newSet;
      });
    }
  }, [currentIndex, quotes]);

  // Handle navigation
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < quotes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSelectQuote = (index: number) => {
    setCurrentIndex(index);
  };

  // Wait for quotes to be loaded
  if (quotes.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-lg animate-pulse">Loading quotes...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="container mx-auto py-8 px-4">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Inspirational Quotes</h1>
          <ThemeSwitcher />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <QuoteDisplay
              quote={quotes[currentIndex]}
              currentIndex={currentIndex}
              totalQuotes={quotes.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />
          </div>
          
          <div className="bg-card rounded-lg p-4 border shadow-sm">
            <QuotesList
              quotes={quotes}
              currentIndex={currentIndex}
              viewedQuotes={viewedQuotes}
              onSelectQuote={handleSelectQuote}
            />
          </div>
        </div>
      </div>
    </div>
  );
}