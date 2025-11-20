export const config = {
  siteName: "KidVibe",
  hero: {
    title: "Fashion for the Little Ones",
    subtitle: "Trendy, comfortable, and durable clothing for kids aged 3-17.",
    cta: "Shop Collection",
    image: "/assets/hero-uniform-sports.png"
  },
  categories: [
    { id: 'school', name: 'School Uniforms', image: '/assets/school-uniform.png' },
    { id: 'casual', name: 'Casual Wear', image: '/assets/casual-dress.png' }
  ],
  products: [
    {
      id: 1,
      name: "Classic Navy Blazer",
      price: 45.00,
      category: "school",
      ageGroup: "10-17",
      image: "/assets/school-uniform.png",
      description: "Premium quality blazer for school days."
    },
    {
      id: 2,
      name: "Floral Summer Dress",
      price: 29.99,
      category: "casual",
      ageGroup: "3-8",
      image: "/assets/casual-dress.png",
      description: "Lightweight and breathable for sunny days."
    },
    {
      id: 3,
      name: "Grey School Trousers",
      price: 25.00,
      category: "school",
      ageGroup: "10-17",
      image: "/assets/school-uniform.png",
      description: "Durable trousers with adjustable waist."
    },
    {
      id: 4,
      name: "Party Sparkle Dress",
      price: 55.00,
      category: "casual",
      ageGroup: "5-12",
      image: "/assets/casual-dress.png",
      description: "Perfect for birthdays and special occasions."
    }
  ],
  contact: {
    email: "hello@ministyle.com",
    phone: "9898989111",
    address: "123 Kids Avenue, Fashion City",
    ceo: "Subha"
  }
};
