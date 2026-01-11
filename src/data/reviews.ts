export type Review = {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  verified: boolean;
};

const reviews: Review[] = [
  { id: 1, name: "Riya Patel", city: "Ahmedabad", rating: 5, text: "My skin feels hydrated within a week.", verified: true },
  { id: 2, name: "Ankit Shah", city: "Mumbai", rating: 4, text: "Lightweight and non-sticky.", verified: true },
  { id: 3, name: "Neha Mehta", city: "Pune", rating: 5, text: "Glow visible in days.", verified: true },
  { id: 4, name: "Karan Joshi", city: "Delhi", rating: 4, text: "Absorbs quickly.", verified: true },
  { id: 5, name: "Sneha Iyer", city: "Chennai", rating: 5, text: "Very nourishing.", verified: true },
  { id: 6, name: "Rahul Verma", city: "Indore", rating: 4, text: "Gentle on skin.", verified: true },

  { id: 7, name: "Pooja Desai", city: "Surat", rating: 5, text: "Natural and effective.", verified: true },
  { id: 8, name: "Amit Kulkarni", city: "Nagpur", rating: 4, text: "Good packaging.", verified: true },
  { id: 9, name: "Bhavya Jain", city: "Jaipur", rating: 5, text: "Skin feels fresh.", verified: true },
  { id: 10, name: "Siddharth Rao", city: "Bangalore", rating: 4, text: "Works under makeup.", verified: true },
  { id: 11, name: "Komal Agarwal", city: "Kolkata", rating: 5, text: "Perfect for daily use.", verified: true },
  { id: 12, name: "Yash Malhotra", city: "Noida", rating: 4, text: "Worth buying.", verified: true },

  { id: 13, name: "Nidhi Bansal", city: "Faridabad", rating: 5, text: "Nice glow.", verified: true },
  { id: 14, name: "Arjun Singh", city: "Ludhiana", rating: 4, text: "Simple and clean.", verified: true },
  { id: 15, name: "Tanya Kapoor", city: "Gurgaon", rating: 5, text: "Perfect night oil.", verified: true },
  { id: 16, name: "Rohit Nair", city: "Kochi", rating: 4, text: "Smooth texture.", verified: true },
  { id: 17, name: "Mehul Patel", city: "Vadodara", rating: 5, text: "Brightens skin.", verified: true },
  { id: 18, name: "Isha Malviya", city: "Ujjain", rating: 5, text: "Best face oil.", verified: true },
];

export default reviews;
