// UI copy and home-page content for each language.
// Project content lives in src/data/projects.js (中文) + src/data/projects.en.js (English).
//
// Paragraphs are arrays of lines: each line is rendered with a <br /> after it.
// English paragraphs are single lines so they wrap naturally.

export default {
  zh: {
    nav: {
      home: "Tracy 首頁",
      menu: "選單",
      experiencePager: "經歷卡片頁碼",
      about: "關於我",
      works: "作品集",
      resume: "履歷表",
      language: "語言",
      toDark: "切換為深色模式",
      toLight: "切換為淺色模式",
    },
    backToTop: "回到頂端",
    hero: {
      lead: [
        { num: "3", text: "年以上的前端開發經驗" },
        { num: "3", text: "年以上的 UI/UX 經驗" },
      ],
      and: "＆",
      cta: "下載履歷表",
    },
    about: {
      title: "About Me",
      // **…** 之間的文字以主色強調
      bio: [
        [
          "HI，我是董翠峰，Tracy。",
          "畢業於淡江大學資訊傳播學系，",
          "是一位想要創造出好看又好用產品的前端工程師，",
          "擁有 **3 年以上 UI/UX 設計與 3 年以上前端開發經驗**，",
          "曾規劃並設計 10 個以上的 B2C 網站。",
        ],
        [
          "在設計的過程中，我發現前端也很有趣，",
          "後來慢慢學習，成為前端工程師。",
        ],
      ],
      photoAlt: "Tracy 的照片",
      skills: [
        {
          subtitle: "前端工程",
          items: [
            "Angular、Vue",
            "TypeScript、JavaScript",
            "RESTful API",
            "Component Architecture",
            "Code Refactoring",
            "i18n、Dark Mode",
          ],
        },
        {
          subtitle: "介面與地圖應用",
          items: [
            "HTML5、CSS、SCSS",
            "SVG 動畫",
            "Bootstrap、Tailwind CSS",
            "OpenLayers、KW Map",
            "ECharts、Chart.js",
            "MapPlus（以 MapLibre 為基底開發的地圖）",
          ],
        },
        {
          subtitle: "工程套件與協作",
          items: [
            "PrimeNG、NgBootstrap、Vuetify",
            "Git、GitHub、GitLab",
            "GitHub Actions（CI/CD）、GitHub Pages",
            "Jasmine、Karma",
            "npm、Unit Testing",
          ],
        },
        {
          subtitle: "AI 與設計協作",
          items: [
            "GitHub Copilot",
            "Claude",
            "Figma、Sketch",
            "Figma MCP",
            "AI-Assisted Coding",
          ],
        },
      ],
      certifications: [
        {
          title: "Claude Code 101",
          issuer: "Anthropic · 課程完成認證",
          desc: "Claude Code 入門課程，建立 AI 輔助開發的基本觀念與操作流程。",
          tags: ["Claude Code", "AI 輔助開發", "2026.12"],
        },
        {
          title: "Claude Code in action",
          issuer: "Anthropic · 課程完成認證",
          desc: "Claude Code 實戰課程，將 AI 協作實際應用在日常開發流程中。",
          tags: ["Claude Code", "實務應用", "2026.12"],
        },
      ],
    },
    experience: [
      {
        title: "2023–2026 勤崴國際 網頁前端工程師",
        lines: [
          "擔任前端工程師，負責車隊管理平台的系統維護、功能開發及介面優化，",
          "並參與中興保全手機版車隊管理系統開發，涵蓋車輛即時監控、影像串接與報表呈現。",
          "主要負責既有平台的架構重整，將 Vue 2 逐步遷移至 Angular，並導入 KW Map，優化地圖功能、操作流程與使用者體驗，提升系統維護性。",
        ],
      },
      {
        title: "2020–2022 ECS 精英電腦 網頁前端設計師、UI 設計師",
        lines: [
          "主要負責智慧車載管理系統的前端開發，以 Vue.js 實作介面並串接 API。",
          "負責品牌官網的 UI 設計與前端開發，運用 SVG Animation 製作互動式網站。",
          "負責充電樁管理平台的介面設計，以 Figma 建立 Design Guideline 與 UI Design System。",
          "透過 Azure DevOps 進行版本控制與團隊協作。",
        ],
      },
      {
        title: "2017–2018 亞果元素 網頁前端設計",
        lines: [
          "負責品牌網站與活動頁前端切版，",
          "使用 HTML / CSS / JavaScript 製作 RWD 網頁。",
          "參與 App 製作，使用 Sketch、Zeplin 進行設計交付與溝通。",
        ],
      },
    ],
    // **…** 之間的文字以主色強調
    future: [
      [
        "面對 AI 技術快速發展的時代，我認為前端工程師的價值不僅在於撰寫程式碼，",
        "更在於**理解需求、有效溝通、分析問題，並提出合適的技術解決方案**。",
      ],
      [
        "未來期望持續精進前端開發技術與系統架構能力，培養跨部門協作與溝通能力，",
        "善用 AI 工具提升開發效率，同時兼顧程式碼品質、使用者體驗與系統效能，",
        "**成為能獨立解決問題持續為產品創造價值的前端工程師**。",
      ],
    ],
    works: {
      categoriesLabel: "作品分類",
      more: "瞭解更多",
    },
    project: {
      back: "返回 My Works",
      screenAlt: "畫面",
      threadsAlt: "Threads 原始貼文截圖",
      mockupNote: "*此為重新設計去識別化圖片，非實際產品畫面",
      promptTitle: "完整 Prompt",
      copy: "複製指令",
      copied: "已複製",
      close: "關閉",
      pager: "作品導覽",
      prev: "← 上一個作品",
      next: "下一個作品 →",
    },
  },

  en: {
    nav: {
      home: "Tracy — home",
      menu: "Menu",
      experiencePager: "Experience cards",
      about: "About",
      works: "Works",
      resume: "Resume",
      language: "Language",
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode",
    },
    backToTop: "Back to top",
    hero: {
      lead: [
        { num: "3+", text: " years of front-end development" },
        { num: "3+", text: " years of UI/UX design" },
      ],
      and: "&",
      cta: "Download Resume",
    },
    about: {
      title: "About Me",
      bio: [
        [
          "Hi, I'm Tracy — a graduate of the Department of Information and Communication at Tamkang University and a front-end engineer who loves building products that look good and work well. I have **3+ years of UI/UX design experience and 3+ years of front-end development**, and I've planned and designed more than 10 B2C websites.",
        ],
        [
          "While working as a designer, I found front-end development fascinating, so I kept learning and became a front-end engineer.",
        ],
      ],
      photoAlt: "Photo of Tracy",
      skills: [
        {
          subtitle: "Front-end engineering",
          items: [
            "Angular, Vue",
            "TypeScript, JavaScript",
            "RESTful API",
            "Component Architecture",
            "Code Refactoring",
            "i18n, Dark Mode",
          ],
        },
        {
          subtitle: "Interfaces & maps",
          items: [
            "HTML5, CSS, SCSS",
            "SVG Animation",
            "Bootstrap, Tailwind CSS",
            "OpenLayers, KW Map",
            "ECharts, Chart.js",
            "MapPlus (a map built on MapLibre)",
          ],
        },
        {
          subtitle: "Libraries & collaboration",
          items: [
            "PrimeNG, NgBootstrap, Vuetify",
            "Git, GitHub, GitLab",
            "GitHub Actions (CI/CD), GitHub Pages",
            "Jasmine, Karma",
            "npm, Unit Testing",
          ],
        },
        {
          subtitle: "AI & design collaboration",
          items: [
            "GitHub Copilot",
            "Claude",
            "Figma, Sketch",
            "Figma MCP",
            "AI-Assisted Coding",
          ],
        },
      ],
      certifications: [
        {
          title: "Claude Code 101",
          issuer: "Anthropic · Certificate of Completion",
          desc: "An introductory Claude Code course covering the core concepts and workflow of AI-assisted development.",
          tags: ["Claude Code", "AI-Assisted Development", "2026.12"],
        },
        {
          title: "Claude Code in action",
          issuer: "Anthropic · Certificate of Completion",
          desc: "A hands-on Claude Code course on applying AI collaboration to everyday development work.",
          tags: ["Claude Code", "Hands-on Practice", "2026.12"],
        },
      ],
    },
    experience: [
      {
        title: "2023 – 2026  Kingwaytek · Front-End Engineer",
        lines: [
          "Maintained, built features for and refined the UI of a fleet management platform.",
          "Worked on the mobile fleet management system for SECOM Taiwan, covering real-time vehicle monitoring, video streaming integration and reporting.",
          "Was responsible for restructuring the existing platform: gradually migrating it from Vue 2 to Angular and adopting KW Map to improve map features, workflows, user experience and maintainability.",
        ],
      },
      {
        title:
          "2020 – 2022  ECS (Elitegroup Computer Systems) · Web Front-End Designer & UI Designer",
        lines: [
          "Primarily responsible for front-end development of a smart in-vehicle management system, building the interface in Vue.js and integrating APIs.",
          "Responsible for UI design and front-end development of the brand website, using SVG animation to create an interactive experience.",
          "Responsible for the interface design of an EV charger management platform, creating its design guideline and UI design system in Figma.",
          "Used Azure DevOps for version control and team collaboration.",
        ],
      },
      {
        title: "2017 – 2018  Adam Elements · Web Front-End Designer",
        lines: [
          "Built the front end of brand websites and campaign pages,",
          "creating responsive pages with HTML / CSS / JavaScript.",
          "Contributed to app projects, using Sketch and Zeplin for design hand-off and communication.",
        ],
      },
    ],
    future: [
      [
        "As AI evolves rapidly, I believe a front-end engineer’s value goes beyond writing code — it lies in **understanding requirements, communicating clearly, analysing problems and proposing the right technical solutions**.",
      ],
      [
        "Going forward, I want to keep sharpening my front-end and system architecture skills, grow my cross-team collaboration and communication, and use AI tools to work faster while balancing code quality, user experience and performance — **becoming a front-end engineer who solves problems independently and keeps creating value for the product**.",
      ],
    ],
    works: {
      categoriesLabel: "Work categories",
      more: "Learn more",
    },
    project: {
      back: "Back to My Works",
      screenAlt: "screenshot",
      threadsAlt: "Screenshot of the original Threads post",
      mockupNote:
        "*Redesigned and de-identified image, not the actual product interface",
      promptTitle: "Full prompt",
      copy: "Copy prompt",
      copied: "Copied",
      close: "Close",
      pager: "More works",
      prev: "← Previous",
      next: "Next →",
    },
  },
};
