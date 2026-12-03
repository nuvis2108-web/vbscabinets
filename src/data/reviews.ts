// Real Google reviews, copied word for word from the VBS Google Business Profile.
// Rules: never edit a review's wording, never pick only the best lines out of a longer review, never invent or merge reviews.
// Use the reviewer's first name (and last initial if shown). Add the town only if the reviewer or the owner confirms it.
// When this list is empty, the reviews section is hidden.

export interface Review {
  name: string;
  /** Star rating given on Google, 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Exact review text from Google. */
  text: string;
  /** Optional, e.g. "Media wall · Waterdown". Only if confirmed. */
  project?: string;
  /** Month and year shown on Google, e.g. "November 2026". */
  date?: string;
}

export const reviews: Review[] = [];
