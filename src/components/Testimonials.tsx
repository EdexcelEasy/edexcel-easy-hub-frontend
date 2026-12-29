import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { GOOGLE_REVIEWS_URL, reviewAge, reviews } from "@/data/reviews";

const arrowClass =
  "static h-10 w-10 shrink-0 translate-x-0 translate-y-0 md:h-11 md:w-11 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-accent hover:text-accent-foreground";

const Testimonials = () => (
  <section className="navy-surface py-20 bg-primary text-primary-foreground">
    <div className="container mx-auto px-4">
      <div className="text-center mb-10 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">What Our Students Say</h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto">Reviews from our Google page.</p>
      </div>

      <Carousel opts={{ align: "start" }} aria-label="Student reviews from Google" className="mx-auto flex max-w-7xl items-center gap-2 md:gap-4 [&>div]:flex-1">
        <CarouselPrevious className={arrowClass} />
        <CarouselContent>
          {reviews.map((review) => (
            <CarouselItem key={review.name} className="sm:basis-1/2 lg:basis-1/3">
              <figure className="flex h-full flex-col rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-5 md:p-6">
                <div className="mb-4 flex min-h-7 flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={`h-5 w-5 text-accent ${i < review.rating ? "fill-accent" : "opacity-60"}`} />
                    ))}
                  </div>
                  {review.subject && (
                    <span className="rounded-md bg-accent px-2.5 py-1 text-sm font-semibold text-accent-foreground">
                      {review.subject}
                    </span>
                  )}
                </div>

                {review.quote && (
                  <blockquote className="mb-6 leading-relaxed text-primary-foreground/90">“{review.quote}”</blockquote>
                )}
                {review.summary && (
                  <div className="mb-6">
                    <p className="mb-1 text-sm text-primary-foreground/70">Summary of their review</p>
                    <p className="leading-relaxed text-primary-foreground/90">{review.summary}</p>
                  </div>
                )}

                <figcaption className="mt-auto">
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-primary-foreground/70">{reviewAge(review)}</p>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext className={arrowClass} />
      </Carousel>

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
      </div>
    </div>
  </section>
);

export default Testimonials;
