export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  tags: string[];
  date: string;
  source: "Google" | "Website";
}

export const testimonials: Testimonial[] = [
  {
    id: "t-001",
    name: "Vishnu",
    rating: 5,
    text: "Excellent service from Prime Rides! They made the entire car buying process incredibly smooth. The team assisted me with the loan processing from start to finish, and I drove away in my dream car within days. Highly recommend for anyone looking for a reliable used car dealer in Dubai.",
    tags: ["loan process assistance", "reliable used car dealer"],
    date: "March 2025",
    source: "Google",
  },
  {
    id: "t-002",
    name: "Mohammed Sajil",
    rating: 5,
    text: "One of the best car buying experiences I've ever had. The inventory is impressive and the team is transparent about everything. They helped me secure financing at a great rate and the car was in even better condition than described. Truly a trustworthy dealership.",
    tags: ["transparent dealings", "great financing options"],
    date: "February 2025",
    source: "Google",
  },
  {
    id: "t-003",
    name: "Remy Sharaf",
    rating: 5,
    text: "Prime Rides made buying my pre-owned luxury car feel like a premium experience. Their attention to detail, honesty about the vehicle history, and post-sale support set them apart from other dealers in Al Qusais. I will definitely be coming back for my next car.",
    tags: ["premium experience", "honest vehicle history"],
    date: "January 2025",
    source: "Google",
  },
  {
    id: "t-004",
    name: "Ahmed Al Hashimi",
    rating: 5,
    text: "From the moment I walked into the showroom to the delivery of my car, everything was handled professionally. The team helped me understand every step of the paperwork and loan process. They truly care about their customers. A 5-star experience all the way!",
    tags: ["professional service", "loan process assistance"],
    date: "March 2025",
    source: "Google",
  },
  {
    id: "t-005",
    name: "Sarah Johnson",
    rating: 5,
    text: "As an expat new to Dubai, I was nervous about buying a used car. Prime Rides made it effortless. They handled all the paperwork, helped me get pre-approved for a loan before I even visited, and the car was immaculate. Couldn't be happier with my purchase!",
    tags: ["expat friendly", "hassle-free paperwork"],
    date: "December 2024",
    source: "Google",
  },
  {
    id: "t-006",
    name: "Khalid Al Mansouri",
    rating: 5,
    text: "This is my second car from Prime Rides and they continue to exceed expectations. The quality of their inventory and the transparency in pricing is unmatched in Dubai. They even helped me sell my old car at a great price. My go-to dealership now.",
    tags: ["reliable used car dealer", "transparent pricing"],
    date: "February 2025",
    source: "Google",
  },
];
