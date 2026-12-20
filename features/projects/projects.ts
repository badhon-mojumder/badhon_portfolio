export type Project = {
  name: string;
  slug: string;
  bn: string;
  description: string;
  tags: string[];
  screenshots: { src: string; alt: string }[];
  github: string;
  branch?: string;
};

export const projects: Project[] = [
  {
    name: "Task Manager App",
    slug: "task",
    bn: "টাস্ক তৈরি করুন এবং কোন কাজ নতুন, চলমান, সম্পন্ন বা বাতিল তা দেখুন।",
    description: "Create tasks and track their progress across new, in-progress, completed, and cancelled lists.",
    tags: ["Flutter", "REST API", "SharedPreferences"],
    github: "https://github.com/badhon-mojumder/Task-Manager",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/task-login.png", alt: "Task Manager login screen" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/task-list.png", alt: "Task Manager dashboard with four sample tasks and status counts" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/task-signup.png", alt: "Task Manager sign-up screen" },
    ],
  },
  {
    name: "Contact Management App",
    slug: "contact",
    bn: "SQLite-এ পরিচিতদের তথ্য রাখুন, নাম খুঁজুন ও পছন্দের তালিকা বানান।",
    description: "Save contacts locally in SQLite, search your address book, and mark frequently used contacts as favorites.",
    tags: ["Flutter", "Dart", "SQLite"],
    github: "https://github.com/badhon-mojumder/contact-management",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/contact-add.png", alt: "Add Contact form" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/contact-settings.png", alt: "Contact Management settings" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/contact-about.png", alt: "Contact Management app information" },
    ],
  },
  {
    name: "CraftyBay E-commerce App",
    slug: "crafty",
    bn: "বিভাগ বা ব্র্যান্ড ধরে পণ্য খুঁজুন, বিস্তারিত দেখুন ও পছন্দের পণ্য সংরক্ষণ করুন।",
    description: "Browse products by category or brand, view product details, and save items to a wishlist.",
    tags: ["Flutter", "Provider", "REST API", "SharedPreferences"],
    github: "https://github.com/badhon-mojumder/e-commerce_app_crafty_bay",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/crafty-signup.png", alt: "CraftyBay Create Account screen" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/crafty-product.png", alt: "CraftyBay product details with color and size options" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/crafty-wishlist.png", alt: "CraftyBay wishlist with a saved product" },
    ],
  },
  {
    name: "Google Maps Location Tracker",
    slug: "tracker",
    bn: "গুগল ম্যাপে বর্তমান অবস্থান ও যাত্রাপথ দেখুন।",
    description: "Track your current location on Google Maps and see the path you’ve traveled.",
    tags: ["Flutter", "Google Maps", "Geolocator"],
    github: "https://github.com/badhon-mojumder/google_maps_location_tracker",
    branch: "master",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/tracker-map.png", alt: "Google Maps Tracker showing a wider view of Khulna while locating the device" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/tracker-locating.png", alt: "Google Maps Tracker finding a location in Khulna" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/tracker-accuracy.png", alt: "Android location accuracy prompt over the Khulna map" },
    ],
  },
  {
    name: "Bike Care & Accessories App UI",
    slug: "bike",
    bn: "বাইকের যত্ন, সার্ভিস প্যাকেজ ও আনুষঙ্গিক পণ্য দেখার ফ্লাটার ইন্টারফেস।",
    description: "A Flutter interface for browsing bike care services, service packages, and accessories.",
    tags: ["Flutter", "Dart", "Google Fonts"],
    github: "https://github.com/badhon-mojumder/ride_share_ui",
    branch: "master",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/bike-home.png", alt: "Bike accessories, helmet deals, and upcoming events" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/bike-care.png", alt: "Bike care recommendations and service packages" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/bike-events.png", alt: "Bike Care home screen scrolled to more upcoming trips" },
    ],
  },
  {
    name: "Firebase Task Manager",
    slug: "firebase",
    bn: "গুগল দিয়ে সাইন ইন করে টাস্ক তৈরি, সম্পাদনা ও মুছুন। অগ্রাধিকার, সময়সীমা ও নোটিফিকেশন ঠিক করুন।",
    description: "Use Google Sign-In to create, view, edit, and delete tasks. Set priorities and due dates, and receive push notifications.",
    tags: ["Flutter", "Firebase Authentication", "Cloud Firestore", "Firebase Cloud Messaging"],
    github: "https://github.com/badhon-mojumder/firebase_todo_app",
    branch: "master",
    screenshots: [
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/firebase-login.png", alt: "Firebase Task Manager sign-in screen" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/firebase-tasks.png", alt: "Task dashboard with sample tasks and priority labels" },
      { src: (process.env.NEXT_PUBLIC_PAGES || "") + "/images/projects/firebase-new.png", alt: "New task form with priority and due date options" },
    ],
  },
];
