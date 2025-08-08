import { cn } from "@/lib/utils";
import { Quote } from "@/lib/quotes";

interface QuotesListProps {
  quotes: Quote[];
  currentIndex: number;
  viewedQuotes: Set<number>;
  onSelectQuote: (index: number) => void;
}

export function QuotesList({ 
  quotes, 
  currentIndex, 
  viewedQuotes,
  onSelectQuote
}: QuotesListProps) {
  return (
    <div className="w-full h-full overflow-auto pr-4">
      <h2 className="text-xl font-bold mb-4">All Quotes</h2>
      <div className="space-y-2">
        {quotes.map((quote, index) => (
          <div
            key={quote.id}
            onClick={() => onSelectQuote(index)}
            className={cn(
              "p-3 rounded-md border cursor-pointer transition-all hover:border-primary",
              currentIndex === index 
                ? "border-primary bg-primary/10" 
                : "border-border",
              viewedQuotes.has(quote.id) && currentIndex !== index
                ? "opacity-60"
                : "opacity-100"
            )}
          >
            <p className="text-sm line-clamp-2">{quote.text}</p>
            <p className="text-xs text-muted-foreground mt-1">— {quote.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}