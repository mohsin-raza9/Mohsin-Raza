/**
 * The written part of every case study, kept apart from data/case-studies.ts so that data/work.ts
 * can later read which projects have a page without importing the case studies (which import it).
 *
 * To add a case study for a project in data/projects.ts:
 *   1. add an entry below with the same slug (this puts a card on /case-studies), then
 *   2. add a `detail` block to it (this gives it a page at /case-studies/<slug>).
 * Nothing else is needed: the card, the page, the filters, the static routes and the previous and
 * next links are all worked out from this list. The project's picture is its illustration
 * (data/projects.ts `art`) until the project has an `image`.
 *
 * Nothing here is made up. A field that is not confirmed is left out, and the page leaves out the
 * part of the layout that would have shown it.
 */

/** Who the project was for. Only set where it is written down; a missing kind is shown as nothing, never guessed. */
export type CaseStudyKind = "Freelance" | "Personal" | "Team" | "Research" | "Concept" | "Internship";

/** The big line on a card. Not a business result: a short fact about what the project does. */
export interface CaseStudyHighlight {
  /** A short phrase, for example "Admin panel". */
  value: string;
  /** One line that says more about it. */
  label: string;
}

/** One numbered step of "What I did". The title is a short label; the text is a recorded sentence. */
export interface CaseStudyStep {
  title: string;
  text: string;
}

/**
 * One result. With a `value` it is a callout (a number or a short word, large, with the label under
 * it); without one it is a plain row (a bold label and its text). Only verified numbers belong in
 * `value`: where there are none, use the label and text and say what exists, not how well it did.
 */
export interface CaseStudyResult {
  /** A measured number or a short word, shown large. Leave out unless it is verified. */
  value?: string;
  label: string;
  text?: string;
}

/**
 * What the page /case-studies/<slug> shows beyond the card. The breadcrumb, the badges (type,
 * kind, status), the picture, the buttons, the stack, the call to action and the previous / next
 * links are all worked out from the project itself, so they are not repeated here.
 */
export interface CaseStudyDetail {
  /** The large heading, black then grey. Together the two parts must read as the entry's `title`. */
  heading?: { text: string; faint?: string };
  /** "From <from> → <to>", under the heading. `from` reads after the word "From", so it starts in lower case; `to` is set in a black pill. */
  fromTo: { from: string; to: string };
  /** What the picture shows, for screen readers. */
  pictureAlt: string;
  /** Mohsin's role on the project, only if he states one. A badge is shown only when this is set. */
  role?: string;
  /** Where the client or user is. A badge is shown only when this is set. */
  location?: string;
  /** A year ("2026") or a length of time ("6 weeks"). A badge is shown only when this is set. */
  period?: string;
  /**
   * The problem. `text` defaults to the project's recorded problem. `quote` is for a real client
   * quote only: when set, the text is shown in quotation marks with the name under it.
   */
  problem?: { text?: string; quote?: { by: string } };
  /** Heading of the steps. Defaults to "What I did". */
  stepsTitle?: string;
  /** One to six steps; three is usual. */
  steps: CaseStudyStep[];
  /** Left out when there is nothing verified to say. */
  results?: CaseStudyResult[];
  /** The takeaway, in Mohsin's words. The dark section is not shown without it. */
  lesson?: { text: string; faint?: string };
  /** Defaults to the project's technologies. */
  stack?: string[];
  /** Overrides the previous and next projects, which are otherwise the neighbours on the list. */
  neighbours?: { previous?: string; next?: string };
}

/** What is written about one project. */
export interface CaseStudyEntry {
  kind?: CaseStudyKind;
  /** The card's heading, written as the story of the project: "How I built ...". */
  title: string;
  /** The problem the project addresses, in one sentence. */
  problem: string;
  /** What was built and how it works, in one sentence. */
  solution: string;
  highlight: CaseStudyHighlight;
  /** The page's content. Without it the project has a card and no page. */
  detail?: CaseStudyDetail;
}

/**
 * What is written about each project, by slug, in the order the cards appear. A project is listed
 * on /case-studies as soon as it has an entry; it gets its own page at /case-studies/<slug> once
 * the entry also has a `detail` block.
 */
export const caseStudyEntries: Record<string, CaseStudyEntry> = {
  "fitness-calculator": {
    kind: "Team",
    title: "How I worked on SEO for a fitness calculator website.",
    problem: "People searching for a Zone 2 or VO2 max calculator want the tool and the explanation together.",
    solution: "I set canonical URLs, fixed the sitemap and built out the long-form guide.",
    highlight: { value: "Calculators with guides", label: "Canonical URLs, sitemap fix and long-form guides" },
  },
  "tax-calculator": {
    kind: "Team",
    title: "How I rebuilt a Pakistan salary and tax calculator.",
    problem: "Working out take-home pay means applying each year’s tax bands by hand.",
    solution: "I rebuilt the calculator as single-year and multi-year versions and added unit tests for the tax engine.",
    highlight: { value: "Multi-year calculator", label: "Single-year and multi-year versions, unit tested" },
  },
  appna: {
    kind: "Team",
    title: "How I built the sign-in system for a members app.",
    problem: "An organisation needs one place for its members, and only the right people should get in.",
    solution: "I built the back-end sign-in, with email verification and password reset.",
    highlight: { value: "Secure sign-in", label: "Registration, login, refresh tokens and logout" },
  },
  "transport-hub": {
    kind: "Team",
    title: "How our team built a transport platform with route maps.",
    problem: "A transport hub needs route maps, sign-in and the right dashboard for each kind of user.",
    solution: "We built it with Google Maps routes and secure sign-in, as a team Final Year Project.",
    highlight: { value: "Role-based dashboards", label: "Separate areas for users, drivers and admins" },
  },
  mugisub: {
    kind: "Team",
    title: "How I built the front end for an anime subtitle library.",
    problem: "Subtitles are easier to find when they are filed by show, season and episode.",
    solution: "I started the front end and built the sidebar, responsive layout and admin panel.",
    highlight: { value: "Admin panel", label: "For adding shows and news" },
  },
  gameverse: {
    title: "How I built a browser game hub that works on phones.",
    problem: "A big game library is slow to browse; players want something to play in a few taps.",
    solution: "I built the home page sections, from featured picks to continue playing.",
    highlight: { value: "Continue playing", label: "Featured, top pick, action and racing sections" },
  },
  "python-tools": {
    kind: "Internship",
    title: "How I built three desktop tools during a Python internship.",
    problem: "The Oasis Infobyte internship asked for working tools with a real interface.",
    solution: "I built a BMI tracker with SQLite history, a password generator and a chat app.",
    highlight: { value: "Three desktop tools", label: "Tkinter interfaces, SQLite storage and a socket chat" },
  },
  telemetry: {
    title: "How I turned two device data formats into one.",
    problem: "Two kinds of devices sent the same readings in different shapes.",
    solution: "I wrote a converter for each, both producing the same output, and tested them.",
    highlight: { value: "Unified data format", label: "Times in milliseconds, locations split into parts" },
  },
  "spam-detection": {
    title: "How I built an AI-powered spam detection application.",
    problem: "Spam and real mail can look alike at a glance.",
    solution: "I trained a scikit-learn classifier on prepared text data and put it behind a Streamlit app.",
    highlight: { value: "Automated classification", label: "scikit-learn model in a Streamlit app" },
    /*
     * The pilot page. Every sentence below comes from this project's entry in data/projects.ts
     * (its problem, its three build lines, its summary). Nothing is added that is not there:
     * no dataset, no accuracy figure, no dates. Role, place and period are left out because
     * none is on record, and so are the live and GitHub buttons: the demo is not running and
     * there is no repository address.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles, and the lesson. The lesson
     * is the one part that is opinion, so it is worded as a plain restatement of what was built
     * (a model behind an app) and must be replaced with his own words before the page is promoted.
     */
    detail: {
      heading: { text: "How I built an AI-powered", faint: "spam detection application." },
      fromTo: { from: "spam that looks like real mail", to: "A model that sorts it in a moment" },
      pictureAlt: "Illustration of envelopes passing a shield and being sorted into an Inbox and a Spam box",
      steps: [
        { title: "Prepare the data", text: "I prepared the text data with pandas." },
        { title: "Train the classifier", text: "I trained a classifier with scikit-learn." },
        { title: "Put it in an app", text: "I put the model behind a Streamlit app so it runs in the browser." },
      ],
      results: [
        { label: "Spam or real mail", text: "A trained scikit-learn classifier sorts a message into spam or real mail." },
        { label: "In the browser", text: "The model sits behind a Streamlit app, so it runs in the browser." },
      ],
      lesson: {
        text: "A model only helps once someone can use it.",
        faint: "Putting the classifier behind a simple app made it something you can try, not only train.",
      },
    },
  },
  "house-price": {
    kind: "Personal",
    title: "How I created a property price prediction model.",
    problem: "A first price estimate usually means asking around.",
    solution: "I trained a regression model and built a Streamlit form that sends the inputs to it and shows the estimate.",
    highlight: { value: "Price prediction", label: "Regression model with a Streamlit form" },
  },
};

