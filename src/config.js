// ==========================================
// CLIENT GYM CONFIGURATION FILE
// Edit these values to customize the gym details
// ==========================================

export const GYM_CONFIG = {
  // 1. Gym Name and Branding
  name: "IRON LEGION FITNESS", // Change to client gym name
  logoName: "IRON LEGION",
  tagline: "Transform Your Body With Expert Training",
  subHeadline: "Your ultimate destination for Strength Training, Weight Loss, and Personal Training. Start your fitness journey with our elite coaches in a motivating, state-of-the-art facility.",
  location: "Downtown Fitness Hub, Metro City", // Area / City

  // 2. Contact Information
  phone: "+1 234 567 8900", // Phone number shown on website
  whatsappNumber: "12345678900", // Numeric format without '+' or '00' for wa.me link
  email: "info@ironlegionfitness.com",
  instagramUsername: "ironlegion_fitness",
  instagramUrl: "https://instagram.com/ironlegion_fitness",
  
  // 3. Opening Hours
  openingHours: {
    weekdays: "Mon - Sat: 5:00 AM - 10:00 PM",
    sunday: "Sun: 7:00 AM - 2:00 PM",
    general: "Mon-Sat: 5 AM - 10 PM | Sun: 7 AM - 2 PM"
  },

  // 4. Detailed Address for Maps
  address: "123 Muscle & Fitness Boulevard, Sector 4, Downtown Area, Metro City - 110001",
  // Google Maps Iframe source link (Use an embeddable link, or standard map view placeholder)
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.404281729486!2d77.21855681508246!3d28.6026859824285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd3d4bbf9bb1%3A0xf63984d720c789cb!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1622960000000!5m2!1sen!2sin",

  // 5. Membership Pricing Tiers
  pricing: [
    {
      id: "monthly",
      name: "Monthly Plan",
      price: "$49",
      period: "month",
      popular: false,
      features: [
        "Access to Gym Floor",
        "Modern Equipment Access",
        "Locker Room & Shower Access",
        "Free Body Composition Analysis",
        "1 Free Trainer Consultation"
      ],
      enquiryText: "Hi, I am interested in booking the Monthly Plan at IRON LEGION FITNESS. Please send details."
    },
    {
      id: "quarterly",
      name: "Quarterly Plan",
      price: "$129",
      period: "3 months",
      popular: true, // Highlights this card on the UI
      features: [
        "All Monthly Plan Features",
        "Save 12% compared to monthly",
        "2 Free Guest Passes",
        "Access to Group Cardio Classes",
        "Customized Workout Starter Guide"
      ],
      enquiryText: "Hi, I am interested in booking the Quarterly Plan at IRON LEGION FITNESS. Please send details."
    },
    {
      id: "personal-training",
      name: "Personal Training",
      price: "$249",
      period: "month",
      popular: false,
      features: [
        "1-on-1 Dedicated Elite Coach",
        "Customized Daily Diet & Meal Plans",
        "Weekly Progress & Body Scan Reviews",
        "Flexible Training Sessions",
        "100% Results Oriented Tracking"
      ],
      enquiryText: "Hi, I am interested in booking the Personal Training Plan at IRON LEGION FITNESS. Please send details."
    }
  ],

  // 6. Premium Unsplash Image Placeholders
  images: {
    heroBg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop", // Dark dramatic gym look
    aboutBg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop", // Trainer and client
    
    // Services
    serviceWeightTraining: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop",
    servicePersonalTraining: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop",
    serviceFatLoss: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop",
    serviceStrengthTraining: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop",
    serviceCardio: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    serviceDiet: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=600&auto=format&fit=crop",

    // Gallery
    gallery1: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop", // Gym interior
    gallery2: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop", // Dumbbells rack
    gallery3: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=800&auto=format&fit=crop", // Squat rack
    gallery4: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop", // Cardio zone
    gallery5: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop", // Fitness group
    gallery6: "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800&auto=format&fit=crop", // Stretch yoga area

    // Transformations
    transform1Before: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop", // Generic styling placeholders
    transform1After: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=300&auto=format&fit=crop",
  }
};
