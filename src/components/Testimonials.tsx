import { Quote, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { reviews, reviewSubjects } from "@/data/reviews";
import { getReviewWhatsAppLink } from "@/lib/whatsapp";

// One card per review. A subject without any gets a single "coming soon" card instead.
const cards = reviewSubjects.flatMap((subject) => {
  const found = reviews.filter((review) => review.subject === subject);
  return found.length > 0 ? found.map((review) => ({ subject, review })) : [{ subject, review: null }];
});

const arrowClass =
  "static h-11 w-11 translate-x-0 translate-y-0 border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-accent hover:text-accent-foreground";

const Testimonials = () => {
  return (
    <section className="navy-surface py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">What Our Students Say</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            {reviews.length > 0
              ? "Reviews from Edexcel Easy students, subject by subject."
              : "Student reviews are coming soon. If you have learned with us, we would love to hear from you."}
          </p>
        </div>

        <Carousel opts={{ align: "start" }} aria-label="Student reviews" className="max-w-6xl mx-auto">
          <CarouselContent>
            {cards.map(({ subject, review }, index) => (
              <CarouselItem key={`${subject}-${index}`} className="sm:basis-1/2 lg:basis-1/3">
                <figure className="flex h-full min-h-56 flex-col rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-md bg-accent px-2.5 py-1 text-sm font-semibold text-accent-foreground">
                      {subject}
                    </span>
                    <Quote className="h-5 w-5 text-accent" aria-hidden="true" />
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
                      <h3 className="mb-2 text-xl">{subject} reviews coming soon</h3>
                      <p className="mb-6 leading-relaxed text-primary-foreground/80">
                        Learned {subject} with Edexcel Easy? Tell us what helped you most, and your review could appear
                        here.
                      </p>
                      <a
                        href={getReviewWhatsAppLink(subject)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share your ${subject} review on WhatsApp`}
                        className="mt-auto inline-flex min-h-11 items-center self-start font-semibold text-accent underline-offset-4 hover:underline"
                      >
                        Share your review
                      </a>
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
      </div>
    </section>
  );
};

export default Testimonials;
