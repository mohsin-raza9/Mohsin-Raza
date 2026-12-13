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
    /*
     * Checked on 13 Dec 2026 against Mohsin's five commits in github.com/mohsin-raza9/fitcalculato (canonical
     * URLs on the pages, the sitemap address of the Zone 2 calculator, the move under /calculators, the VO2 max
     * guide and its images, the FAQ and category fixes) and against the live site, which loads. No ranking,
     * traffic or indexing figure is on record, so none is shown.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I worked on SEO for", faint: "a fitness calculator website." },
      fromTo: { from: "a search for a Zone 2 or VO2 max calculator", to: "A calculator with its guide on one page" },
      pictureAlt: "Illustration of a heart rate zones chart above a VO2 max meter",
      steps: [
        { title: "Set canonical URLs", text: "I set canonical URLs across the pages and corrected the sitemap entry for the Zone 2 calculator." },
        { title: "Group the calculators", text: "I moved the calculators under their own /calculators route." },
        { title: "Build out the guide", text: "I built out the long-form guide and images under the VO2 max calculator." },
        { title: "Fix the FAQ and categories", text: "I fixed the FAQ and category pages." },
      ],
      results: [
        { label: "Canonical URLs", text: "The site’s pages carry canonical URLs, and the sitemap lists the Zone 2 calculator under the address its page uses." },
        { label: "A longer VO2 max guide", text: "The VO2 max calculator now has a long-form guide with images beside it." },
        { label: "Calculators in one place", text: "Both calculators sit under their own /calculators route." },
      ],
      lesson: {
        text: "A sitemap is only as good as the addresses in it.",
        faint: "The Zone 2 calculator was listed under a different address than its page, until I corrected it.",
      },
    },
  },
  "tax-calculator": {
    kind: "Team",
    title: "How I rebuilt a Pakistan salary and tax calculator.",
    problem: "Working out take-home pay means applying each year’s tax bands by hand.",
    solution: "I rebuilt the calculator as single-year and multi-year versions and added unit tests for the tax engine.",
    highlight: { value: "Multi-year calculator", label: "Single-year and multi-year versions, unit tested" },
    /*
     * Checked on 13 Dec 2026 against Mohsin's own commits in github.com/mohsin-raza9/TaxCaclculator: the new
     * calculator screen as single-year and multi-year versions, the multi-year page and its FAQ, the income tax
     * fix, the tax engine extended to seven fiscal years (2020–21 to 2026–27, one rate table each) and the unit
     * tests for the engine and the number formatting.
     *
     * Left out on purpose: the charts, the PDF report, shareable links, offline mode and the Cloudflare
     * deployment. Those arrived in commits authored by someone else, so the page does not call them Mohsin's.
     * Recharts is dropped from this page's stack for the same reason (his commits do not use it).
     * The site findtaxcalculator.com is live and runs this app, but it is not linked here: marking the project
     * Live changes the Work page's numbers, so that is Mohsin's call.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I rebuilt a Pakistan", faint: "salary and tax calculator." },
      fromTo: { from: "working out take-home pay by hand", to: "A calculator for one year or several" },
      pictureAlt: "Illustration of a calculator beside a tax versus take-home donut chart",
      steps: [
        { title: "Redesign the calculator", text: "I rebuilt the calculator screen in a new design, as a single-year and a multi-year version." },
        { title: "Add the multi-year page", text: "I added the multi-year calculator page with its own FAQ." },
        { title: "Fix the tax calculation", text: "I fixed the income tax calculation and extended it to seven fiscal years, from 2020–21 to 2026–27." },
        { title: "Test the engine", text: "I added unit tests for the tax engine and for the number formatting." },
      ],
      results: [
        { value: "7", label: "Fiscal years", text: "Each year from 2020–21 to 2026–27 is taxed with its own rates." },
        { value: "2", label: "Calculators", text: "One for a single salary over a year, one for a raise or a new job part-way through." },
        { value: "Tested", label: "Tax engine", text: "Unit tests check each year’s tax bands and the way numbers are formatted." },
      ],
      stack: ["Next.js", "React", "TypeScript"],
      lesson: {
        text: "Money rules deserve tests.",
        faint: "Seven fiscal years, each with its own rates, are easier to trust when every year has a test.",
      },
    },
  },
  appna: {
    kind: "Team",
    title: "How I built the sign-in system for a members app.",
    problem: "An organisation needs one place for its members, and only the right people should get in.",
    solution: "I built the back-end sign-in, with email verification and password reset.",
    highlight: { value: "Secure sign-in", label: "Registration, login, refresh tokens and logout" },
    /*
     * Checked on 13 Dec 2026 against Mohsin's "Add authentication functionalities" commit in
     * github.com/mohsin-raza9/APPNA: the register, login, refresh, logout, verify-email, reset-password,
     * change-password and account-status endpoints, JWT access and refresh tokens, the token blacklist that
     * the signed-in check reads, and the Resend emails. The member, committee and meeting features and the
     * dashboard are the team's and are said to be so on the page. No organisation or client is named: none
     * is on record.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I built the sign-in", faint: "system for a members app." },
      fromTo: { from: "a members app that needs to know who is who", to: "Sign-in, email checks and a real logout" },
      pictureAlt: "Illustration of a members list above a sign-in field with a padlock",
      steps: [
        { title: "Build the sign-in", text: "I built the sign-in system on the FastAPI side: registration, login, refresh tokens and logout." },
        { title: "Add the email flows", text: "I added email verification, password reset and change password, with emails sent from the back end." },
        { title: "Block reused sessions", text: "I added a token blacklist so a logged-out session cannot be reused, and account status checks." },
      ],
      results: [
        { label: "Sign-in endpoints", text: "Registration, login, token refresh and logout, with account status checks." },
        { label: "Email flows", text: "Verification and password-reset emails are sent from the back end with Resend." },
        { label: "Logged out means logged out", text: "Logout stores both tokens in a blacklist, and requests that need a signed-in user check it." },
        { label: "Alongside the team", text: "The member, committee and meeting features and the dashboard were built by the rest of the team." },
      ],
      lesson: {
        text: "Signing out has to mean something.",
        faint: "A token blacklist makes sure a logged-out session cannot be used again.",
      },
    },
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
    title: "How I started the front end for an anime subtitle library.",
    problem: "Subtitles are easier to find when they are filed by show, season and episode.",
    solution: "I started the front end and built the sidebar, responsive layout and admin panel.",
    highlight: { value: "Admin panel", label: "For adding shows and news" },
    /*
     * Checked on 13 Dec 2026 against Mohsin's commits in github.com/mohsin-raza9/MugiSub ("Frontend - Start",
     * "Admin panel", "Sidebar + Responsive"). The card title said "built the front end"; it now says "started",
     * because the repository shows the rest of the front end, the accounts and the database layer were written
     * by the team. The page says so and names no teammate.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I started the front end for", faint: "an anime subtitle library." },
      fromTo: { from: "subtitles that are hard to find", to: "A library filed by show, season and episode" },
      pictureAlt: "Illustration of a video player with episode buttons and a subtitle file",
      steps: [
        { title: "Start the front end", text: "I started the front end of the site, including the news block, the search box and the sign-in box." },
        { title: "Build the sidebar", text: "I built the sidebar and made the layout responsive." },
        { title: "Build the admin panel", text: "I built the admin panel, with forms for adding shows and news." },
      ],
      results: [
        { label: "An admin panel", text: "Forms for adding shows and for adding news." },
        { label: "A layout that adapts", text: "A sidebar and page layout that adjust to smaller screens." },
        { label: "Built together", text: "Accounts and the database layer were built together in the same repository." },
      ],
      lesson: {
        text: "A catalogue needs a way to grow.",
        faint: "The admin panel gives the team forms for adding shows and news.",
      },
    },
  },
  gameverse: {
    title: "How I built the home page for a game hub.",
    problem: "A big game library is slow to browse; players want something to play in a few taps.",
    solution: "I built the home page sections, from featured picks to continue playing.",
    highlight: { value: "Continue playing", label: "Featured, top pick, action and racing sections" },
    /*
     * Checked on 13 Dec 2026 against the code in github.com/mohsin-raza9/GameVerse. What exists is the home page
     * (continue playing, top picks, featured, action, racing, a category grid, a header, a sidebar and a bottom
     * bar for small screens) built from one typed data file of sample games. Playing a game, search and sign-in
     * are not built, so the page does not mention them as features and says where the project stands. The card
     * title said "a browser game hub that works on phones"; it now says what was built. The repository's
     * author is Mohsin alone, but who the project was for is not on record, so no kind is set.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I built the home page for", faint: "a game hub." },
      fromTo: { from: "a big game library to browse", to: "A home page that surfaces games quickly" },
      pictureAlt: "Illustration of a game controller in front of three game cards",
      steps: [
        { title: "Build the home sections", text: "I built home sections for featured, top pick, action and racing games, plus continue playing." },
        { title: "Add the navigation", text: "I added the header, sidebar and mobile navigation." },
        { title: "Keep the data in one file", text: "I kept the game data in one typed file, so adding a game is one entry." },
      ],
      results: [
        { label: "A full home page", text: "Continue playing, top picks, featured, action and racing sections, and a category grid." },
        { label: "Navigation for phones", text: "A header and sidebar, and a bottom navigation bar on small screens." },
        { label: "Where it stands", text: "The home page is built with sample games. Playing a game, search and sign-in are not built yet." },
      ],
      lesson: {
        text: "Keep content out of the components.",
        faint: "With every game in one typed file, adding a game is one entry, not new markup.",
      },
    },
  },
  "python-tools": {
    kind: "Internship",
    title: "How I built three desktop tools during a Python internship.",
    problem: "The Oasis Infobyte internship asked for working tools with a real interface.",
    solution: "I built a BMI tracker with SQLite history, a password generator and a chat app.",
    highlight: { value: "Three desktop tools", label: "Tkinter interfaces, SQLite storage and a socket chat" },
    /*
     * Checked on 13 Dec 2026 against the three tasks in github.com/mohsin-raza9/OIBSIP (the READMEs, and the code
     * for PBKDF2, `secrets`, SQLite, Matplotlib and sockets). The repository also has five screenshots of the
     * password generator; none is used here because the page has no gallery and one tool would stand for three.
     * No internship dates are on record.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I built three desktop tools", faint: "during a Python internship." },
      fromTo: { from: "an internship brief for working tools", to: "Three desktop tools with real interfaces" },
      pictureAlt: "Illustration of a history chart, a password field and a chat bubble",
      steps: [
        { title: "BMI calculator", text: "I built a BMI calculator with input checks, multiple users, SQLite history and trend charts." },
        { title: "Password generator", text: "I built a password generator with strength options, clipboard copy and history." },
        { title: "Chat application", text: "I built a client and server chat app using sockets, with separate rooms and saved messages." },
      ],
      results: [
        { value: "3", label: "Desktop tools", text: "A BMI tracker, a password generator and a chat app, each with a Tkinter window." },
        { value: "SQLite", label: "Saved data", text: "BMI history and chat messages are stored in SQLite." },
        { value: "Hashed", label: "Chat passwords", text: "The chat app stores passwords as salted PBKDF2 hashes, never as plain text." },
      ],
      lesson: {
        text: "Decide what a program should remember.",
        faint: "The BMI tracker saves its history in SQLite. The password generator keeps its last five passwords for the session only.",
      },
    },
  },
  telemetry: {
    title: "How I turned two device data formats into one.",
    problem: "Two kinds of devices sent the same readings in different shapes.",
    solution: "I wrote a converter for each, both producing the same output, and tested them.",
    highlight: { value: "Unified data format", label: "Times in milliseconds, locations split into parts" },
    /*
     * Checked on 13 Dec 2026 against github.com/mohsin-raza9/Standardizing-Telemetry-Data (one script, three
     * sample files) and by running its three unit tests, which pass. The sample data is a laser cutter's
     * readings; the page does not say where the task came from, because the repository has no README and no
     * kind is on record.
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I turned two device data", faint: "formats into one." },
      fromTo: { from: "readings that arrive in two shapes", to: "One shape that both converters produce" },
      pictureAlt: "Illustration of two device data cards merging into one clean shape",
      steps: [
        { title: "One converter per format", text: "I wrote one converter for each source format, both producing the same output." },
        { title: "Times and locations", text: "I converted ISO 8601 times to milliseconds and split location strings into parts." },
        { title: "Test the output", text: "I wrote unit tests that compare the output with the expected result." },
      ],
      results: [
        { value: "2", label: "Formats in", text: "One flat record with a location path, and one with nested device details and an ISO 8601 time." },
        { value: "1", label: "Format out", text: "Both become the same record, with the time in milliseconds and the location in five parts." },
        { value: "3", label: "Unit tests", text: "A sanity check and one test for each format, all compared with the same expected result." },
      ],
      lesson: {
        text: "One expected result proves two formats agree.",
        faint: "Both converters are tested against the same answer, so any difference shows up as a failing test.",
      },
    },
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
    /*
     * Every sentence below comes from this project's entry in data/projects.ts. There is no public repository,
     * and the Streamlit demo did not start on 11 Dec 2026, so there are no buttons. No dataset, accuracy figure
     * or price is stated (the "245k" in the illustration is only a drawing).
     *
     * DRAFT, for Mohsin to confirm or rewrite: `fromTo`, the step titles and the lesson.
     */
    detail: {
      heading: { text: "How I created a property", faint: "price prediction model." },
      fromTo: { from: "asking around for a first price", to: "An estimate from a trained model" },
      pictureAlt: "Illustration of houses with a rising arrow and an estimate card",
      steps: [
        { title: "Train the model", text: "I trained a regression model with scikit-learn." },
        { title: "Build the form", text: "I built a Streamlit form that sends the inputs to the model and shows the estimate." },
      ],
      results: [
        { label: "A trained model", text: "A regression model estimates a price from a property’s details." },
        { label: "A form in the browser", text: "A Streamlit form sends the inputs to the model and shows the estimate." },
        { label: "Part of a series", text: "One of my 100 Machine Learning projects." },
      ],
      lesson: {
        text: "A first estimate is a starting point.",
        faint: "A model trained on past data gives a number to begin with, not a final price.",
      },
    },
  },
};

