/**
 * Every string that appears on the page lives here, so copy changes happen in
 * one file rather than across component templates.
 */

export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface FeatureScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface Feature {
  readonly name: string;
  readonly body: string;
  /** Shown next to the name, matching the marker the app puts on the feature. */
  readonly badge?: string;
  /** Not in the app yet: drawn as a dashed, recessed card so it never reads as shipped. */
  readonly upcoming?: boolean;
  /** A small decorative sketch shown on a collapsed card in the top rows. */
  readonly illustration?: "files" | "photos" | "docs" | "sheets" | "books" | "vault";
  /** Portrait mobile screenshot shown when the feature card is expanded. */
  readonly screenshot?: FeatureScreenshot;
}

export interface Step {
  readonly title: string;
  readonly body: string;
}

/** One row of a label/value list, e.g. the hero's fact sheet. */
export interface Fact {
  readonly label: string;
  readonly value: string;
}

/** A paragraph that ends in a link, e.g. "... for transparency." */
export interface LinkedNote {
  readonly link: Link;
  readonly trailing: string;
}

export const repoUrl = "https://github.com/autobutler-org/quark";
export const orgSiteUrl = "https://autobutler.org";

/**
 * The month the facts that change (launch timing, app testing) were last
 * checked. Refresh it, and them, with each Quark release.
 */
export const factsAsOf = "December 2026";

/**
 * What Quark is, in one sentence. The hero, the home page's meta description,
 * its JSON-LD and `llms.txt` all use this exact text.
 */
export const definition =
  "Quark is a small box that plugs into your router and gives your household a private cloud " +
  "for photos, files, and documents, with no subscription.";

export const masthead = {
  wordmark: "Quark",
  links: [
    { label: "Docs", href: "/docs" },
    { label: "Support", href: "/support" },
    { label: "About", href: "/about" },
    { label: "Source", href: repoUrl },
    { label: "AutoButler", href: orgSiteUrl },
  ] as readonly Link[],
  /** For someone whose Quark just arrived. Colored apart from the waitlist button. */
  setup: { label: "Setting Up First Time", href: "/docs/start/getting-started" } as Link,
  /** Rendered apart from the other links, as a solid button in the bar. */
  cta: { label: "Join the waitlist", href: "/signup" } as Link,
  themeToggle: {
    groupLabel: "Color theme",
    light: "Light theme",
    system: "System theme",
    dark: "Dark theme",
  },
  menuLabel: "Menu",
  /** Names the dimmed backdrop behind the open phone menu, which closes it. */
  closeMenuLabel: "Close menu",
} as const;

/** The first thing a keyboard user reaches on every page: a jump past the header. */
export const skipLink = { label: "Skip to main content", href: "#main" } as Link;

export interface HeroPreview {
  readonly src: string;
  readonly darkSrc?: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export const hero = {
  /**
   * Decorative: the "Quark" wordmark in the masthead already names the brand,
   * so an alt here would only repeat it. Hence the empty alt.
   */
  logo: { src: "/quark.png", alt: "" },
  eyebrow: "Quark · Home cloud",
  headline: "Your family home base",
  /** The short form, for the footer and link lists. */
  subhead: "A private home cloud that plugs into your router.",
  question: "What is Quark?",
  definition,
  lede:
    "Keep photos, files, and " +
    "documents on its built-in storage, or add a USB drive for more room.",
  primary: { label: "Join the waitlist", href: "/signup" } as Link,
  secondary: { label: "See how it works", href: "#how" } as Link,
  /** Layered floating app previews echoing the App Store / Play Store headers. */
  previews: {
    photos: {
      src: "/assets/product/screenshots/photos.webp",
      darkSrc: "/assets/product/screenshots/photos-dark.webp",
      alt: "Quark Photos showing a library grid of full-resolution photos grouped by day.",
      width: 1600,
      height: 1000,
    },
    books: {
      src: "/assets/product/screenshots/books.webp",
      darkSrc: "/assets/product/screenshots/books-dark.webp",
      alt: "Quark Books displaying EPUB book covers in a personal library.",
      width: 1600,
      height: 1000,
    },
    calendar: {
      src: "/assets/product/screenshots/calendar.webp",
      darkSrc: "/assets/product/screenshots/calendar-dark.webp",
      alt: "Quark Calendar showing color-coded shared household events.",
      width: 1600,
      height: 1000,
    },
    files: {
      src: "/assets/product/screenshots/files.webp",
      darkSrc: "/assets/product/screenshots/files-dark.webp",
      alt: "Quark Files showing personal and household folders.",
      width: 1600,
      height: 1000,
    },
    mobile: {
      src: "/assets/product/screenshots/music-mobile.webp",
      darkSrc: "/assets/product/screenshots/music-mobile-dark.webp",
      alt: "Quark Music streaming a personal audio library on mobile.",
      width: 645,
      height: 1398,
    },
  } as const satisfies Record<string, HeroPreview>,
  /**
   * Plain facts about the product and the business, set like a spec sheet
   * below the hero stage. Each one is backed by copy further down the page.
   */
  factsLabel: "Quark at a glance",
  facts: [
    { label: "Subscription", value: "None" },
    { label: "Storage", value: "At home" },
    { label: "Internet", value: "Not needed at home" },
    { label: "Source code", value: "Public, MIT-0" },
    { label: "Funding", value: "Customers, not investors" },
  ] as readonly Fact[],
} as const;

/** One picture in the shell gallery. Width and height are the file's own, so the page does not shift. */
export interface Slide {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly width: number;
  readonly height: number;
}

/**
 * Renders of the cases we are designing for the device. They are concept
 * studies, not a product photo; `footer.renderNote` says so at the bottom of
 * the page.
 */
export const shellGallery = {
  eyebrow: "The case",
  heading: "A box that belongs on a shelf.",
  previousLabel: "Previous picture",
  nextLabel: "Next picture",
  slides: [
    {
      src: "/assets/product/shell/pavilion-walnut-cane-wide.webp",
      alt: "A walnut box with curved ribs over woven cane, standing on its side on a wooden shelf.",
      caption: "Pavilion — walnut and cane",
      width: 1600,
      height: 900,
    },
    {
      src: "/assets/product/shell/wave-lattice-walnut-detail.webp",
      alt: "Close-up of a walnut lattice that rises and falls in a wave across the top of the box.",
      caption: "Wave Lattice — walnut",
      width: 1600,
      height: 1280,
    },
    {
      src: "/assets/product/shell/branches-walnut-linen-wide.webp",
      alt: "A walnut box with branch-shaped cutouts over linen, standing on its side on a wooden shelf.",
      caption: "Branches — walnut and linen",
      width: 1600,
      height: 900,
    },
    {
      src: "/assets/product/shell/pavilion-walnut-cane-detail.webp",
      alt: "Close-up of curved walnut ribs over a woven cane panel.",
      caption: "Pavilion — walnut and cane",
      width: 1600,
      height: 1280,
    },
    {
      src: "/assets/product/shell/wave-lattice-walnut-wide.webp",
      alt: "A walnut box with a wave-shaped lattice on top, standing on its side on a wooden shelf.",
      caption: "Wave Lattice — walnut",
      width: 1600,
      height: 900,
    },
    {
      src: "/assets/product/shell/branches-walnut-linen-detail.webp",
      alt: "Close-up of branch-shaped openings in walnut, with linen showing through.",
      caption: "Branches — walnut and linen",
      width: 1600,
      height: 1280,
    },
    {
      src: "/assets/product/shell/streamlines-birch-linen-wide.webp",
      alt: "A birch box whose slats curve around a linen disc and a glowing wooden stone, standing on its side on a wooden shelf.",
      caption: "Streamlines — birch and linen",
      width: 1600,
      height: 900,
    },
  ] as readonly Slide[],
} as const;

export const manifesto = {
  eyebrow: "01 — Why Quark",
  heading: "The convenience of the cloud, the privacy of your home.",
  paragraphs: [
    "Keep your photos, documents, and other files on storage in your home. Quark gives you " +
      "the convenience of a cloud without renting storage or adding another subscription.",
    "By default, Quark works on your home network without the internet. Remote access stays " +
      "off until an admin turns it on in Settings → Network. Once it is on, the iPhone and " +
      "Android apps can reach Quark away from home. Browsers still work only on your home WiFi.",
    "Quark has no analytics or tracking. Your files stay on your own storage, so we don't " +
      "receive them. We don't take venture capital either; customers fund the work. The code " +
      "is public, so anyone can inspect it.",
  ] as readonly string[],
  funding: "No venture capital. Funded by customers.",
  openSource: {
    link: { label: "Open source, for transparency.", href: repoUrl },
    trailing: " All of the code is public, and anyone can inspect it.",
  } as LinkedNote,
} as const;

export const howItWorks = {
  eyebrow: "02 — Setup",
  heading: "Three steps, then it runs itself.",
  steps: [
    {
      title: "Plug it in",
      body:
        "The device goes into a free ethernet port on your router. Power it on and it " +
        "joins the network.",
    },
    {
      title: "Attach storage",
      body:
        "Quark has built-in storage. Connect a supported external USB drive when you want " +
        "more room, and replace it with a larger one later if you need to.",
    },
    {
      title: "Open the app",
      body:
        "Install the app on your phone, or just visit the address in a browser. Browse your " +
        "files, and upload the photos you pick.",
    },
  ] as readonly Step[],
} as const;

export type AccentDomain = "home" | "photos" | "files" | "books" | "calendar" | "music";

/** One product screenshot in the landing-page app showcase, with desktop and mobile crops. */
export interface AppSlide extends Slide {
  readonly label: string;
  readonly accent: AccentDomain;
  readonly darkSrc?: string;
  readonly mobileSrc: string;
  readonly mobileDarkSrc?: string;
  readonly mobileWidth: number;
  readonly mobileHeight: number;
}

export const appShowcase = {
  eyebrow: "Inside Quark",
  heading: "See the app.",
  lede: "Real screens from Quark running on a home network — photos, files, books, calendar, and music in one place.",
  tabListLabel: "Quark app screens",
  slides: [
    {
      src: "/assets/product/screenshots/photos.webp",
      darkSrc: "/assets/product/screenshots/photos-dark.webp",
      mobileSrc: "/assets/product/screenshots/photos-mobile.webp",
      mobileDarkSrc: "/assets/product/screenshots/photos-mobile-dark.webp",
      alt: "Quark Photos showing a library grid of full-resolution photos grouped by day, with sidebar links for Trips, Archive, Private, Locations, and Albums.",
      caption:
        "Photos — full-resolution originals organized by day, month, and year on your own drive.",
      label: "Photos",
      accent: "photos",
      width: 1600,
      height: 1000,
      mobileWidth: 645,
      mobileHeight: 1398,
    },
    {
      src: "/assets/product/screenshots/files.webp",
      darkSrc: "/assets/product/screenshots/files-dark.webp",
      mobileSrc: "/assets/product/screenshots/files-mobile.webp",
      mobileDarkSrc: "/assets/product/screenshots/files-mobile-dark.webp",
      alt: "Quark Files showing personal household folders for Books, Documents, Music, Photos, and Spreadsheets, with a device storage bar at the bottom.",
      caption:
        "Files — browse, upload, and share personal and household folders from any browser or phone.",
      label: "Files",
      accent: "files",
      width: 1600,
      height: 1000,
      mobileWidth: 645,
      mobileHeight: 1398,
    },
    {
      src: "/assets/product/screenshots/books.webp",
      darkSrc: "/assets/product/screenshots/books-dark.webp",
      mobileSrc: "/assets/product/screenshots/books-mobile.webp",
      mobileDarkSrc: "/assets/product/screenshots/books-mobile-dark.webp",
      alt: "Quark Books library grid displaying EPUB book covers including Pride and Prejudice, Moby Dick, Alice's Adventures in Wonderland, and The Adventures of Sherlock Holmes.",
      caption:
        "Books — your PDF and EPUB library with covers, authors, collections, and reading progress.",
      label: "Books",
      accent: "books",
      width: 1600,
      height: 1000,
      mobileWidth: 645,
      mobileHeight: 1398,
    },
    {
      src: "/assets/product/screenshots/calendar.webp",
      darkSrc: "/assets/product/screenshots/calendar-dark.webp",
      mobileSrc: "/assets/product/screenshots/calendar-mobile.webp",
      mobileDarkSrc: "/assets/product/screenshots/calendar-mobile-dark.webp",
      alt: "Quark Calendar in week view displaying color-coded shared household events for five family members and whole-household activities.",
      caption:
        "Calendar — one shared household schedule with day, week, month, and upcoming views.",
      label: "Calendar",
      accent: "calendar",
      width: 1600,
      height: 1000,
      mobileWidth: 645,
      mobileHeight: 1398,
    },
    {
      src: "/assets/product/screenshots/music.webp",
      darkSrc: "/assets/product/screenshots/music-dark.webp",
      mobileSrc: "/assets/product/screenshots/music-mobile.webp",
      mobileDarkSrc: "/assets/product/screenshots/music-mobile-dark.webp",
      alt: "Quark Music songs view listing Claude Debussy's Clair de Lune and Ludwig van Beethoven's Moonlight Sonata with track durations and tabs for Songs, Albums, Artists, Genres, and Playlists.",
      caption:
        "Music — stream your own audio library across devices with albums, artists, and playlists.",
      label: "Music",
      accent: "music",
      width: 1600,
      height: 1000,
      mobileWidth: 645,
      mobileHeight: 1398,
    },
  ] as readonly AppSlide[],
} as const;

export const features = {
  eyebrow: "03 — In the app",
  heading: "What you get",
  lede: "The apps that run on your Quark, against the files on your own drive.",
  items: [
    {
      name: "Files",
      illustration: "files",
      screenshot: {
        src: "/assets/product/screenshots/files-mobile.webp",
        alt: "Quark Files on mobile showing personal household folders for Books, Documents, Music, Photos, and Spreadsheets.",
        width: 645,
        height: 1398,
      },
      body:
        "Browse, upload, and organize everything on the drive from any device on the " +
        "network. Drag a folder in from your laptop, pull it down on your phone.",
    },
    {
      name: "Photos",
      illustration: "photos",
      screenshot: {
        src: "/assets/product/screenshots/photos-mobile.webp",
        alt: "Quark Photos on mobile showing a full-resolution photo grid grouped by date.",
        width: 645,
        height: 1398,
      },
      body:
        "Albums, favorites, and full-resolution originals on your own drive — not a " +
        "compressed copy someone else keeps. Upload the photos you pick, from your phone or a browser.",
    },
    {
      name: "Documents",
      illustration: "docs",
      screenshot: {
        src: "/assets/product/screenshots/docs-mobile.webp",
        alt: "Quark Docs on mobile showing the Summer Road Trip Plan document with formatting controls.",
        width: 645,
        height: 1398,
      },
      body:
        "Write and edit documents in the browser. The file sits on your drive the whole " +
        "time, so there is nothing to export when you want it back.",
    },
    {
      name: "Spreadsheets",
      illustration: "sheets",
      screenshot: {
        src: "/assets/product/screenshots/sheets-mobile.webp",
        alt: "Quark Sheets on mobile showing the Household Budget 2026 spreadsheet grid and formula bar.",
        width: 645,
        height: 1398,
      },
      body:
        "Create and edit budgets, inventories, and anything else you track. The files stay " +
        "on your Quark, and no outside account is required.",
    },
    {
      name: "Books",
      illustration: "books",
      screenshot: {
        src: "/assets/product/screenshots/books-mobile.webp",
        alt: "Quark Books on mobile showing EPUB book covers in a library grid.",
        width: 645,
        height: 1398,
      },
      body:
        "Read your e-books, PDFs, and comics, and listen to your audiobooks, from any folder " +
        "or drive on your Quark. It keeps your place in each one.",
    },
    {
      name: "Vault",
      illustration: "vault",
      screenshot: {
        src: "/assets/product/screenshots/vault-mobile.webp",
        alt: "Quark Vault on mobile showing the private per-account vault unlock screen.",
        width: 645,
        height: 1398,
      },
      body:
        "A password manager on your Quark. Every account has its own vault, opened with " +
        "the password you sign in with, and no one else can open it in Quark, not even an admin.",
    },
    {
      name: "Accounts and sharing",
      screenshot: {
        src: "/assets/product/screenshots/users-mobile.webp",
        alt: "Quark People settings on mobile listing household member accounts.",
        width: 645,
        height: 1398,
      },
      body:
        "Everyone in the house gets their own account and a space that is private from the " +
        "other members. Share a folder with a person or the whole household. Admins can " +
        "open files on the Quark, but not another person's vault or a chat they are not in.",
    },
    {
      name: "Remote access",
      screenshot: {
        src: "/assets/product/screenshots/network-mobile.webp",
        alt: "Quark Network settings on mobile with the opt-in remote access controls.",
        width: 645,
        height: 1398,
      },
      body:
        "Use the iPhone and Android apps to reach your Quark away from home. It stays off " +
        "until an admin turns it on in Settings → Network. Browsers still work only on your " +
        "home WiFi, and your files are not copied to us.",
    },
    {
      name: "Search",
      screenshot: {
        src: "/assets/product/screenshots/search-mobile.webp",
        alt: "Quark Search on mobile showing instant matching files across the drive.",
        width: 645,
        height: 1398,
      },
      body:
        "Find files by name. In documents, spreadsheets, and presentations, you can also " +
        "search what is written inside them.",
    },
    {
      name: "Trash",
      screenshot: {
        src: "/assets/product/screenshots/trash-mobile.webp",
        alt: "Quark Trash on mobile where deleted files can be restored for 30 days.",
        width: 645,
        height: 1398,
      },
      body:
        "Deleting something puts it in Trash for 30 days before Quark removes it for good. " +
        "Until then, you can put it back.",
    },
    {
      name: "Video and audio",
      screenshot: {
        src: "/assets/product/screenshots/music-mobile.webp",
        alt: "Quark Music on mobile listing audio tracks with durations and library tabs.",
        width: 645,
        height: 1398,
      },
      body:
        "Play what is on the drive in the browser. Trim a clip, save a still frame, or " +
        "rewrap a video in another container, like MKV to MP4, without re-encoding it.",
    },
    {
      name: "Apps for your phone",
      screenshot: {
        src: "/assets/product/screenshots/photos-mobile.webp",
        alt: "Quark mobile app showing the Photos library on a phone screen.",
        width: 645,
        height: 1398,
      },
      body:
        "iPhone and Android apps that find your Quark on your WiFi, so there is no address " +
        `to type. As of ${factsAsOf}, the apps are in testing.`,
    },
    {
      name: "System",
      screenshot: {
        src: "/assets/product/screenshots/system-mobile.webp",
        alt: "Quark System Health on mobile showing CPU, memory, disk usage, and temperature.",
        width: 645,
        height: 1398,
      },
      body:
        "See how much space is left, which drives are attached, and what the Quark is busy " +
        "with, without reading a log file.",
    },
    /* Chat and Calendar are on by default and have no Beta marker in Quark v0.56.2. */
    {
      name: "Chat",
      screenshot: {
        src: "/assets/product/screenshots/chat-mobile.webp",
        alt: "Quark Chat on mobile showing encrypted household messaging.",
        width: 645,
        height: 1398,
      },
      body:
        "Messaging for your household, end-to-end encrypted. The Quark stores messages it " +
        "cannot read. Take someone's access away and the channel's key is replaced.",
    },
    {
      name: "Calendar",
      screenshot: {
        src: "/assets/product/screenshots/calendar-mobile.webp",
        alt: "Quark Calendar on mobile showing color-coded shared household events.",
        width: 645,
        height: 1398,
      },
      body:
        "One calendar the whole household shares, on your own hardware. Day, week and month " +
        "views, repeating events, and reminders that show up in the app.",
    },
  ] as readonly Feature[],
} as const;

export const callToAction = {
  eyebrow: "04 — Own it",
  heading: "The cloud, in your home.",
  body:
    "Instead of renting storage in someone else's data center, you keep it at home. Add a " +
    "drive, replace it with a larger one, or take it out. The hardware and the data are yours.",
  /**
   * Deliberately not GitHub: like the hero's primary button, this is a
   * sign-up for a non-technical reader, and the repo is not where they start.
   * The masthead's "Source" link is the intentional GitHub entry point.
   */
  action: { label: "Join the waitlist", href: "/signup" } as Link,
} as const;

/**
 * Same Mailchimp list as autobutler.org's homepage — one list, more places to
 * join it. Unlike autobutler.org, this form does not load Mailchimp's remote
 * CSS/JS bundle: it's a plain HTML form post, styled locally with our own
 * tokens. Mailchimp still validates and processes the submission server-side
 * without the client-side script.
 */
export const newsletter = {
  heading: "Want updates?",
  body: "Leave your email and we will write when there is news about Quark.",
  emailLabel: "Email address",
  poweredBy: "Powered by Mailchimp",
  action:
    "https://autobutler.us5.list-manage.com/subscribe/post?u=83e0cf2d6edd852308ba6671f&id=a3382ba074&f_id=00a0c2e1f0",
  honeypotName: "b_83e0cf2d6edd852308ba6671f_a3382ba074",
  submitLabel: "Subscribe",
} as const;

export interface HelpLink {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly external?: boolean;
}

export const support = {
  heading: "Support",
  helpHeading: "Need help?",
  helpIntro: "Check our documentation first — most questions are answered there.",
  /**
   * Ordered as a support funnel: set it up, move your data in, fix a problem,
   * then ask a human. Exactly one entry points at GitHub — a second one only
   * split the same destination across two cards.
   */
  helpLinks: [
    {
      title: "Getting Started",
      description: "Set up your Quark for the first time",
      href: "/docs/start/getting-started",
    },
    {
      title: "Moving from Google",
      description: "Bring your photos and files over with Google Takeout",
      href: "/docs/files/google-takeout",
    },
    {
      title: "Troubleshooting",
      description: "Common issues and how to fix them",
      href: "/docs/help",
    },
    {
      title: "GitHub Issues",
      description: "Ask questions and report problems",
      href: `${repoUrl}/issues`,
      external: true,
    },
  ] as readonly HelpLink[],
  reportHeading: "Report an issue",
  reportIntroPrefix: "Found a bug? Send it to our GitHub issue tracker. For a feature request, use",
  featureRequestLink: {
    label: "the feature request form",
    href: `${repoUrl}/issues/new?template=feature.yaml`,
  } as Link,
  reportIntroSuffix: ".",
  githubIssuesUrl: `${repoUrl}/issues/new`,
  form: {
    titleLabel: "Bug title *",
    titlePlaceholder: "A short description of the problem",
    componentLabel: "Where did it happen?",
    componentOptions: [
      "N/A",
      "Files",
      "Photos",
      "Calendar",
      "Docs",
      "Sheets",
      "Slides",
      "Books",
      "Chat",
      "Vault",
      "Trash",
      "System",
      "Users",
      "Settings",
      "Remote access",
      "Phone app",
      "General UI",
      "Server",
    ] as readonly string[],
    whatHappenedLabel: "What happened? *",
    whatHappenedPlaceholder: "Describe what happened and what you expected instead",
    browsersLabel: "Browsers",
    browserOptions: ["Firefox", "Chrome", "Safari", "Microsoft Edge", "Other"] as readonly string[],
    urlLabel: "Page address",
    urlPlaceholder: "The address of the page where it happened",
    logsLabel: "Error messages or logs",
    logsPlaceholder: "Paste any error messages or logs here",
    submitLabel: "Open GitHub Issue",
  },
} as const;

export const signup = {
  heading: "Sign up for early access",
  intro:
    `As of ${factsAsOf}, we plan to open Quark to friends and family in early 2027. ` +
    "Join the email list and we'll let you know when early access begins.",
  launch: {
    badge: "Friends & family — early 2027",
    body: "Join the waitlist for Quark. At-cost friends-and-family first; public when it's ready.",
  },
} as const;

/** A block of `/about` prose: a heading, a paragraph, and an optional link after it. */
export interface AboutItem {
  readonly name: string;
  readonly body: string;
  readonly link?: Link;
}

/** One row of the `/about` key facts. With `href`, the value is a link. */
export interface AboutFact extends Fact {
  readonly href?: string;
}

/** A feature's landing-page text plus what it means for the household, so the two pages can't disagree. */
const featureWithOutcome = (name: string, outcome: string): AboutItem => {
  const feature = features.items.find((item) => item.name === name);
  if (!feature) throw new Error(`No feature named "${name}" in features.items`);
  return { name, body: `${feature.body} ${outcome}` };
};

const supportEmail = "support@autobutler.org";

/**
 * The product's About page. The company's own story lives at
 * autobutler.org/about; this page links there instead of repeating it.
 */
export const about = {
  heading: "About Quark",
  definition:
    "Quark is a home personal cloud that stores photos, files, and documents on hardware you own, " +
    "for households who do not want to rent that from a subscription provider.",
  does: {
    eyebrow: "01 — The product",
    heading: "What Quark does",
    items: [
      featureWithOutcome("Files", "Everyone in the house can find things in one place."),
      featureWithOutcome("Photos", "Your originals stay with you, at full quality."),
      featureWithOutcome("Documents", "You can write a letter without an outside account."),
      featureWithOutcome("Spreadsheets", "The household budget stays on your own hardware."),
      featureWithOutcome(
        "Vault",
        "You have one safe place for the passwords you would otherwise reuse."
      ),
      featureWithOutcome("Accounts and sharing", "You share what you choose to share."),
      featureWithOutcome("Remote access", "You can look something up while you are out."),
      featureWithOutcome("System", "You can see a drive filling up before it is full."),
    ] as readonly AboutItem[],
  },
  different: {
    eyebrow: "02 — The difference",
    heading: "What makes Quark different",
    items: [
      {
        name: "You buy it once",
        body: "There is no subscription. You buy the hardware, and it is yours to keep using.",
      },
      {
        name: "Your files stay in the house",
        body:
          "They sit on Quark's built-in storage or on a drive you plug in. Unplug the Quark and " +
          "they are off the network.",
      },
      {
        name: "No analytics and no tracking",
        body:
          "Quark has no analytics or tracking, and we don't receive your files. If an admin turns " +
          "on remote access, your Quark stays in touch with our service that connects your phones " +
          "to it.",
        link: { label: "What Quark contacts", href: "/docs/help/security-guide" },
      },
      {
        name: "The source is public",
        body: "All of the code is open source under the MIT-0 license, so anyone can inspect it.",
        link: { label: "Read the code", href: repoUrl },
      },
      {
        name: "No venture capital",
        body: "Customers fund the work, not investors. Customers are who we answer to.",
      },
    ] as readonly AboutItem[],
  },
  audience: {
    eyebrow: "03 — The people",
    heading: "Who uses Quark",
    intro: "Quark is not on general sale yet, so this is who we are building it for.",
    items: [
      "Households who want to replace a rented photo and file account with a box on the home network.",
      "People setting this up for parents who will not maintain a storage server themselves.",
      "Anyone who wants documents and a password vault on hardware they can walk over to.",
    ] as readonly string[],
  },
  team: {
    eyebrow: "04 — The makers",
    heading: "The team behind Quark",
    body:
      "We are AutoButler, founded by Brandon Apol and James Orson. Quark began as a way for " +
      "Brandon's parents to keep their data private without a complicated storage project or " +
      "another subscription.",
    links: [
      { label: "More about AutoButler", href: `${orgSiteUrl}/about` },
      { label: "Brandon on GitHub", href: "https://github.com/brandonapol" },
    ] as readonly Link[],
  },
  works: {
    eyebrow: "05 — Setup and help",
    heading: "How Quark works",
    /** The same three steps as the landing page. */
    steps: howItWorks.steps,
    helpHeading: "Getting help",
    helpBody: "Start with the docs. If you are still stuck, ask us.",
    helpLinks: [
      { label: "Read the docs", href: "/docs" },
      { label: "Support page", href: "/support" },
      { label: "GitHub issues", href: `${repoUrl}/issues` },
      { label: supportEmail, href: `mailto:${supportEmail}` },
    ] as readonly Link[],
    availabilityHeading: "Getting a Quark",
    availabilityBody: signup.intro,
    availabilityLink: { label: signup.heading, href: "/signup" } as Link,
  },
  facts: {
    eyebrow: "06 — At a glance",
    heading: "Key facts",
    rows: [
      { label: "Product name", value: "Quark" },
      { label: "Maker", value: "AutoButler", href: orgSiteUrl },
      { label: "Type", value: "Self-hosted personal cloud (hardware and software)" },
      { label: "Founders", value: "Brandon Apol, James Orson" },
      { label: "Website", value: "quark.autobutler.org", href: "https://quark.autobutler.org" },
      {
        label: "Core offering",
        value: "Home cloud for files, photos, documents, spreadsheets, and passwords",
      },
      { label: "Pricing", value: "Hardware purchased once. No subscription." },
      { label: "Contract terms", value: "None" },
      { label: "License", value: "MIT-0", href: `${repoUrl}/blob/main/LICENSE` },
      { label: "Source", value: "github.com/autobutler-org/quark", href: repoUrl },
      { label: "Contact", value: supportEmail, href: `mailto:${supportEmail}` },
      { label: "Availability", value: signup.launch.badge, href: "/signup" },
      { label: "Alternative to", value: "Subscription cloud storage" },
    ] as readonly AboutFact[],
  },
  faq: {
    eyebrow: "07 — Questions",
    heading: "Frequently asked questions",
    items: [
      {
        name: "What is Quark?",
        body:
          "A small box that plugs into your router and gives your household its own cloud. You " +
          "open it in an app or a web browser.",
      },
      {
        name: "Do I need a subscription?",
        body: "No. You buy the hardware once.",
      },
      {
        name: "Where do my files live?",
        body:
          "In your home, on Quark's built-in storage or a USB drive you plug in. They are ordinary " +
          "files in ordinary folders.",
      },
      {
        name: "What hardware do I need?",
        body:
          "The Quark, a free ethernet port on your router, and a phone or computer. A USB drive is " +
          "optional, for more room or for backups.",
        link: { label: "Getting Started", href: "/docs/start/getting-started" },
      },
      {
        name: "Is it open source?",
        body: "Yes, under the MIT-0 license.",
        link: { label: "See the source on GitHub", href: repoUrl },
      },
      {
        name: "Does Quark back up my phone photos automatically?",
        body:
          "Not unless you turn it on. Phone backup is a setting in the iPhone and Android apps, " +
          "and it starts switched off. You can also pick photos and upload them yourself.",
      },
      {
        name: "What happens to my Quark if AutoButler goes away?",
        body:
          "Your files stay on your storage, and Quark keeps working at home. Remote access depends " +
          "on a server we run, so it would stop.",
        link: {
          label: "If AutoButler Disappears",
          href: "/docs/help/if-autobutler-disappears",
        },
      },
      {
        name: "How do I get one?",
        body: signup.launch.body,
        link: { label: signup.heading, href: "/signup" },
      },
      {
        name: "Who builds it?",
        body: "AutoButler, the company Brandon Apol and James Orson founded.",
        link: { label: "About the company", href: `${orgSiteUrl}/about` },
      },
    ] as readonly AboutItem[],
  },
} as const;

export const docsIndex = {
  heading: "Documentation",
  lede: "Everything you need to set up, use, and understand Quark.",
  searchLabel: "Search the docs",
  searchPlaceholder: "Search titles and page text",
  clearLabel: "Clear search",
  resultsHeading: "Results",
  noResults: "No docs match that search.",
  /**
   * A function rather than a string so the plural stays in this file with the
   * rest of the copy instead of being assembled in the template.
   */
  resultCount: (count: number): string => (count === 1 ? "1 doc matches" : `${count} docs match`),
} as const;

/** Labels in the docs sidebar on every doc page. */
export const docsNavLabels = {
  all: "All docs",
  /** The button that opens the sidebar as a drawer on narrow screens. */
  menu: "Docs menu",
} as const;

/** Shown by the root `error.vue` for any thrown error, including a missing doc. */
export const errorPage = {
  notFoundHeading: "Page not found",
  notFoundBody: "There's nothing at this address. It may have moved, or the link may be wrong.",
  errorHeading: "Something went wrong",
  errorBody: "This page failed to load. Try again, or head somewhere else.",
  links: [
    { label: "Home", href: "/" },
    { label: "Documentation", href: "/docs" },
  ] as readonly Link[],
} as const;

export const footer = {
  note: "Quark is built by AutoButler. MIT-0 licensed.",
  /** Fine print for the case renders in `shellGallery`, kept low on the page. */
  renderNote: "Case pictures are concept renders. The designs are not final.",
  links: [
    { label: "Docs", href: "/docs" },
    { label: "Support", href: "/support" },
    { label: "Privacy", href: "/privacy" },
    { label: "About", href: "/about" },
    { label: "GitHub", href: repoUrl },
    { label: "Contributing", href: `${repoUrl}/blob/main/CONTRIBUTING.md` },
    { label: "autobutler.org", href: orgSiteUrl },
  ] as readonly Link[],
} as const;
