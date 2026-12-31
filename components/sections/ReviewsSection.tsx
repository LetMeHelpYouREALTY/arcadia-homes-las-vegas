"use client";

import { Star, Quote } from "lucide-react";
import Image from "next/image";

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  image?: string;
  date?: string;
}

// Typed-in review quotes were removed on Dec 31, 2026 (not from a live feed). Pass real reviews
// through the `reviews` prop; with none, the section links to Dr. Jan's Realtor.com reviews.
export const defaultReviews: Review[] = [];

interface ReviewsSectionProps {
  /** Custom reviews to display */
  reviews?: Review[];
  /** Custom title */
  title?: string;
  /** Custom subtitle */
  subtitle?: string;
  /** Google Business Profile URL */
  googleReviewsUrl?: string;
  /** Custom class name */
  className?: string;
}

export default function ReviewsSection({
  reviews = defaultReviews,
  title = "What Our Clients Say",
  subtitle = "Client reviews for Dr. Jan Duffy",
  googleReviewsUrl = "https://www.google.com/maps/search/?api=1&query=Centennial+Hills+Real+Estate+Homes+by+Dr.+Jan+Duffy",
  className = "",
}: ReviewsSectionProps) {
  return (
    <section className={`py-16 md:py-24 bg-slate-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">{subtitle}</p>
        </div>

        {reviews.length === 0 ? (
          <p className="text-center text-lg text-slate-700">
            Read Dr. Jan&apos;s client reviews on{" "}
            <a
              href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-600 underline hover:text-blue-700"
            >
              Realtor.com
            </a>{" "}
            (4.9 from 51 reviews, December 2026).
          </p>
        ) : (
        <div className={`grid grid-cols-1 gap-8 mx-auto ${reviews.length === 1 ? "max-w-xl" : reviews.length === 2 ? "md:grid-cols-2 max-w-4xl" : "md:grid-cols-3 max-w-6xl"}`}>
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
                  {review.image ? (
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-700 text-xl font-semibold">{review.name[0]}</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    {review.name}
                  </h3>
                  <p className="text-sm text-slate-600">{review.location}</p>
                </div>
              </div>

              <div className="flex items-center mb-4" aria-label={`${review.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300"
                    }`}
                  />
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-2 -left-2 h-8 w-8 text-blue-100" />
                <p className="text-slate-700 relative z-10 pl-4">
                  {review.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        )}

        {/* Google Reviews CTA */}
        <div className="text-center mt-12">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
          >
            See Dr. Jan's reviews on Google
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * Helper to convert reviews to schema format for ReviewSchema component
 * Use with: <ReviewSchema reviews={getReviewSchemaData(reviews)} />
 */
export function getReviewSchemaData(reviews: Review[]) {
  return reviews.map((review) => ({
    author: review.name,
    rating: review.rating,
    text: review.text,
    date: review.date,
  }));
}
