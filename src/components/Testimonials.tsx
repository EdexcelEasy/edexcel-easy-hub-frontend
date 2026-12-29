import { useQuery } from "@tanstack/react-query";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { fetchGoogleReviews, GOOGLE_REVIEWS_URL, reviewsWidgetId } from "@/data/googleReviews";

const arrowClass =
  "static h-11 w-11 translate-x-0 translate-y-0 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-accent hover:text-accent-foreground";

/** Live Google reviews. If there are none to show, or the feed is down, only the Google button remains. */
const Testimonials = () => {
  const { data: reviews = [] } = useQuery({
    queryKey: ["google-reviews", reviewsWidgetId],
    queryFn: fetchGoogleReviews,
    enabled: Boolean(reviewsWidgetId),
    staleTime: Infinity,
    retry: 1,
  });
  const hasReviews = reviews.length > 0;

  return (
    <section className="navy-surface py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            {hasReviews ? "What Our Students Say" : "Student Reviews"}
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            {hasReviews
              ? "Reviews from our Google page."
              : "Read what students say about Edexcel Easy on Google, or tell us how your lessons went."}
          </p>
        </div>

        {hasReviews && (
          <Carousel opts={{ align: "start" }} aria-label="Student reviews from Google" className="max-w-6xl mx-auto mt-10 md:mt-12">
            <CarouselContent>
              {reviews.map((review) => {
                const stars = Math.round(review.rating?.value ?? 0);
                return (
                  <CarouselItem key={review.id} className="sm:basis-1/2 lg:basis-1/3">
                    <figure className="flex h-full flex-col rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6">
                      {stars > 0 && (
                        <div className="mb-4 flex gap-1" role="img" aria-label={`${stars} out of 5 stars`}>
                          {Array.from({ length: stars }, (_, i) => (
                            <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                          ))}
                        </div>
                      )}
                      {review.text && (
                        <blockquote className="mb-6 whitespace-pre-line break-words leading-relaxed text-primary-foreground/90">
                          {review.text}
                        </blockquote>
                      )}
                      <figcaption className="mt-auto">
                        <p className="font-semibold">{review.author.name || "Google user"}</p>
                        <p className="text-sm text-primary-foreground/70">Google review</p>
                      </figcaption>
                    </figure>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            {/* Three cards fit side by side on a computer, so arrows would have nothing to do there */}
            <div className={`mt-8 flex justify-center gap-3 ${reviews.length <= 3 ? "lg:hidden" : ""}`}>
              <CarouselPrevious className={arrowClass} />
              <CarouselNext className={arrowClass} />
            </div>
          </Carousel>
        )}

        <div className="mt-8 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-foreground"
          >
            <Star className="h-5 w-5 fill-current" aria-hidden="true" />
            Read or leave a Google review
          </a>
          {hasReviews && (
            <p className="mt-4 text-sm text-primary-foreground/70">
              Reviews powered by{" "}
              <a href="https://featurable.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Featurable
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
