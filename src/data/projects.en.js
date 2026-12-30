// English text for each project, keyed by slug.
// Only text lives here — layout / device / image settings come from projects.js.
// Arrays of objects (e.g. solution.steps) are merged item by item; other arrays replace.

export const categoryLabels = {
  frontend: "Front-End",
  uiux: "UI/UX Design",
  ai: "AI Experiments",
};

export default {
  "fleet-app": {
    navTitle: "Fleet Management System (Web App)",
    card: {
      title: "Fleet Management System (Web App)",
      desc: [
        "The mobile version of an internal, real-time fleet monitoring platform.",
        "It offers vehicle tracking, status monitoring and visual behaviour analytics,",
        "helping managers stay on top of fleet operations in real time.",
      ],
    },
    page: {
      title: ["Fleet Management System (Web App)"],
      subtitle: "(System development)",
      tech: [
        ["Framework", "Angular 20, TypeScript"],
        ["Charts", "ECharts"],
        ["Maps", "OpenLayers"],
        ["UI design", "Figma"],
      ],
      overview: [
        "An internal, live fleet monitoring platform that provides vehicle location tracking, status monitoring and visual behaviour analytics,",
        "helping managers keep track of fleet operations in real time.",
        "I owned the whole process, from UI design to front-end development.",
      ],
      solution: {
        heading: "From design to development",
        steps: [
          {
            title: ["Mobile first — view and act on the go"],
            body: "For on-the-go use, I first designed the mobile interface in Figma and then built it with Angular 20, so managers can check and manage their fleet smoothly from a phone.",
          },
          {
            title: ["Live video — quad view and channel switching"],
            body: "A four-way split screen shows several camera feeds at once, and users can switch between channels (CH) to quickly check what is happening with a vehicle.",
          },
          {
            title: ["Charts & reports — vehicle data at a glance"],
            body: "Using ECharts, vehicle status and behaviour data are turned into charts and reports so managers can quickly understand how the fleet is running.",
          },
        ],
      },
    },
  },

  "fleet-maintenance": {
    navTitle: "Fleet Management System | Maintenance & Optimization",
    card: {
      title: "Fleet Management System (Maintenance & Optimization)",
      desc: [
        "A commercial fleet platform already in production.",
        "My work focused on maintaining the system and optimizing vehicle track queries.",
      ],
    },
    page: {
      title: ["Fleet Management System"],
      subtitle: "(Maintenance & optimization)",
      tech: [
        ["Framework", "Vue 2"],
        ["Maps & charts", "OpenLayers / ECharts"],
        ["Site type", "B2B platform"],
      ],
      overview: [
        "A B2B commercial fleet management platform already in production.",
        "Working within the existing architecture and use cases, I maintained the system and optimized vehicle track queries.",
      ],
      solution: {
        heading: "Finding the pain point, fixing the problem",
        steps: [
          {
            title: ["Large track datasets", "made the map sluggish"],
            body: [
              "A single vehicle could produce more than 3,000 track points in a day,",
              "making both data loading and map interaction lag.",
            ],
          },
          {
            title: [
              "A two-step fix:",
              "virtualized list + segmented track rendering",
            ],
            body: "The list now uses virtual scrolling and only renders rows in view. Tracks are loaded in segments by zoom level, so panning and zooming the map stays smooth.",
          },
          {
            title: ["Faster loading"],
            body: [
              "Loading went from more than 10 seconds to about 5 seconds,",
              "and interacting with track points is much smoother.",
            ],
          },
        ],
      },
    },
  },

  "fleet-2": {
    navTitle: "Fleet Management System 2.0",
    card: {
      title: "Fleet Management System 2.0",
      desc: [
        "A commercial fleet platform rebuilt from the UI/UX up; I was responsible for front-end development and UI/UX design.",
        "It offers vehicle tracking, status monitoring and visual behaviour analytics,",
        "helping managers stay on top of fleet operations in real time.",
      ],
    },
    page: {
      title: ["Fleet Management System 2.0"],
      subtitle: "(System development)",
      tech: [
        ["Framework", "Angular 20, TypeScript"],
        ["Maps & charts", "MapPlus, ECharts"],
        ["UI & design", "Tailwind CSS, PrimeNG, Figma"],
        ["Testing", "Playwright (E2E), Karma + Jasmine (unit tests)"],
      ],
      overview: [
        "Version 2.0 of the fleet management system, built on MapPlus (a map built on MapLibre).",
        "Designed for desktop, it gives administrators richer map monitoring and data analysis to manage their fleets efficiently.",
        "I was responsible for front-end development, module architecture and the UI/UX redesign.",
      ],
      solution: {
        heading: "Building a stable, maintainable large-scale system",
        steps: [
          {
            title: [
              "Modular architecture",
              "— split into maintainable modules",
            ],
            body: "I led front-end development and module breakdown, building the core features with Angular 20 + TypeScript to keep a large system stable and extensible.",
          },
          {
            title: ["Map monitoring", "— full monitoring on MapPlus"],
            body: "Built map monitoring on top of MapPlus, paired with ECharts for data analysis, so administrators can quickly see the state of their fleet on desktop.",
          },
          {
            title: [
              "Interface & UX",
              "— tech visuals, dark mode, multilingual",
            ],
            body: "Refined the overall interface with isometric, tech-style illustrations and implemented dark mode. I also set up an i18n architecture with JSON-managed translations to make the system ready for international use.",
          },
          {
            title: ["Quality assurance", "— E2E and unit tests"],
            body: "Used Playwright for end-to-end tests to keep core flows stable, and wrote unit tests with Angular’s default setup (Karma + Jasmine) to improve maintainability.",
          },
        ],
      },
    },
  },

  pretso: {
    navTitle: "Pretso Corporate Website",
    card: {
      title: "Pretso Brand Website",
      desc: [
        "A corporate website that helps the brand build a clear, professional and tech-forward online presence. A clean visual style presents the company’s services, while SVG animation and interactions make browsing more engaging and memorable.",
      ],
    },
    page: {
      title: ["ECS Corporate Website (Pretso)"],
      subtitle: "(UI design & front-end development)",
      tech: [
        ["Front end", "HTML, CSS, JavaScript"],
        ["Framework", "Bootstrap 4"],
        ["Motion", "SVG animation & interactions"],
        ["UI design", "Figma"],
        ["Responsive", "RWD (desktop & mobile)"],
        ["Languages", "Chinese & English (separate pages)"],
        ["Site type", "Corporate website (B2B)"],
      ],
      overview: [
        "This is ECS’s corporate website, introducing the company’s solutions in the energy and in-vehicle fields and guiding visitors to explore its energy solutions or contact the sales team. Built around a clean, illustrated style, the site creates a corporate image that is clear and professional, yet warm.",
        "I was responsible for the site’s UI design and front-end development — from layout planning and visual design to building the pages and implementing the interactions.",
      ],
      solution: {
        heading: "Communicating value through clear structure and tech visuals",
        steps: [
          {
            title: ["A clear structure that conveys positioning"],
            body: "The hero leads with the tagline and primary call to action for “energy and in-vehicle solutions”, followed by the vision, a five-step process, results, global partners and events — guiding visitors from overview to detail.",
          },
          {
            title: ["Visuals that make abstract services easy to grasp"],
            body: "“How It Works” is broken into five illustrated steps, and the partners section uses a world map with partner logos to show the scale of international collaboration. SVG animation and interactions make the experience more memorable.",
          },
          {
            title: ["Chinese & English versions"],
            body: "The site is available in Chinese and English, with a language switch in the navigation for international clients and partners.",
          },
          {
            title: ["Responsive layout and a clear path to contact"],
            body: "Layouts are tuned for desktop and mobile, and a “Contact us” button and email address in the navigation and footer shorten the path from visitor to sales enquiry.",
          },
        ],
      },
    },
  },

  "omnia-q1": {
    navTitle: "OMNIA Q1 Pre-order Page",
    card: {
      title: "OMNIA Q1 Pre-order Page",
      desc: [
        "An early-bird pre-order page Adam Elements launched for the OMNIA Q1 round wireless charger, designed to communicate the product’s features clearly during the campaign and drive visitors to the purchase page.",
      ],
    },
    page: {
      title: ["OMNIA Q1 Pre-order Page"],
      subtitle: "(Campaign page development)",
      tech: [
        ["Front end", "HTML, CSS, JavaScript"],
        ["Responsive", "RWD (desktop & mobile)"],
        ["Interactions", "Countdown, anchor navigation, video playback"],
        ["Site type", "B2C campaign page"],
      ],
      overview: [
        "An early-bird pre-order page Adam Elements launched for the OMNIA Q1 round wireless charger, designed to communicate the product’s features clearly during the campaign and drive visitors to the purchase page.",
        "I built the entire page front end — layout, interactions and implementation — taking it from design file to launch.",
      ],
      solution: {
        heading: "End-to-end front-end build, from design to launch",
        steps: [
          {
            title: ["Layout: faithful to the design on every screen"],
            body: "Built the full page from the design, with separate images and layouts for desktop and mobile so product shots and copy stay clear at every screen size.",
          },
          {
            title: ["Interaction: motion and video set the mood"],
            body: "The hero plays a looping background video alongside a campaign countdown and pre-order count, so visitors see the key details right away. Anchor navigation (Design, Specs, Buy now) jumps straight to each section, and product sections embed videos and LED mode demos.",
          },
          {
            title: [
              "Full page: turning lots of product info into an easy read",
            ],
            body: "Wireless charging, Qi compatibility, LED modes, safety protection, design details and specs are organized into sections with images, GIFs and video. Purchase links in the hero, feature sections and recommended accessories shorten the path to checkout.",
          },
        ],
      },
    },
  },

  "claude-notion": {
    navTitle: "Claude × Notion Travel Site",
    card: {
      title:
        "Playing with Claude: Turning a Notion Itinerary into a Cute Website",
      desc: [
        "I used Claude to turn my Notion travel notes into a Japanese picture-book-style itinerary site.",
        "I wrote the prompt as a design spec and shared it on Threads,",
        "where it reached 840K+ views, ~560K viewers and 1,900+ reposts.",
      ],
    },
    page: {
      title: [
        "Playing with Claude:",
        "Turning a Notion Itinerary into a Cute Website",
      ],
      tech: [
        ["AI tool", "Claude Opus 5"],
        ["Source", "Notion itinerary notes"],
        ["Output", "A single HTML file, mobile first"],
        ["Design focus", "SVG illustrations, Google Fonts (Huninn)"],
      ],
      overview: [
        "I had a 5-day, 4-night Busan itinerary in Notion and wanted to turn it into a web page that is easy to read, easy to share and full of personality. I shared the Notion link with Claude and, with a single prompt written like a design spec, had it generate the complete itinerary site in one go. When I shared it on Threads, it unexpectedly drew a lot of attention and discussion.",
      ],
      solution: {
        heading: "Writing design thinking into a prompt",
        threads: {
          promptLabel: "Full prompt >",
          prompt: {
            intro: [
              "First, share the Notion link with the AI.",
              "I used Claude (paid plan), then entered the prompt below (translated from the original Traditional Chinese).",
            ],
            body: `Using the itinerary data below, build a travel itinerary website (a single HTML file).

Style:
- Japanese picture-book style, cute and minimal, light backgrounds only
- Washi-paper white background #FFFCF6, 3px thick ink-grey borders #3E3A39, large rounded corners, flat colours with no gradients
- Palette: coral pink #F2A497, yamabuki yellow #F6D27A, water blue #A8D3E6, young-bamboo green #B9DAA5
- Font: Google Fonts "Huninn"
- Draw the illustrations yourself in SVG, themed on the destination (landmarks, transport, scenery)

Content:
- Fixed top menu
- Home illustration + title + departure countdown
- Flight cards
- Daily itinerary: date switcher on top, timeline below, colourful small tags for transport, key stops marked "Must-go"
- A checkable to-do list and accommodation info

Animation: illustrations move gently, a bounce effect when switching dates; respect the "reduce motion" setting.
Mobile first, Traditional Chinese.`,
          },
        },
        steps: [
          {
            title: ["Define the visual style precisely"],
            body: "I specified a Japanese picture-book style: washi-white background #FFFCF6, 3px ink-grey outlines and large rounded corners, a palette limited to coral pink, yamabuki yellow, aqua and young-bamboo green, and the Huninn typeface. Turning “cute” into concrete colour codes and rules kept the result consistent.",
          },
          {
            title: ["Plan the information architecture"],
            body: "I asked for a fixed top menu, a hero illustration with a departure countdown, flight cards, a daily timeline switchable by date, colour-coded transport tags, “must-go” markers, a checkable to-do list and accommodation details — so travellers can find what they need fast on a phone.",
          },
          {
            title: ["Add motion, with accessibility in mind"],
            body: "Illustrations gently animate and switching days has a bouncy transition, while “reduce motion” settings are respected so motion-sensitive users stay comfortable.",
          },
          {
            title: ["Mobile first, Traditional Chinese"],
            body: "I explicitly asked for a mobile-first layout in Traditional Chinese to match how it would be used on the trip — making the itinerary not just tidy notes, but a tool to use anytime on the road.",
          },
        ],
      },
      results: {
        heading: "After sharing on Threads",
        note: "As of 2026/11/18 · Source: Threads Insights",
        stats: [
          ["843,533", "Views"],
          ["566,471", "Viewers"],
          ["1,900+", "Reposts"],
          ["15,147", "Profile visits"],
          ["373", "New followers"],
        ],
      },
      learnings: [
        "The key to getting AI to produce what you imagine is breaking vague feelings into concrete specs —",
        "colour codes, line weights, typefaces and layout.",
        "My background in design and front-end lets me write the visual rules, interactions and accessibility requirements all at once.",
      ],
    },
  },
};
