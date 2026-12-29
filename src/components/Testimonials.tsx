import { Quote, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { GOOGLE_REVIEWS_URL, reviews, reviewSubjects } from "@/data/reviews";
import { getReviewWhatsAppLink } from "@/lib/whatsapp";

// One card per review. A subject without any gets a single "What to expect" card instead.
const cards = reviewSubjects.flatMap((subject) => {
  const found = reviews.filter((review) => review.subject === subject.name);
  return found.length > 0 ? found.map((review) => ({ subject, review })) : [{ subject, review: null }];
});

const arrowClass =
  "static h-11 w-11 translate-x-0 translate-y-0 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-accent hover:text-accent-foreground";

const hasReviews = reviews.length > 0;

const Testimonials = () => {
  return (
    <section className="navy-surface py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            {hasReviews ? "What Our Students Say" : "What to Expect in Each Subject"}
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            {hasReviews
              ? "Reviews from Edexcel Easy students, subject by subject."
              : "A quick look at how we help you learn. Student reviews will join these cards as they come in."}
          </p>
        </div>

        <Carousel opts={{ align: "start" }} aria-label={hasReviews ? "Student reviews" : "What to expect in each subject"} className="max-w-6xl mx-auto">
          <CarouselContent>
            {cards.map(({ subject, review }, index) => (
              <CarouselItem key={`${subject.name}-${index}`} className="sm:basis-1/2 lg:basis-1/3">
                <figure className="flex h-full min-h-56 flex-col rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-md bg-accent px-2.5 py-1 text-sm font-semibold text-accent-foreground">
                      {subject.name}
                    </span>
                    {review ? (
                      <Quote className="h-5 w-5 text-accent" aria-hidden="true" />
                    ) : (
                      <span className="text-sm text-primary-foreground/80">What to expect</span>
                    )}
                  </div>

                  {review ? (
                    <>
                      {review.rating && (
                        <div className="mb-3 flex gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }, (_, i) => (
                            <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                          ))}
                        </div>
                      )}
                      <blockquote className="mb-6 leading-relaxed text-primary-foreground/90">{review.text}</blockquote>
                      <figcaption className="mt-auto">
                        <p className="font-semibold">{review.name}</p>
                        <p className="text-sm text-primary-foreground/70">{review.level}</p>
                      </figcaption>
                    </>
                  ) : (
                    <>
                      <h3 className="mb-2 text-xl">{subject.headline}</h3>
                      <p className="mb-6 leading-relaxed text-primary-foreground/80">{subject.expect}</p>
                      <p className="mt-auto text-sm text-primary-foreground/80">
                        Learned {subject.name} with us?{" "}
                        <a
                          href={getReviewWhatsAppLink(subject.name, subject.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Share your ${subject.name} review on WhatsApp`}
                          className="inline-block py-2 font-semibold text-accent underline-offset-4 hover:underline"
                        >
                          Share your review
                        </a>
                      </p>
                    </>
                  )}
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious className={arrowClass} />
            <CarouselNext className={arrowClass} />
          </div>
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
};

export default Testimonials;
