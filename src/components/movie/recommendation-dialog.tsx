"use client";

import { useState } from "react";
import { Sparkles, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { getMovieRecommendations } from "@/app/actions";
import { Badge } from "../ui/badge";

const sampleLikedMovies = [
  "Cosmic Odyssey",
  "The Last Stand",
  "Neon City 2077",
];

export function RecommendationDialog() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setRecommendations([]);
    const result = await getMovieRecommendations(sampleLikedMovies);
    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Recommendation Error",
        description: result.error || "Could not fetch recommendations.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="bg-primary/10 border-primary text-primary hover:bg-primary/20 hover:text-primary">
          <Sparkles className="mr-2 h-4 w-4" />
          <span>AI Recommendations</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            AI Movie Recommendations
          </DialogTitle>
          <DialogDescription>
            Based on movies you like, here are some AI-powered suggestions for
            your next movie night.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div>
            <h4 className="font-semibold mb-2 text-primary-foreground">
              Movies you like:
            </h4>
            <div className="flex flex-wrap gap-2">
              {sampleLikedMovies.map((movie) => (
                <Badge key={movie} variant="secondary">
                  {movie}
                </Badge>
              ))}
            </div>
          </div>

          {recommendations.length > 0 && (
            <div>
              <h4 className="font-semibold mb-2 text-accent">
                Our suggestions for you:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-primary-foreground/90">
                {recommendations.map((rec) => (
                  <li key={rec}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            onClick={handleGetRecommendations}
            disabled={isLoading}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {isLoading ? (
              <>
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                <span>Thinking...</span>
              </>
            ) : (
              "Suggest New Movies"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
