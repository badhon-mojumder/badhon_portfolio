export type Project = {
  name: string;
  description: string;
  tags: string[];
  screenshots: { src: string; alt: string }[];
  github: string;
  branch?: string;
  externalLink?: "repository" | `https://${string}`;
};

export const projects: Project[] = [
  {
    name: "Task Manager App",
    description: "Create tasks and track their progress across new, in-progress, completed, and cancelled lists.",
    tags: ["Flutter", "REST API", "SharedPreferences"],
    github: "https://github.com/badhon-mojumder/Task-Manager",
    externalLink: "repository",
    screenshots: [
      { src: "/images/projects/task-login.png", alt: "Task Manager login screen" },
      { src: "/images/projects/task-list.png", alt: "Task Manager dashboard with four sample tasks and status counts" },
      { src: "/images/projects/task-signup.png", alt: "Task Manager sign-up screen" },
    ],
  },
  {
    name: "Contact Management App",
    description: "Save contacts locally in SQLite, search your address book, and mark frequently used contacts as favorites.",
    tags: ["Flutter", "Dart", "SQLite"],
    github: "https://github.com/badhon-mojumder/contact-management",
    externalLink: "repository",
    screenshots: [
      { src: "/images/projects/contact-add.png", alt: "Add Contact form" },
      { src: "/images/projects/contact-settings.png", alt: "Contact Management settings" },
      { src: "/images/projects/contact-about.png", alt: "Contact Management app information" },
    ],
  },
  {
    name: "CraftyBay E-commerce App",
    description: "Browse products by category or brand, view product details, and save items to a wishlist.",
    tags: ["Flutter", "Provider", "REST API", "SharedPreferences"],
    github: "https://github.com/badhon-mojumder/e-commerce_app_crafty_bay",
    externalLink: "repository",
    screenshots: [
      { src: "/images/projects/crafty-signup.png", alt: "CraftyBay Create Account screen" },
      { src: "/images/projects/crafty-product.png", alt: "CraftyBay product details with color and size options" },
      { src: "/images/projects/crafty-wishlist.png", alt: "CraftyBay wishlist with a saved product" },
    ],
  },
  {
    name: "Google Maps Location Tracker",
    description: "Track your current location on Google Maps and see the path you’ve traveled.",
    tags: ["Flutter", "Google Maps", "Geolocator"],
    github: "https://github.com/badhon-mojumder/google_maps_location_tracker",
    externalLink: "repository",
    branch: "master",
    screenshots: [
      { src: "/images/projects/tracker-map.png", alt: "Google Maps Tracker showing a wider view of Khulna while locating the device" },
      { src: "/images/projects/tracker-locating.png", alt: "Google Maps Tracker finding a location in Khulna" },
      { src: "/images/projects/tracker-accuracy.png", alt: "Android location accuracy prompt over the Khulna map" },
    ],
  },
  {
    name: "Bike Care & Accessories App UI",
    description: "A Flutter interface for browsing bike care services, service packages, and accessories.",
    tags: ["Flutter", "Dart", "Google Fonts"],
    github: "https://github.com/badhon-mojumder/ride_share_ui",
    externalLink: "repository",
    branch: "master",
    screenshots: [
      { src: "/images/projects/bike-home.png", alt: "Bike accessories, helmet deals, and upcoming events" },
      { src: "/images/projects/bike-care.png", alt: "Bike care recommendations and service packages" },
      { src: "/images/projects/bike-events.png", alt: "Bike Care home screen scrolled to more upcoming trips" },
    ],
  },
  {
    name: "Firebase Task Manager",
    description: "Use Google Sign-In to create, view, edit, and delete tasks. Set priorities and due dates, and receive push notifications.",
    tags: ["Flutter", "Firebase Authentication", "Cloud Firestore", "Firebase Cloud Messaging"],
    github: "https://github.com/badhon-mojumder/firebase_todo_app",
    externalLink: "repository",
    branch: "master",
    screenshots: [
      { src: "/images/projects/firebase-login.png", alt: "Firebase Task Manager sign-in screen" },
      { src: "/images/projects/firebase-tasks.png", alt: "Task dashboard with sample tasks and priority labels" },
      { src: "/images/projects/firebase-new.png", alt: "New task form with priority and due date options" },
    ],
  },
];
