import { l, type Localized } from "./i18n/lang";

export const profile = {
  name: "Tran Thanh Minh",
  title: l("Software Engineer", "Kỹ sư phần mềm"),
  tagline: l(
    "I build scalable, high-performance web products for international clients, from frontend to backend and the cloud.",
    "Tôi xây dựng các sản phẩm web có khả năng mở rộng và hiệu năng cao cho khách hàng quốc tế, từ frontend, backend đến cloud.",
  ),
  location: l("Ho Chi Minh City, Viet Nam", "TP. Hồ Chí Minh, Việt Nam"),
  availability: l("Open to relocation", "Sẵn sàng chuyển nơi làm việc"),
  email: "thanhminh.uit@gmail.com",
  github: "https://github.com/minttran9001",
  resume: "/Tran-Thanh-Minh-CV.pdf",
};

/** Paragraphs of the About section. `**text**` renders bold. */
export const about: Localized<string[]> = l(
  [
    "I'm a full-stack software engineer with **6+ years** of experience building web applications for clients across Europe, the UK, Australia and Singapore, including **10+ marketplace platforms**.",
    "I have hands-on experience with **React, Next.js and TypeScript** on the frontend, and **Node.js, Express.js, PostgreSQL, DynamoDB, Redis and BullMQ** on the backend. I'm familiar with microservices and Domain-Driven Design, payment integrations such as Stripe and PayPal, Strapi CMS, and AWS.",
    "I lean on AI-assisted tools like Cursor and Claude Code to move faster, while reviewing every generated line before it ships. Away from the keyboard you'll find me watching football or gaming.",
  ],
  [
    "Tôi là kỹ sư phần mềm full-stack với **hơn 6 năm** kinh nghiệm xây dựng ứng dụng web cho khách hàng ở Châu Âu, Anh, Úc và Singapore, trong đó có **hơn 10 nền tảng marketplace**.",
    "Tôi có kinh nghiệm thực tế với **React, Next.js và TypeScript** ở frontend, cùng **Node.js, Express.js, PostgreSQL, DynamoDB, Redis và BullMQ** ở backend. Tôi quen thuộc với microservices và Domain-Driven Design, tích hợp thanh toán như Stripe và PayPal, Strapi CMS và AWS.",
    "Tôi dùng các công cụ AI như Cursor và Claude Code để làm việc nhanh hơn, nhưng luôn review từng dòng code được tạo ra trước khi đưa lên production. Ngoài giờ làm, tôi thích xem bóng đá và chơi game.",
  ],
);

export const education = {
  period: "2017 — 2022",
  major: l("Information Systems", "Hệ thống thông tin"),
  school: l("University of Information Technology", "Trường Đại học Công nghệ Thông tin"),
  city: l("Ho Chi Minh City", "TP. Hồ Chí Minh"),
  logo: "/logos/uit.png",
};

export type Experience = {
  period: Localized<string>;
  role: Localized<string>;
  company: string;
  url?: string;
  summary: Localized<string>;
  highlights: Localized<string[]>;
  tech: string[];
};

export const experience: Experience[] = [
  {
    period: l("Dec 2024 — Oct 2026", "12/2024 — 10/2026"),
    role: l("Software Engineer", "Kỹ sư phần mềm"),
    company: "Mogul.sg",
    url: "https://www.mogul.sg",
    summary: l(
      "Built core features for a Singapore-based real estate platform focused on property search, listing and discovery.",
      "Phát triển các tính năng cốt lõi cho nền tảng bất động sản tại Singapore, tập trung vào tìm kiếm, đăng tin và khám phá bất động sản.",
    ),
    highlights: l(
      [
        "Developed an interactive property map with dynamic markers, clustering and two-way sync with listings.",
        "Implemented RTK Query for caching, request deduplication, invalidation and server-state sync.",
        "Improved Core Web Vitals (LCP, INP, CLS) through code splitting, lazy loading and render optimisation.",
        "Wrote unit and integration tests with Vitest, reusable test utilities and API mocking.",
        "Worked with PostgreSQL on property search, optimising slow queries and adding indexes for listing and map lookups.",
      ],
      [
        "Xây dựng bản đồ bất động sản tương tác với marker động, clustering và đồng bộ hai chiều với danh sách tin.",
        "Áp dụng RTK Query cho caching, loại bỏ request trùng lặp, invalidation và đồng bộ server state.",
        "Cải thiện Core Web Vitals (LCP, INP, CLS) bằng code splitting, lazy loading và tối ưu render.",
        "Viết unit test và integration test với Vitest, test utility dùng lại được và API mocking.",
        "Làm việc với PostgreSQL cho tính năng tìm kiếm, tối ưu các query chậm và thêm index cho danh sách tin và bản đồ.",
      ],
    ),
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "TailwindCSS", "Node.js", "PostgreSQL", "Vitest"],
  },
  {
    period: l("May 2020 — Dec 2024", "05/2020 — 12/2024"),
    role: l("Software Engineer", "Kỹ sư phần mềm"),
    company: "Journey Horizon",
    url: "https://www.journeyh.io",
    summary: l(
      "Delivered 10+ marketplace platforms for international clients, owning features end to end from design to production.",
      "Phát triển hơn 10 nền tảng marketplace cho khách hàng quốc tế, đảm nhận tính năng từ thiết kế đến production.",
    ),
    highlights: l(
      [
        "Designed marketplace transaction workflows with Express.js, Redis, BullMQ and microservices using DDD.",
        "Designed and implemented a microfrontend architecture to split large frontend apps into independent modules.",
        "Integrated Stripe and PayPal — payment states, webhooks and failure handling.",
        "Shipped real-time collaboration: messaging, Twilio video conferencing and collaborative whiteboards.",
        "Built CI/CD with CircleCI and GitHub Actions, deploying Docker images via AWS ECR, ECS/Fargate and ALB.",
        "Mentored junior developers through code reviews and knowledge sharing.",
      ],
      [
        "Thiết kế luồng giao dịch marketplace với Express.js, Redis, BullMQ và microservices theo DDD.",
        "Thiết kế và triển khai kiến trúc microfrontend để tách các ứng dụng frontend lớn thành những module độc lập.",
        "Tích hợp Stripe và PayPal: trạng thái thanh toán, webhook và xử lý lỗi.",
        "Phát triển tính năng cộng tác real-time: nhắn tin, gọi video với Twilio và bảng trắng cộng tác.",
        "Xây dựng CI/CD với CircleCI và GitHub Actions, deploy Docker image qua AWS ECR, ECS/Fargate và ALB.",
        "Hướng dẫn các bạn junior qua code review và chia sẻ kiến thức.",
      ],
    ),
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "Microservices", "Microfrontends", "DDD", "PostgreSQL", "DynamoDB", "Redis", "BullMQ", "Stripe", "PayPal", "Twilio", "Strapi", "Firebase", "AWS", "Docker"],
  },
];

export type Project = {
  name: string;
  url: string;
  description: Localized<string>;
  tags: Localized<string[]>;
  /** [cover, hover] screenshots in public/projects */
  images: [string, string];
  role: Localized<string>;
  /** What I built on the project, shown in the project modal. */
  contributions: Localized<string[]>;
  stack: string[];
};

const FULL_STACK = l("Full-stack Engineer", "Kỹ sư Full-stack");
const FRONTEND = l("Frontend Engineer", "Kỹ sư Frontend");

/** The marketplace backend line, shared by the marketplace projects. */
const transactionFlow = (en: string, vi: string) =>
  l(
    `Built the backend transaction flow (${en}) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.`,
    `Xây dựng luồng giao dịch ở backend (${vi}) theo kiến trúc microservices với cấu trúc Domain-Driven Design, dùng Express.js, Redis và BullMQ cho các job bất đồng bộ.`,
  );
const POSTGRES = l(
  "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
  "Thiết kế schema PostgreSQL, tối ưu query cho tìm kiếm và danh sách bằng indexing và query optimisation.",
);

/** Joins per-language bullet lists with shared bullets into one localized list. */
const bullets = (en: string[], vi: string[], ...shared: Localized<string>[]): Localized<string[]> =>
  l([...en, ...shared.map((s) => s.en)], [...vi, ...shared.map((s) => s.vi)]);

export const projects: Project[] = [
  {
    name: "YakChat",
    url: "https://www.yakchat.com/",
    description: l(
      "Business SMS and messaging client running inside Microsoft Teams, Outlook, Webex and the browser.",
      "Ứng dụng nhắn tin và SMS cho doanh nghiệp, chạy bên trong Microsoft Teams, Outlook, Webex và trình duyệt.",
    ),
    tags: l(["Messaging", "React", "Real-time"], ["Nhắn tin", "React", "Real-time"]),
    images: ["/projects/yakchat-1.webp", "/projects/yakchat-2.webp"],
    role: FRONTEND,
    contributions: bullets(
      [
        "Built features for the web client that runs inside Microsoft Teams, Outlook, Webex and a standalone browser tab from one React codebase.",
        "Worked on Teams host integration: SSO, deep links that open a conversation directly, and app resume and lifecycle handling.",
        "Shipped real-time messaging over SignalR, keeping room lists and conversations in sync during message bursts.",
        "Managed server state with RTK Query across several backends, including cache invalidation between API instances.",
        "Added telemetry, error handling and resilience to network drops, covered by Vitest specs and Playwright end-to-end tests.",
      ],
      [
        "Phát triển tính năng cho web client chạy trong Microsoft Teams, Outlook, Webex và tab trình duyệt riêng, dùng chung một codebase React.",
        "Tích hợp với Teams: SSO, deep link mở thẳng cuộc hội thoại, xử lý resume và vòng đời ứng dụng.",
        "Phát triển nhắn tin real-time qua SignalR, giữ danh sách phòng và cuộc hội thoại đồng bộ khi tin nhắn đến dồn dập.",
        "Quản lý server state bằng RTK Query trên nhiều backend, gồm cả invalidate cache giữa các API instance.",
        "Thêm telemetry, xử lý lỗi và khả năng chịu mất mạng, có test bằng Vitest và end-to-end với Playwright.",
      ],
    ),
    stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "SignalR", "Microsoft Teams SDK", "Vitest", "Playwright"],
  },
  {
    name: "SecondArmor",
    url: "https://secondarmor.eu",
    description: l(
      "French marketplace giving second-hand tactical equipment a new life — listings, search, filters and payments.",
      "Marketplace tại Pháp mua bán thiết bị chiến thuật đã qua sử dụng: đăng tin, tìm kiếm, bộ lọc và thanh toán.",
    ),
    tags: l(["Marketplace", "Payments"], ["Marketplace", "Thanh toán"]),
    images: ["/projects/secondarmor-1.webp", "/projects/secondarmor-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the listing flow for second-hand equipment: photo upload, categories, condition and pricing.",
        "Implemented search with filters and sorting across categories and brands.",
        "Integrated Stripe payments with webhooks for order and payout states.",
        "Built buyer and seller dashboards for orders, messages and shipping.",
      ],
      [
        "Xây dựng luồng đăng tin thiết bị cũ: tải ảnh, danh mục, tình trạng và giá.",
        "Làm tính năng tìm kiếm với bộ lọc và sắp xếp theo danh mục và thương hiệu.",
        "Tích hợp thanh toán Stripe với webhook cho trạng thái đơn hàng và chi trả.",
        "Xây dựng dashboard cho người mua và người bán: đơn hàng, tin nhắn và vận chuyển.",
      ],
      transactionFlow("orders, payments and seller payouts", "đơn hàng, thanh toán và chi trả cho người bán"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Stripe", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Hospital Hands",
    url: "https://hospitalhands.com",
    description: l(
      "Direct hiring marketplace connecting anesthesia providers with facilities — no agencies, no markups.",
      "Marketplace tuyển dụng trực tiếp, kết nối nhân sự gây mê với cơ sở y tế, không qua agency và không phí trung gian.",
    ),
    tags: l(["Marketplace", "Healthcare"], ["Marketplace", "Y tế"]),
    images: ["/projects/hospitalhands-1.webp", "/projects/hospitalhands-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the two-sided hiring marketplace connecting anesthesia providers with facilities.",
        "Implemented provider profiles, credentials and job posting flows.",
        "Built search and matching with filters for location, specialty and availability.",
        "Added in-app messaging and notifications between facilities and providers.",
      ],
      [
        "Xây dựng marketplace tuyển dụng hai chiều giữa nhân sự gây mê và cơ sở y tế.",
        "Làm hồ sơ nhân sự, chứng chỉ và luồng đăng tin tuyển dụng.",
        "Xây dựng tìm kiếm và ghép nối với bộ lọc theo địa điểm, chuyên môn và lịch trống.",
        "Thêm nhắn tin trong ứng dụng và thông báo giữa cơ sở y tế và nhân sự.",
      ],
      transactionFlow("job offers, hiring and payments", "lời mời làm việc, tuyển dụng và thanh toán"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Refurnish UK",
    url: "https://refurnishuk.com",
    description: l(
      "UK marketplace for pre-loved furniture and decor, with category filters and location-based search.",
      "Marketplace tại Anh cho đồ nội thất và trang trí đã qua sử dụng, có bộ lọc danh mục và tìm kiếm theo vị trí.",
    ),
    tags: l(["Marketplace", "E-commerce"], ["Marketplace", "Thương mại điện tử"]),
    images: ["/projects/refurnish-1.webp", "/projects/refurnish-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the marketplace for pre-loved furniture: listings, category pages and product details.",
        "Implemented location-based search and category filters.",
        "Integrated checkout and payments with order tracking.",
        "Optimised image-heavy listing pages for fast loading.",
      ],
      [
        "Xây dựng marketplace nội thất cũ: đăng tin, trang danh mục và chi tiết sản phẩm.",
        "Làm tìm kiếm theo vị trí và bộ lọc danh mục.",
        "Tích hợp checkout và thanh toán kèm theo dõi đơn hàng.",
        "Tối ưu các trang danh sách nhiều ảnh để tải nhanh.",
      ],
      transactionFlow("orders, payments and seller payouts", "đơn hàng, thanh toán và chi trả cho người bán"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Prodiff",
    url: "https://prodiff.gg",
    description: l(
      "Booking marketplace for 1-on-1 League of Legends coaching with pro players, with scheduling and checkout.",
      "Marketplace đặt lịch học League of Legends 1 kèm 1 với tuyển thủ chuyên nghiệp, có xếp lịch và thanh toán.",
    ),
    tags: l(["Gaming", "Booking", "Payments"], ["Gaming", "Đặt lịch", "Thanh toán"]),
    images: ["/projects/prodiff-1.webp", "/projects/prodiff-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the booking flow for 1-on-1 coaching sessions with pro players.",
        "Implemented coach profiles, availability calendars and timezone-aware scheduling.",
        "Integrated Stripe checkout and payouts for coaches.",
        "Added session management and review flows after each lesson.",
      ],
      [
        "Xây dựng luồng đặt buổi coaching 1 kèm 1 với tuyển thủ chuyên nghiệp.",
        "Làm hồ sơ coach, lịch trống và xếp lịch theo múi giờ.",
        "Tích hợp Stripe checkout và chi trả cho coach.",
        "Thêm quản lý buổi học và đánh giá sau mỗi buổi.",
      ],
      transactionFlow("bookings, payments and coach payouts", "đặt lịch, thanh toán và chi trả cho coach"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Stripe", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Groovebay",
    url: "https://www.groovebay.eu",
    description: l(
      "Community marketplace for vinyl lovers — list records, bid on listings and buy from fellow collectors.",
      "Marketplace cộng đồng cho người yêu đĩa than: đăng bán đĩa, đấu giá và mua từ các nhà sưu tầm khác.",
    ),
    tags: l(["Marketplace", "Bidding", "Shipping"], ["Marketplace", "Đấu giá", "Vận chuyển"]),
    images: ["/projects/groovebay-1.webp", "/projects/groovebay-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the vinyl marketplace: record listings, collections and seller storefronts.",
        "Implemented bidding with offers and counter-offers on listings.",
        "Integrated Sendcloud and MyParcel for shipping labels and tracking.",
        "Integrated payments and order workflows between buyers and sellers.",
      ],
      [
        "Xây dựng marketplace đĩa than: đăng tin, bộ sưu tập và cửa hàng của người bán.",
        "Làm tính năng đấu giá với trả giá và trả giá ngược.",
        "Tích hợp Sendcloud và MyParcel để tạo nhãn vận chuyển và theo dõi đơn.",
        "Tích hợp thanh toán và luồng đơn hàng giữa người mua và người bán.",
      ],
      transactionFlow("bids, orders, payments and shipping", "đấu giá, đơn hàng, thanh toán và vận chuyển"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Sendcloud", "MyParcel", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Local Flower",
    url: "https://localflower.ca",
    description: l(
      "Flowers and gifts from independent local shops, with address-based shop discovery and same-day delivery.",
      "Hoa và quà tặng từ các cửa hàng địa phương, tìm cửa hàng theo địa chỉ và giao trong ngày.",
    ),
    tags: l(["E-commerce", "Marketplace"], ["Thương mại điện tử", "Marketplace"]),
    images: ["/projects/localflower-1.webp", "/projects/localflower-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built shop discovery by delivery address using Google APIs.",
        "Implemented product catalogue, cart and checkout for independent flower shops.",
        "Built same-day delivery scheduling and order management for shops.",
        "Integrated payments and order notifications.",
      ],
      [
        "Xây dựng tính năng tìm cửa hàng theo địa chỉ giao hàng bằng Google APIs.",
        "Làm danh mục sản phẩm, giỏ hàng và checkout cho các tiệm hoa.",
        "Xây dựng xếp lịch giao trong ngày và quản lý đơn hàng cho cửa hàng.",
        "Tích hợp thanh toán và thông báo đơn hàng.",
      ],
      transactionFlow("orders, payments and shop payouts", "đơn hàng, thanh toán và chi trả cho cửa hàng"),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Google APIs", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Elements4Life",
    url: "https://elements4life.com.au/",
    description: l(
      "Functional training gym across three Canberra and NSW locations — memberships, trial and tour bookings, and an online shop.",
      "Phòng tập functional training với ba cơ sở ở Canberra và NSW: gói thành viên, đặt buổi tập thử, đặt lịch tham quan và cửa hàng online.",
    ),
    tags: l(["Fitness", "Bookings", "E-commerce"], ["Thể hình", "Đặt lịch", "Thương mại điện tử"]),
    images: ["/projects/elements4life-1.webp", "/projects/elements4life-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the website for a gym with three locations, with pages per location, class timetables, and trial and tour bookings.",
        "Modelled pages and content in Strapi so the team can manage the site without developers.",
        "Implemented membership billing with Stripe subscriptions, including webhooks for subscription and payment status.",
        "Designed the DynamoDB data model for members, subscriptions and referrals.",
        "Built the affiliate flow: referral links, attribution and tracking of referred sign-ups.",
      ],
      [
        "Xây dựng website cho phòng tập ba cơ sở, có trang riêng từng cơ sở, lịch lớp, đặt buổi tập thử và đặt lịch tham quan.",
        "Mô hình hoá trang và nội dung trong Strapi để đội ngũ tự quản lý website mà không cần developer.",
        "Làm thu phí thành viên bằng Stripe subscription, có webhook cho trạng thái subscription và thanh toán.",
        "Thiết kế data model DynamoDB cho thành viên, subscription và referral.",
        "Xây dựng affiliate flow: link giới thiệu, ghi nhận nguồn và theo dõi người đăng ký qua link.",
      ],
    ),
    stack: ["React", "Next.js", "Strapi", "DynamoDB", "Stripe"],
  },
  {
    name: "Journey Horizon",
    url: "https://www.journeyh.io",
    description: l(
      "Company website for a marketplace, AI and custom software studio — service pages, portfolio showcase and multi-language content.",
      "Website công ty phần mềm chuyên marketplace, AI và phần mềm theo yêu cầu: trang dịch vụ, portfolio và nội dung đa ngôn ngữ.",
    ),
    tags: l(["Company site", "Portfolio", "i18n"], ["Website công ty", "Portfolio", "Đa ngôn ngữ"]),
    images: ["/projects/journeyhorizon-1.webp", "/projects/journeyhorizon-2.webp"],
    role: FRONTEND,
    contributions: bullets(
      [
        "Built the company website: service pages, portfolio showcase and contact flows.",
        "Implemented multi-language content and SEO-friendly pages.",
        "Modelled pages and case studies in Strapi so non-developers can publish content.",
      ],
      [
        "Xây dựng website công ty: trang dịch vụ, portfolio và luồng liên hệ.",
        "Làm nội dung đa ngôn ngữ và tối ưu SEO cho các trang.",
        "Mô hình hoá trang và case study trong Strapi để người không phải developer cũng đăng được nội dung.",
      ],
    ),
    stack: ["Next.js", "TypeScript", "Strapi", "i18n"],
  },
  {
    name: "Eventorss",
    url: "https://eventorss.com",
    description: l(
      "Event marketplace to discover and book food, drinks, entertainment, rentals and decor from local vendors, with a cart that plans the whole event at once.",
      "Marketplace sự kiện để tìm và đặt đồ ăn, đồ uống, giải trí, đồ thuê và trang trí từ nhà cung cấp địa phương, với giỏ hàng lên kế hoạch cả sự kiện cùng lúc.",
    ),
    tags: l(["Marketplace", "Booking", "E-commerce"], ["Marketplace", "Đặt lịch", "Thương mại điện tử"]),
    images: ["/projects/eventorss-1.webp", "/projects/eventorss-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built the event marketplace to browse food, drinks, entertainment, rentals and decor vendors.",
        "Implemented service pages with pricing, quantities and processing fees.",
        "Built the event cart so customers can book several vendors for one event at once.",
        "Added search and category navigation across services and vendors.",
      ],
      [
        "Xây dựng marketplace sự kiện để duyệt nhà cung cấp đồ ăn, đồ uống, giải trí, đồ thuê và trang trí.",
        "Làm trang dịch vụ với giá, số lượng và phí xử lý.",
        "Xây dựng giỏ hàng sự kiện để khách đặt nhiều nhà cung cấp cho một sự kiện cùng lúc.",
        "Thêm tìm kiếm và điều hướng theo danh mục dịch vụ và nhà cung cấp.",
      ],
      transactionFlow(
        "multi-vendor bookings, payments and vendor payouts",
        "đặt nhiều nhà cung cấp, thanh toán và chi trả cho nhà cung cấp",
      ),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "Node.js", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Ukreate",
    url: "https://ukreate.com",
    description: l(
      "Marketplace matching hotels with vetted travel creators — hotels trade unsold rooms for creator content, and Ukreate manages the collab end to end.",
      "Marketplace kết nối khách sạn với travel creator đã được xác minh: khách sạn đổi phòng trống lấy nội dung, Ukreate quản lý toàn bộ quá trình hợp tác.",
    ),
    tags: l(["Marketplace", "Travel", "Creators"], ["Marketplace", "Du lịch", "Creator"]),
    images: ["/projects/ukreate-1.webp", "/projects/ukreate-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built creator discovery for hotels: AI prompt search, filters by format, content type and platform, and grid, list and map views.",
        "Built creator profiles with social platforms, content previews and delivery stats such as audience, reach, rating and stays.",
        "Implemented the collab flow from inviting a creator to confirming the stay and tracking delivered content.",
      ],
      [
        "Xây dựng tính năng tìm creator cho khách sạn: tìm bằng AI prompt, lọc theo định dạng, loại nội dung và nền tảng, xem dạng grid, list và bản đồ.",
        "Xây dựng hồ sơ creator với các nền tảng mạng xã hội, xem trước nội dung và chỉ số như audience, reach, rating và số lần lưu trú.",
        "Làm luồng hợp tác từ mời creator đến xác nhận lưu trú và theo dõi nội dung đã giao.",
      ],
      transactionFlow(
        "invites, stays, memberships and commissions",
        "lời mời, lưu trú, gói thành viên và hoa hồng",
      ),
      POSTGRES,
    ),
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Gigable",
    url: "https://www.gigable.com",
    description: l(
      "UK marketplace connecting businesses with reliable local freelancers for short-term shifts, from posting a gig to paying the worker.",
      "Marketplace tại Anh kết nối doanh nghiệp với freelancer địa phương cho các ca làm ngắn hạn, từ đăng gig đến trả tiền cho người làm.",
    ),
    tags: l(["Marketplace", "Gig economy", "Payments"], ["Marketplace", "Gig economy", "Thanh toán"]),
    images: ["/projects/gigable-1.webp", "/projects/gigable-2.webp"],
    role: FULL_STACK,
    contributions: bullets(
      [
        "Built features in the business dashboard (Next.js) for companies hiring freelancers: team management, gig applicants and the pay-for-gig flow with hours, mileage and other costs.",
        "Built the payment instructions UI: status-driven file downloads, regenerating failed files, and tooltips showing processed versus pending gigs.",
        "Added APIs in the payments service (Express.js) to generate payment instruction files, map their status and align payout calculations with paid gig data.",
        "Worked on the invoice service (NestJS): invoice line items and reporting PDF generation errors back to the dashboard.",
        "Fixed gig rules in the core API, such as overlapping shift checks and removing applicants after a gig is confirmed, with unit and Playwright end-to-end tests.",
      ],
      [
        "Phát triển tính năng trên dashboard cho doanh nghiệp thuê freelancer (Next.js): quản lý team, ứng viên cho gig và luồng trả tiền gig theo giờ làm, quãng đường và chi phí khác.",
        "Xây dựng giao diện payment instructions: tải file theo trạng thái, tạo lại file bị lỗi và tooltip hiển thị số gig đã xử lý và đang chờ.",
        "Thêm API trong payments service (Express.js) để tạo file payment instruction, xác định trạng thái và đồng bộ cách tính chi trả với dữ liệu gig đã thanh toán.",
        "Làm việc với invoice service (NestJS): dòng chi tiết hoá đơn và báo lỗi tạo PDF về dashboard.",
        "Sửa các quy tắc gig trong core API, như kiểm tra ca làm trùng giờ và xoá ứng viên sau khi gig đã xác nhận, kèm unit test và end-to-end test với Playwright.",
      ],
    ),
    stack: ["Next.js", "React", "TypeScript", "Chakra UI", "Redux Toolkit", "GraphQL", "Express.js", "NestJS", "MySQL", "Redis", "BullMQ", "Stripe", "Playwright"],
  },
  {
    name: "Mogul",
    url: "https://www.mogul.sg",
    description: l(
      "Singapore property search and discovery platform with an interactive, clustered listings map.",
      "Nền tảng tìm kiếm bất động sản tại Singapore với bản đồ tin đăng tương tác có clustering.",
    ),
    tags: l(["Real estate", "Next.js", "Maps"], ["Bất động sản", "Next.js", "Bản đồ"]),
    images: ["/projects/mogul-1.webp", "/projects/mogul-2.webp"],
    role: l("Software Engineer", "Kỹ sư phần mềm"),
    contributions: bullets(
      [
        "Built an interactive property map with dynamic markers, clustering and two-way sync with listings.",
        "Implemented RTK Query for caching, request deduplication, invalidation and server-state sync.",
        "Improved Core Web Vitals (LCP, INP, CLS) with code splitting, lazy loading and fewer re-renders.",
        "Contributed to backend features and REST APIs for property search and data sync.",
        "Wrote unit and integration tests with Vitest, reusable test utilities and API mocking.",
        "Worked with PostgreSQL on property search, optimising slow queries and adding indexes for listing and map lookups.",
      ],
      [
        "Xây dựng bản đồ bất động sản tương tác với marker động, clustering và đồng bộ hai chiều với danh sách tin.",
        "Áp dụng RTK Query cho caching, loại bỏ request trùng lặp, invalidation và đồng bộ server state.",
        "Cải thiện Core Web Vitals (LCP, INP, CLS) bằng code splitting, lazy loading và giảm re-render.",
        "Tham gia phát triển tính năng backend và REST API cho tìm kiếm và đồng bộ dữ liệu bất động sản.",
        "Viết unit test và integration test với Vitest, test utility dùng lại được và API mocking.",
        "Làm việc với PostgreSQL cho tính năng tìm kiếm, tối ưu các query chậm và thêm index cho danh sách tin và bản đồ.",
      ],
    ),
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Redux Toolkit", "RTK Query", "TailwindCSS", "Vitest"],
  },
];

export const moreProjects: { name: string; url: string }[] = [
  { name: "Loop Costumes", url: "https://loopcostumes.com" },
  { name: "Hubista", url: "https://www.hubista.se" },
  { name: "Trousso", url: "https://www.trousso.co" },
  { name: "Amphy", url: "https://www.amphy.com" },
  { name: "Droploop", url: "https://droploop.com.au" },
];

export const skills: { group: Localized<string>; items: string[] }[] = [
  {
    group: l("Frontend", "Frontend"),
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "TailwindCSS", "SCSS", "shadcn/ui", "MUI", "Microfrontends"],
  },
  {
    group: l("Backend", "Backend"),
    items: ["Node.js", "Express.js", "REST APIs", "Microservices", "DDD", "PostgreSQL", "Query optimisation", "Redis", "BullMQ"],
  },
  {
    group: l("Cloud & DevOps", "Cloud & DevOps"),
    items: ["AWS (EC2, ECS, ECR, Lambda, S3, DynamoDB, SES, ALB)", "Docker", "CircleCI", "GitHub Actions", "Firebase"],
  },
  { group: l("Testing", "Kiểm thử"), items: ["Vitest", "Playwright", "Integration testing", "API mocking"] },
  {
    group: l("Integrations", "Tích hợp"),
    items: ["Stripe", "PayPal", "Twilio", "Google APIs", "Shippo", "Sendcloud", "MyParcel", "Strapi CMS"],
  },
];
