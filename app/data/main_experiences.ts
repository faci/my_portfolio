import { Workflow, Smartphone, Layers } from "lucide-react";
import { MainExperience } from "../types/experience";

export const mainExperiences: MainExperience[] = [
  {
    id: 1,
    title: 'Microservice Communication',
    subtitle: 'Extracted a critical communication domain from a monolith into a scalable event-driven service with safe progressive rollout.',
    cover: Workflow,
    skills: ['Vue.js', 'TypeScript', 'AWS', 'PostgreSQL'],

    challenge:
      'A critical communication system was deeply embedded in a monolithic architecture, making deployments risky and slowing down feature delivery. The goal was to extract it into an independent service without disrupting production.',

    role:
      'Designed and implemented a dedicated communication service with event-driven processing and feature-flag based rollout strategy.',

    roles: [
      'Progressive rollout with feature flags',
      'Event-driven architecture using SQS',
      'Decoupled 40+ communication workflows',
      'Improved deployment safety and reliability'
    ],
    impacts: [
      { value: '40+', label: 'Workflows migrated' },
      { value: '0', label: 'Downtime during migration' },
      { value: 'High', label: 'Reduction in monolith complexity' },
      { value: 'Significant', label: 'Improved deployment safety' }
    ]
  },
  {
    id: 2,
    title: 'Design System at Scale',
    subtitle: 'Built a scalable design system adopted across engineering teams to improve UI consistency and development efficiency.',
    cover: Layers,
    skills: ['Vue.js', 'TypeScript', 'Storybook'],

    challenge:
      'Multiple teams were independently building UI components, leading to inconsistencies and duplicated work across products.',

    role:
      'Led the creation of a shared design system in close collaboration with designers and engineers to standardize UI patterns and improve development efficiency.',

    roles: [
      'Built reusable component library with Storybook',
      'Defined design tokens and UI guidelines',
      'Aligned design and engineering teams',
      'Reduced UI duplication across products'
    ],

    impacts: [
      { value: '30+', label: 'Developers adopted system' },
      { value: 'High', label: 'UI consistency improvement' },
      { value: 'Reduced', label: 'Redundant UI components' },
      { value: 'Faster', label: 'Feature delivery cycles' }
    ]
  },
  {
    id: 3,
    title: 'Geo-Based Music Discovery App',
    subtitle: 'Built a mobile-first experience for discovering emerging artists based on location and real-world context.',
    cover: Smartphone,
    skills: ['Flutter', 'Firebase', 'TypeScript', 'PostgreSQL', 'S3'],

    challenge:
      'Music discovery platforms were disconnected from real-world context, making it difficult for emerging artists to gain local visibility and for users to discover new music organically.',

    role:
      'Designed and built a mobile-first application connecting music discovery to geolocation and real-world places.',

    roles: [
      'Location-based discovery engine',
      'Swipe-based like/dislike music exploration',
      'Real-time music preview streaming',
      'Media upload and delivery pipeline',
      'Mobile-first UX optimized for exploration'
    ],

    impacts: [
      { value: 'Mobile-first', label: 'Optimized user experience' },
      { value: 'Geo-based', label: 'New discovery model introduced' },
      { value: 'Fast', label: 'Media streaming performance' },
      { value: 'Scalable', label: 'Backend architecture designed for growth' }
    ]
  },
];
