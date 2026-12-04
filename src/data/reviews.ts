// Real Google reviews, copied word for word from the VBS Google Business Profile.
// Rules: never edit a review's wording, never pick only the best lines out of a longer review, never invent or merge reviews.
// Use the reviewer's first name (and last initial if shown). Add the town only if the reviewer or the owner confirms it.
// When this list is empty, the reviews section is hidden.

export interface Review {
  name: string;
  /** Star rating given on Google, 1 to 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Exact review text from Google. Blank lines separate paragraphs. */
  text: string;
  /** Optional, e.g. "Media wall · Waterdown". Only if confirmed. */
  project?: string;
  /** Month and year shown on Google, e.g. "November 2026". */
  date?: string;
}

// Copied 2026-12-03 from owner screenshots of the Google profile. Kumar P. and Sruthi K. left 5 stars with no text, so they are counted in site.googleRating but not shown.
// Dates are the month implied by Google's "x weeks ago" on 2026-12-03. Projects come from each review's own wording.
export const reviews: Review[] = [
  {
    name: "Felix V.",
    rating: 5,
    project: "Living room built-in",
    date: "November 2026",
    text: "We couldn’t be happier with the work Vishal did for us! He built and installed a custom built-in closet in our living room, and the result turned out fantastic. Vishal was professional, reliable, and incredibly detail-oriented throughout the entire process. You can tell he takes pride in his work and really cares about getting everything just right. The craftsmanship and attention to detail were excellent. We highly recommend Vishal and would definitely work with him again!",
  },
  {
    name: "Ike T.",
    rating: 5,
    project: "Fireplace and wardrobes",
    date: "November 2026",
    text: "Vishal of VBS is an amazing workman. His attention to detail and craftsmanship is second to none. He has done loads dog work from custom fireplace to custom wardrobe for my daughter’s rooms. I will highly recommend VBS for any of your wood work.",
  },
  {
    name: "Ramesh G.",
    rating: 5,
    project: "Closet shelving and more",
    date: "October 2026",
    text: "I initially contacted Vishal for a closet shelving project and was so impressed with the work that I immediately shared the photos in my community WhatsApp group. Since then, I’ve reached out to him for several other projects, including work at my store in Oakville.\n\nVishal is reliable, skilled, and does excellent work. I would definitely recommend him for any wood-related or custom projects. You won’t be disappointed!",
  },
  {
    name: "Chetna S.",
    rating: 5,
    project: "Accent wall",
    date: "October 2026",
    text: "We had Vishal hired to remodel our white wall into an accent wall with a custom floating cabinet. Only one word - \"Best\". His attention to detail and meticulously doing the job, result is wonderful. We garnered lots of appreciation and lots of talking with our new accent wall. We highly recommend him for this work. Try him and you will not regret for sure. I am going to run to him again for adding some newness to the bedroom walls as well.",
  },
  {
    name: "Robin F.",
    rating: 5,
    date: "October 2026",
    text: "Exceptional Service from Start to Finish!\n\nI cannot say enough wonderful things about working with Vishal! From the very beginning, his communication was outstanding, his attention to detail was impeccable, and his commitment to delivering exceptional service truly set him apart.\n\nVishal was professional, responsive, patient, and genuinely invested in making sure every detail was perfect. His pricing was extremely fair and competitive, and the quality of service far exceeded our expectations.\n\nWhat impressed me most was his reliability, transparency, and willingness to go above and beyond. It’s rare to find someone who combines exceptional customer service, quality workmanship, and great value so effortlessly.\n\nIf you’re looking for someone who takes pride in their work and truly cares about their clients, Vishal is your person!\n\nAn absolute pleasure to work with, and I would recommend him without hesitation. Thank you, Vishal, for making the entire experience so seamless and enjoyable!",
  },
  {
    name: "Shruthi V.",
    rating: 5,
    project: "Garage and laundry shelving",
    date: "October 2026",
    text: "We had a great experience with VBS! They did an amazing job installing our garage shelves and laundry room shelves. He was very knowledgeable, professional, and efficient, and finished the job quickly without compromising on quality. He also offered great ideas and suggestions to help us make the most of our space, which we really appreciated. The shelves turned out great, and everything looks neat, organized, and functional. We highly recommend VBS Closets and cabinets to anyone looking for quality shelving and storage solutions. We would definitely use them again!",
  },
  {
    name: "Phanik M.",
    rating: 5,
    date: "October 2026",
    text: "Vishal did a great job bringing our ideas to life. He was patient, professional, and paid attention to every detail. Very happy with the result! Highly recommend VBS Closets & Cabinets.",
  },
  {
    name: "Kalyani M.",
    rating: 5,
    project: "Cabinets",
    date: "October 2026",
    text: "We had a great experience! He was professional, helpful, and paid close attention to detail. The cabinets turned out beautifully, and we’re very happy with his work. Highly recommend!",
  },
];
