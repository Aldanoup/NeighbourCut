export const businessConfig = {
  name: "NeighbourCut",
  phone: {
    display: "416-555-0199",
    href: "tel:+14165550199",
    isPlaceholder: true
  },
  email: {
    publicContact: null,
    quoteNotificationEnvVar: "QUOTE_NOTIFICATION_EMAIL"
  },
  serviceFocus: {
    city: "Mississauga",
    region: "nearby GTA",
    summary: "Owner-operated lawn cutting for Mississauga homeowners and practical nearby routes."
  },
  serviceAreas: {
    actualServed: ["Mississauga"],
    priority: ["Meadowvale", "Streetsville", "Erin Mills", "Lisgar", "Central Mississauga"],
    nearbyConsidered: ["Brampton", "Etobicoke", "Oakville"],
    nearbyLabel: "Nearby GTA areas"
  },
  services: [
    {
      id: "mowing",
      title: "Lawn mowing",
      copy: "Consistent cuts that keep the lawn even, tidy, and presentable without overcomplicating the visit."
    },
    {
      id: "edging",
      title: "Edging",
      copy: "Clean edges along walkways, driveways, patios, and beds so the finished yard looks intentional."
    },
    {
      id: "blowing",
      title: "Blowing",
      copy: "Clippings are cleared from hard surfaces before the job is wrapped, leaving a neat finish behind."
    },
    {
      id: "bagging",
      title: "Bagging",
      copy: "Available when grass is heavy, clippings need removal, or the property needs a sharper reset."
    },
    {
      id: "cleanup",
      title: "Light cleanup",
      copy: "Small touch-ups when needed so the visit ends with a cleaner, more polished yard."
    }
  ],
  pricing: [
    {
      label: "Small lawns",
      price: "from $55",
      copy: "Compact front and back yards with straightforward access."
    },
    {
      label: "Medium lawns",
      price: "from $80",
      copy: "Typical suburban lots with more edging or cutting time."
    },
    {
      label: "Large / complex lawns",
      price: "from $110",
      copy: "Larger yards, slopes, longer routes, or added detail work."
    },
    {
      label: "Overgrown / reset cuts",
      price: "custom quote",
      copy: "Reviewed based on length, density, disposal, and cleanup."
    }
  ],
  ctas: {
    quote: "Get a Quote",
    callText: "Call / Text",
    work: "See Our Work",
    quoteFormSubmit: "Send quote request",
    quoteFormSubmitting: "Sending request"
  },
  hero: {
    eyebrow: "Owner-operated lawn cutting in Mississauga",
    title: "Premium lawn cutting in Mississauga",
    summary:
      "Clean cut. Sharp edges. Tidy finish. Mowing, edging, blowing, and bagging when needed.",
    facts: [
      {
        value: "Owner-operated",
        label: "Direct, personal service"
      },
      {
        value: "from $55",
        label: "Starting lawn cuts"
      },
      {
        value: "5 priority areas",
        label: "Mississauga routes"
      }
    ]
  },
  about: {
    eyebrow: "About the operator",
    title: "Owner-operated lawn care, handled with care.",
    story:
      "NeighbourCut is a Mississauga-focused lawn cutting service built around one simple standard: clean cuts, sharp edges, a tidy finish, and respectful communication before and after the visit.",
    imageAlt: "NeighbourCut operator and lawn care equipment",
    imageFallbackTitle: "Operator photo coming soon",
    imageFallbackCopy:
      "Add a real operator or equipment photo to the NeighbourCut asset folder when one is ready.",
    equipmentNote: "Battery-powered equipment is used when it fits the property and route.",
    values: [
      {
        title: "Careful Work",
        copy: "Gates, edges, slopes, beds, and access points are treated with attention."
      },
      {
        title: "Clean Finish",
        copy: "Mowing, edging, blowing, and bagging when needed for a yard that looks complete."
      },
      {
        title: "Local Route Focus",
        copy: "Mississauga routes are prioritized so communication and scheduling stay practical."
      }
    ]
  },
  serviceArea: {
    eyebrow: "Mississauga-first lawn care",
    title: "Priority routes built around nearby lawns.",
    summary:
      "NeighbourCut is building efficient local routes and prioritizing Mississauga lawns close enough to service carefully and communicate clearly.",
    focusLabel: "Main service focus",
    actualServedLabel: "Actual served area",
    priorityLabel: "Priority route areas",
    nearbyLabel: "Nearby considered",
    privacyNote: "Actual served areas are kept general for customer privacy.",
    nearbyNote: "Nearby GTA requests are considered based on route fit.",
    visualLabel: "Illustrated route-area card, not an exact map"
  },
  seoKeywords: [
    "lawn cutting Mississauga",
    "lawn mowing Mississauga",
    "Meadowvale lawn cutting",
    "Streetsville lawn mowing",
    "Erin Mills lawn care",
    "Lisgar lawn cutting"
  ],
  assets: {
    basePath: "/assets/neighbourcut",
    hero: "/assets/neighbourcut/work/hero-front-yard-after.webp",
    work: [
      "/assets/neighbourcut/work/front-yard-after.webp",
      "/assets/neighbourcut/work/edge-detail-driveway.webp",
      "/assets/neighbourcut/work/back-yard-after.webp"
    ],
    workPreview: [
      {
        src: "/assets/neighbourcut/work/front-yard-after.webp",
        alt: "Finished front lawn after lawn cutting",
        label: "Clean cut"
      },
      {
        src: "/assets/neighbourcut/work/edge-detail-driveway.webp",
        alt: "Clean lawn edge along a driveway",
        label: "Sharp edges"
      },
      {
        src: "/assets/neighbourcut/work/back-yard-after.webp",
        alt: "Tidy backyard lawn after mowing and blowing",
        label: "Tidy finish"
      }
    ],
    operator: "/assets/neighbourcut/operator/operator-with-equipment.webp",
    equipment: [
      "/assets/neighbourcut/equipment/battery-mower-setup.webp",
      "/assets/neighbourcut/equipment/trimmer-blower-setup.webp"
    ],
    area: "/assets/neighbourcut/area/mississauga-priority-area-card.webp"
  }
} as const;

export type BusinessServiceId = (typeof businessConfig.services)[number]["id"];
