/** Edexcel Easy on Google, where students can read every review and leave their own */
export const GOOGLE_REVIEWS_URL = "https://share.google/DQSmckNbW7JrUPPAc";

// The live Google reviews come through Featurable (https://featurable.com, free for up to 15 reviews).
// To connect them, paste the widget ID from Featurable (Embed > API) between the quotes. It is not a secret.
// While it is empty the live site shows only the Google button.
const FEATURABLE_WIDGET_ID = "";

// Local and Netlify preview copies show Featurable's own samples until then, each marked "[EXAMPLE REVIEW]"
const isPreview = /^(localhost$|deploy-preview-)/.test(typeof window === "undefined" ? "" : window.location.hostname);
export const reviewsWidgetId = FEATURABLE_WIDGET_ID || (isPreview ? "example" : "");

export interface GoogleReview {
  id: string;
  text: string | null;
  author: { name: string | null };
  rating: { value: number } | null;
}

export const fetchGoogleReviews = async (): Promise<GoogleReview[]> => {
  const response = await fetch(`https://api.featurable.com/v2/widgets/${reviewsWidgetId}`);
  if (!response.ok) throw new Error(`Google reviews feed answered ${response.status}`);
  const data = await response.json();
  if (!data.success) throw new Error("Google reviews feed failed");
  return data.widget.reviews;
};
