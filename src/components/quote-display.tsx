import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Quote } from "@/lib/quotes";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Badge } from "./ui/badge";

interface QuoteDisplayProps {
  quote: Quote;
  currentIndex: number;
  totalQuotes: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function QuoteDisplay({
  quote,
  currentIndex,
  totalQuotes,
  onPrevious,
  onNext,
}: QuoteDisplayProps) {

  // Function to get badge color based on quote source
  const getBadgeVariant = (source: Quote["source"]) => {
    switch (source) {
      case "book":
        return "default";
      case "life":
        return "secondary";
      case "song":
        return "outline";
      case "movie":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <Badge variant={getBadgeVariant(quote.source)}>
            {quote.source.charAt(0).toUpperCase() + quote.source.slice(1)}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} / {totalQuotes}
          </span>
        </div>
      </CardHeader>
      <CardContent className="py-6">
        <blockquote className="text-2xl italic relative pl-4 border-l-4 border-primary">
          <p className="mb-4">{quote.text}</p>
          <footer className="text-right">
            <cite className="text-lg not-italic font-medium">
              — {quote.author}
            </cite>
          </footer>
        </blockquote>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          onClick={onPrevious}
          variant="outline"
          disabled={currentIndex === 0}
        >
          <ArrowLeftIcon className="mr-2 h-4 w-4" /> Previous
        </Button>
        <Button
          onClick={onNext}
          disabled={currentIndex === totalQuotes - 1}
        >
          Next <ArrowRightIcon className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}