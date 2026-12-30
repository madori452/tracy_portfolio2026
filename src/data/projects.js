// All portfolio content lives here so pages stay presentational.
// Text below is 中文; English text lives in projects.en.js and is merged in by localize().
//
// Device screen configs are percentages of the device box (from the Figma frames).
// `front: true` draws the screenshot over the device frame instead of behind it.

import en, { categoryLabels } from "./projects.en.js";

export const screens = {
  fleetApp: {
    src: "assets/works/fleet-app-screen.png",
    video: "assets/works/fleet-app-screen-video.mp4",
    img: { width: "100%", height: "112.9%", top: "-5.26%", left: "0" },
  },
  // 錄影（1924×1072，與螢幕框比例相同，直接填滿）
  fleetMap: {
    video: "assets/works/fleet-map-screen-video.mp4",
    box: { left: "6.35%", top: "9.76%", width: "87.29%", height: "56.2%" },
    front: true,
  },
  fleet2: {
    src: "assets/works/fleet2-screen.png", // 影片載入前的封面
    video: "assets/works/fleet02-map-screen-video.mp4", // 1924×1072，與螢幕框比例接近

    box: { left: "5.62%", top: "9.22%", width: "89.31%", height: "58.14%" },
    img: { width: "100%", height: "100.11%", top: "-0.06%", left: "0" },
    radius: "8px",
  },
  // 錄影 1438×674（約 2.13:1）比螢幕框（約 1.6:1）寬很多，用 contain 上下留白，不裁切左右
  pretso: {
    src: "assets/works/eservice-portal-poster.jpg", // 影片第一格，當載入前的封面
    video: "assets/works/eservice_protal.mp4",
    fit: "contain",
    position: "50% 0", // 貼齊螢幕上緣，留白集中在下方（導覽列緊貼螢幕頂端）
    box: { left: "3.6%", top: "4.12%", width: "92.71%", height: "71.29%" },
    img: { width: "104.1%", height: "83.76%", top: "7.99%", left: "-2.03%" },
    background: "#fff",
  },
  omnia: {
    src: "assets/projects/omnia-screen.png", // 影片載入前的封面
    video: "assets/works/omnia-screen-video.mp4", // 2462×1340，比例比螢幕框略寬，左右會被裁掉約 1.4%
    box: { left: "0", top: "4.08%", width: "100.07%", height: "69.02%" },
    img: { width: "106.61%", height: "100%", top: "0", left: "-3.3%" },
  },
};

// `imac: 'framed'` = iMac drawn inside its box with the Figma insets (fleet projects)
// `imac: 'cover'`  = iMac image fills the box (Pretso / OMNIA)
export const projects = [
  {
    slug: "fleet-app",
    category: "frontend",
    navTitle: "車隊管理系統（Web App）",
    card: {
      title: "車隊管理系統（Web App）",
      tags: ["Angular", "Figma", "B2B"],
      desc: [
        "此系統為企業內部使用之車隊即時監控平台手機版本。",
        "提供車輛位置追蹤、狀態監控與行為視覺化分析，",
        "協助管理人員即時掌握車隊運行狀況。",
      ],
      panel: {
        bg: "var(--c-periwinkle-light)",
        device: "phone",
        screen: "fleetApp",
      },
    },
    page: {
      title: ["車隊管理系統（Web App）"],
      subtitle: "（系統開發）",
      cover: "fleet",
      tech: [
        ["前端框架", "Angular 20、TypeScript"],
        ["圖表", "ECharts"],
        ["地圖", "OpenLayers"],
        ["UI 設計", "Figma"],
      ],
      overview: [
        "這是企業內部使用、已上線的車隊即時監控平台，提供車輛位置追蹤、狀態監控",
        "與行為視覺化分析，協助管理人員即時掌握車隊運行狀況。",
        "我全程負責從 UI 設計到前端開發的完整流程。",
      ],
      solution: {
        heading: "專案設計到開發",
        layout: "device-side",
        device: { kind: "phone", screen: "fleetApp" },
        steps: [
          {
            title: ["手機操作 - 行動版介面，隨時查看與操作"],
            body: "針對手機操作情境，我先在 Figma 設計行動版介面，再以 Angular 20 開發，讓管理人員用手機也能順暢查看與操作車隊資訊。",
          },
          {
            title: ["即時影像 - 四分割畫面與通道切換，掌握車輛現況"],
            body: "提供四分割畫面，可同時查看多個影像，並能切換不同頻道（CH），讓管理人員快速確認車輛當下的狀況。",
          },
          {
            title: ["視覺化圖表與報表 - 把車輛資料轉成一看就懂的圖表"],
            body: "使用 ECharts 將車輛狀態與行為資料轉為圖表與報表，協助管理人員快速理解車隊運行情形。",
          },
        ],
      },
    },
  },
  {
    slug: "fleet-maintenance",
    category: "frontend",
    navTitle: "車隊管理系統｜維護與優化",
    card: {
      title: "車隊管理系統（系統維護 & 優化）",
      tags: ["Vue 2", "OpenLayers", "B2B"],
      desc: [
        "現有的商業車隊平台，已上線產品。",
        "主要進行現有系統的維護以及車隊軌跡查詢優化。",
      ],
      panel: {
        bg: "var(--c-periwinkle)",
        device: "imac",
        imac: "framed",
        screen: "fleetMap",
      },
    },
    page: {
      title: ["車隊管理系統"],
      subtitle: "（系統維護 & 優化）",
      cover: "fleet",
      tech: [
        ["前端框架", "Vue 2"],
        ["地圖與圖表", "OpenLayers / ECharts"],
        ["網站類型", "B2B 網站"],
      ],
      overview: [
        "這是一個已上線營運的 B2B 商用車隊管理平台。",
        "我的工作是在既有架構與使用情境下，負責系統維護，並針對車輛軌跡查詢進行優化。",
      ],
      solution: {
        heading: "發現痛點解決問題",
        layout: "columns",
        device: {
          kind: "imac",
          imac: "framed",
          screen: "fleetMap",
          width: 936,
        },
        steps: [
          {
            title: ["大量軌跡資料", "導致地圖操作卡頓"],
            body: [
              "單一車輛單日最多超過 3,000 筆軌跡資料，",
              "導致資料載入以及地圖操作的時候都會造成卡頓。",
            ],
            small: true,
          },
          {
            title: ["分兩個階段處理", "「列表虛擬載入」跟「軌跡分段渲染」"],
            body: "將列表的資料變成虛擬載入，只顯示目前可視範圍的資料。軌跡方面用不同 zoomLevel 分段式載入，讓軌跡觀看在地圖上操作時不卡頓。",
          },
          {
            title: ["改善載入效率"],
            body: [
              "優化前資料載入需 10 秒以上，優化後約 5 秒，",
              "軌跡點位顯示操作也更加順暢。",
            ],
            small: true,
          },
        ],
      },
    },
  },
  {
    slug: "fleet-2",
    category: "frontend",
    navTitle: "車隊 2.0 管理系統",
    card: {
      title: "車隊 2.0 管理系統",
      tags: ["Angular", "Figma", "B2B"],
      desc: [
        "從 UI/UX 開始重新打造的商業車隊平台，我負責前端開發與 UI/UX 設計。",
        "提供車輛位置追蹤、狀態監控與行為視覺化分析，",
        "協助管理人員即時掌握車隊運行狀況。",
      ],
      panel: {
        bg: "var(--c-periwinkle-deep)",
        device: "imac",
        imac: "framed",
        screen: "fleet2",
      },
    },
    page: {
      title: ["車隊 2.0 管理系統"],
      subtitle: "（系統開發）",
      cover: "fleet",
      tech: [
        ["前端框架", "Angular 20、TypeScript"],
        ["地圖與圖表", "MapPlus、ECharts"],
        ["UI 與設計", "Tailwind CSS、PrimeNG、Figma"],
        ["測試", "Playwright（E2E）、Karma + Jasmine（單元測試）"],
      ],
      overview: [
        "這是以 MapPlus（以 MapLibre 為基底開發的地圖）作為底圖平台的車隊管理系統 2.0，",
        "專為電腦環境設計，提供管理端更完整的地圖監控與資料分析，協助使用者高效率地管理車隊。",
        "我負責前端整體開發、模組拆分與 UI/UX 重新設計。",
      ],
      solution: {
        heading: "打造穩定、好維護的大型管理系統",
        layout: "columns",
        gap: 34,
        device: { kind: "imac", imac: "framed", screen: "fleet2", width: 936 },
        steps: [
          {
            title: ["模組化架構", "- 拆分模組，打造可維護的系統"],
            body: "負責前端整體開發與模組拆分，使用 Angular 20 + TypeScript 開發主要功能，確保大型系統的穩定性與可擴充性。",
          },
          {
            title: ["地圖監控", "- 整合 MapPlus，建構完整的地圖監控"],
            body: "以 MapPlus 為基礎，建構地圖監控功能，搭配 ECharts 圖表進行資料分析，讓管理人員在電腦環境下快速掌握車隊狀況。",
          },
          {
            title: ["介面與使用體驗", "- 科技感視覺、Dark Mode 與多語系"],
            body: "優化整體介面設計，導入 Isometric 風格的科技感插畫，並實作 Dark Mode 提升使用體驗。同時建立多語系（i18n）架構，以 JSON 管理語系內容，提升系統的國際化能力。",
          },
          {
            title: ["品質保證", "- E2E 與單元測試，確保穩定性"],
            body: "使用 Playwright 進行端到端（E2E）測試，確保核心流程與功能穩定；並透過 Angular 預設測試架構（Karma + Jasmine）撰寫單元測試，提升程式的可維護性。",
          },
        ],
      },
    },
  },
  {
    slug: "pretso",
    category: "uiux",
    navTitle: "Pretso 企業形象網站",
    card: {
      title: "Pretso 品牌展示網站",
      tags: ["B2B", "RWD"],
      desc: [
        "此專案為企業形象網站設計規劃，主要協助品牌建立清楚、專業且具科技感的線上形象。網站以簡潔的視覺風格呈現企業服務內容，並透過 SVG 動畫與互動效果，提升使用者瀏覽體驗與品牌記憶點。",
      ],
      panel: { bg: "#1dafb7", device: "imac", imac: "cover", screen: "pretso" },
    },
    page: {
      title: ["ECS 企業形象網站（Pretso）"],
      subtitle: "（UI 設計與前端開發）",
      cover: "omnia",
      tech: [
        ["前端技術", "HTML、CSS、JavaScript"],
        ["前端框架", "Bootstrap 4"],
        ["動態效果", "SVG 動畫與互動效果"],
        ["UI 設計", "Figma"],
        ["響應式設計", "RWD（桌機與手機）"],
        ["多語系", "中文、英文版（獨立頁面）"],
        ["網站類型", "企業形象網站（B2B）"],
      ],
      overview: [
        "這是 ECS 的企業形象網站，用於介紹公司在能源與車載領域的解決方案，並引導訪客查看能源方案或聯繫業務團隊。網站以簡潔插畫風格為主，建立清楚、專業不失溫度的企業形象。",
        "我負責網站的 UI 設計與前端開發，從版面規劃、視覺設計到實際切版與互動實作。",
      ],
      solution: {
        heading: "以清楚架構與科技視覺，傳達企業價值",
        layout: "grid",
        device: { kind: "imac", imac: "cover", screen: "pretso", width: 760 },
        steps: [
          {
            title: ["用清楚的架構傳達企業定位"],
            body: "主視覺區以主標語與主要行動按鈕直接帶出「能源與車載解決方案」，後續依序安排願景、五步驟運作流程、成果數據、全球合作夥伴與參展活動，讓訪客由淺入深認識公司。",
          },
          {
            title: ["視覺化呈現，讓抽象的服務好理解"],
            body: "將「How It Works」拆成五個步驟，以插圖與說明圖呈現流程；合作夥伴區以世界地圖與夥伴標誌，呈現國際合作的規模，搭配 SVG 動畫與互動效果，提升瀏覽體驗與品牌記憶點。",
          },
          {
            title: ["中英文雙語版本"],
            body: "提供中文與英文版本，並在導覽列提供語言切換，方便國際客戶與合作夥伴閱讀。",
          },
          {
            title: ["響應式版面與明確的聯繫路徑"],
            body: "針對桌機與手機調整版面，並在導覽列與頁尾放置「立即諮詢」與聯絡信箱，縮短訪客到業務聯繫的路徑。",
          },
        ],
      },
    },
  },
  {
    slug: "omnia-q1",
    category: "uiux",
    navTitle: "OMNIA Q1 預購活動頁",
    card: {
      title: "OMNIA Q1 預購活動頁",
      tags: ["BS4", "B2C"],
      desc: [
        "這是亞果元素為 OMNIA Q1 圓形無線充電座推出的早鳥預購活動頁，目標是在活動期間清楚傳達產品特色，並引導使用者前往購買頁面。",
      ],
      panel: { bg: "#1c1c1c", device: "imac", imac: "cover", screen: "omnia" },
    },
    page: {
      title: ["OMNIA Q1 預購活動頁"],
      subtitle: "（品牌活動頁面開發）",
      cover: "omnia",
      tech: [
        ["前端技術", "HTML、CSS、JavaScript"],
        ["響應式設計", "RWD（桌機與手機版）"],
        ["互動功能", "活動倒數、錨點導覽、影片播放"],
        ["網站類型", "B2C 活動頁"],
      ],
      overview: [
        "這是亞果元素（Adam Elements）為 OMNIA Q1 圓形無線充電座推出的早鳥預購活動頁，目標是在活動期間清楚傳達產品特色，並引導使用者前往購買頁面。",
        "我負責整頁的前端開發，包含頁面切版、互動功能與整體頁面實作，從設計稿到上線的前端流程都由我處理。",
      ],
      solution: {
        heading: "從設計稿到上線的完整前端實作",
        layout: "columns",
        gap: 48,
        device: { kind: "imac", imac: "cover", screen: "omnia", width: 760 },
        steps: [
          {
            title: ["切版：還原設計，桌機與手機都清楚"],
            body: "依設計稿完成整頁切版，並針對桌機與手機提供不同的圖片與版面配置，讓產品圖與說明文字在各種螢幕尺寸上都清楚易讀。",
            small: true,
          },
          {
            title: ["互動：用動態與影片帶出活動氛圍"],
            body: "主視覺區使用循環播放的背景影片，搭配活動倒數與預購人數，讓使用者一進頁面就看到活動重點。並加入錨點導覽（設計、產品規格、立即購買），方便快速跳到想看的內容，產品介紹中也嵌入影片與燈號模式示範。",
          },
          {
            title: ["整頁開發：把大量產品資訊整理成好閱讀的頁面"],
            body: "將無線充電、Qi 相容性、燈號模式、安全防護、設計細節與規格表，分區塊安排，搭配圖片、GIF 與影片，並在主視覺區、功能介紹與推薦配件處放置購買連結，縮短使用者到購買頁的路徑。",
          },
        ],
      },
    },
  },
  {
    slug: "claude-notion",
    category: "ai",
    navTitle: "Claude × Notion 行程網站",
    card: {
      title: "Claude 指令玩起來：把 Notion 行程變成可愛網站",
      tags: ["Claude", "Prompt", "Notion", "Threads"],
      desc: [
        "用 Claude 把 Notion 旅遊筆記轉成日系繪本風的行程網站。",
        "我以設計規格撰寫指令，分享到 Threads 後，",
        "獲得超過 84 萬次瀏覽、約 56 萬人看過、1,900 次以上轉發。",
      ],
      panel: {
        bg: "transparent",
        device: "image",
        src: "assets/works/claude-threads.png",
      },
    },
    page: {
      title: ["Claude 指令玩起來：", "把 Notion 行程變成可愛網站"],
      subtitle: "Claude  /  Prompt  /  Notion  /  Threads",
      cover: "claude",
      tech: [
        ["AI 工具", "Claude Opus 5"],
        ["資料來源", "Notion 行程筆記"],
        ["成品", "單一 HTML 檔，行動版優先"],
        ["設計重點", "SVG 插畫、Google Fonts（Huninn）"],
      ],
      overview: [
        "我把釜山 5 天 4 夜的行程整理在 Notion，想把它變成一個好讀、好分享、又有個人風格的網頁。我先把 Notion 網址分享給 Claude，再用一段設計規格式的指令，請它一次產出完整的行程網站。完成後分享到 Threads，意外獲得很多人的關注與討論。",
      ],
      solution: {
        heading: "把設計思維寫成指令",
        layout: "grid",
        numberAbove: true,
        threads: {
          src: "assets/projects/threads.png",
          promptLabel: "完整 Prompt >",
          // 點「完整 Prompt」後在 modal 顯示
          prompt: {
            intro: [
              "先把 Notion 網址分享給 AI，",
              "我是用 Claude 付費版，之後輸入下面指令。",
            ],
            body: `請根據下方的行程資料，做一個旅遊行程網站（單一 HTML 檔）。

風格：
- 日系繪本風，可愛簡約，只用淺色底
- 底色和紙白 #FFFCF6，3px 墨灰粗線框 #3E3A39，大圓角，平塗不用漸層
- 配色：珊瑚粉 #F2A497、山吹黃 #F6D27A、水色 #A8D3E6、若竹綠 #B9DAA5
- 字型：Google Fonts「Huninn」
- 用 SVG 自己畫插圖，題材配合目的地的特色（地標、交通工具、風景）

內容：
- 頂端固定選單
- 首頁插圖＋標題＋出發倒數
- 航班卡片
- 每日行程：上方用日期切換，下方是時間軸，交通方式用彩色小標籤，重點行程標「必去」
- 可打勾的待辦清單、住宿資訊

動畫：插圖會輕輕動，切換日期時有彈跳效果；要支援「減少動態效果」設定。
手機優先、繁體中文。`,
          },
        },
        steps: [
          {
            title: ["明確定義視覺風格"],
            body: "指定日系繪本風、和紙白底色 #FFFCF6、3px 墨灰粗線框與大圓角，限定珊瑚粉、山吹黃、水色、若竹綠四個主色，字型使用 Huninn。把「可愛」轉成具體的色碼與規則，讓成品風格一致。",
          },
          {
            title: ["規劃資訊架構與內容"],
            body: "指定頂端固定選單、首頁插圖與出發倒數、航班卡片、依日期切換的每日行程時間軸、交通方式彩色標籤、「必去」標記，以及可打勾的待辦清單與住宿資訊，讓旅人在手機上快速找到資訊。",
          },
          {
            title: ["加入動態，也顧到無障礙"],
            body: "要求插畫輕輕動、切換日期時有彈跳效果，同時支援「減少動態效果」設定，避免讓對動態敏感的使用者不舒服。",
          },
          {
            title: ["手機優先、繁體中文"],
            body: "明確指定手機優先與繁體中文，貼近實際旅行時的使用情境。讓行程不只是整理好的筆記，也是在旅途中隨時能使用的工具。",
          },
        ],
      },
      results: {
        heading: "分享到 Threads 後",
        note: "統計至 2026/11/18 · 資料來源：Threads 洞察報告",
        stats: [
          ["843,533", "瀏覽次數"],
          ["566,471", "瀏覽人數"],
          ["1,900+", "轉發"],
          ["15,147", "個人檔案瀏覽"],
          ["373", "帶來追蹤"],
        ],
      },
      learnings: [
        "想讓 AI 產出符合想像的成品，關鍵是把模糊的感覺拆成具體的規格，",
        "例如色碼、線條、字型與版面。",
        "設計與前端的背景，讓我能同時寫出視覺規則、互動與無障礙的要求。",
      ],
    },
  },
];

export const categories = [
  { key: "frontend", label: "前端開發" },
  { key: "uiux", label: "UI/UX 設計" },
  { key: "ai", label: "AI 實驗" },
];

// Order used by the “previous / next work” links (matches the Figma flow, wraps around)
const order = [
  "fleet-app",
  "fleet-maintenance",
  "fleet-2",
  "omnia-q1",
  "pretso",
  "claude-notion",
];

// Deep-merge translated text over the base data. Arrays of objects merge item by
// item (so per-step flags like `small` are kept); any other array is replaced.
function merge(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    const objects = base.every(
      (b) => b && typeof b === "object" && !Array.isArray(b),
    );
    return objects ? base.map((b, i) => merge(b, over[i])) : over;
  }
  if (base && over && typeof base === "object" && typeof over === "object") {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  }
  return over;
}

const localize = (p, locale) =>
  p && locale === "en" ? merge(p, en[p.slug]) : p;

export function getProjects(locale) {
  return projects.map((p) => localize(p, locale));
}

export function getCategories(locale) {
  return categories.map((c) =>
    locale === "en" ? { ...c, label: categoryLabels[c.key] } : c,
  );
}

export function getProject(slug, locale) {
  return localize(
    projects.find((p) => p.slug === slug),
    locale,
  );
}

export function getNeighbours(slug, locale) {
  const i = order.indexOf(slug);
  const at = (n) =>
    getProject(order[(n + order.length) % order.length], locale);
  return { prev: at(i - 1), next: at(i + 1) };
}
