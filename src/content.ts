/**
 * All the words, people, offices, roles and articles on the site live in this file.
 * Adding a practice area, article or role here creates its page. The build stops if
 * vercel.json does not list the new address: run `npm run routes` to update it.
 */

import type { PhotoName } from './photos'

/** The weaves used in the partners' portraits. */
export type Draft = 'plain' | 'twill' | 'basket' | 'herringbone'
export type AreaSlug = 'strategy' | 'transactions' | 'capital-raising' | 'market-entry'
export type City = 'Mumbai' | 'Dubai' | 'New York'

export interface PracticeArea {
  slug: AreaSlug
  name: string
  photo: PhotoName
  summary: string
  headline: string
  intro: string
  callUs: string[]
  work: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  lead: string
}

export interface Engagement {
  title: string
  area: AreaSlug
  city: City
  client: string
  text: string
  photo: PhotoName
  outcome: { figure: string; label: string }
}

export interface Insight {
  slug: string
  title: string
  summary: string
  photo: PhotoName
  areas: AreaSlug[]
  author: string
  /** ISO date */
  date: string
  /** Paragraphs separated by a blank line. A line starting with "## " is a subheading. */
  body: string
}

export interface Person {
  slug: string
  name: string
  role: string
  city: City
  bio: string
}

export interface Office {
  city: City
  photo: PhotoName
  timeZone: string
  /** Local working hours, 24h, Monday to Friday. */
  opens: number
  closes: number
  summary: string
  text: string
}

export interface Role {
  slug: string
  title: string
  area: string
  city: City
  type: string
  summary: string
  doing: string[]
  bringing: string[]
}

export const site = {
  name: 'Heddle & Wray',
  builder: { name: 'Jeet Panchaal', url: 'https://jeet-panchaal-portfolio.web.app' },
  repo: 'https://github.com/jeet231-bit/heddle-and-wray',
  /** Used for canonical and share links when Vercel does not supply the address. */
  fallbackUrl: 'https://heddle-and-wray.vercel.app',
  /** .example is reserved and can never receive mail. */
  email: 'enquiries@heddleandwray.example',
  positioning: 'Advice for the decisions a company makes once.',
  intro:
    'We advise the owners and boards of mid-sized companies on strategy, transactions and raising capital, from Mumbai, Dubai and New York.',
}

/** Invented, and labelled as invented on the page. */
export const proof = [
  { figure: '21', label: 'years advising owners' },
  { figure: '140', label: 'mandates completed' },
  { figure: '$2.6bn', label: 'raised for clients' },
  { figure: '3', label: 'cities, one team' },
]

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'strategy',
    name: 'Strategy',
    photo: 'boardroom',
    summary: 'Working out what the company should do next, and what it should stop doing.',
    headline: 'Decide what the company is for, then fund only that.',
    intro:
      'Most mid-sized companies do not lack ideas. They have eleven priorities and enough cash for three. We help owners and boards choose, put numbers against the choice, and hold to it once the quarter gets difficult.',
    callUs: [
      'Two parts of the business are competing for the same money.',
      'The next generation is taking over and wants something different.',
      'Growth has slowed and nobody agrees on the reason.',
    ],
    work: [
      { title: 'Portfolio choices', text: 'Which divisions to grow, hold, fix or sell, judged on the cash each one returns.' },
      { title: 'Ownership and succession', text: 'Options for families and founders, set out plainly enough to discuss at one table.' },
      { title: 'Board plans', text: 'A three-year plan short enough for the board to remember, with the few measures that matter.' },
    ],
    steps: [
      { title: 'Listen', text: 'We speak to owners, managers and a handful of customers, separately. Two to three weeks.' },
      { title: 'Test', text: 'We build one model of the business and run each option through it. Four weeks.' },
      { title: 'Choose', text: 'One working day with the board, leaving with a decision and the reasons written down.' },
    ],
    lead: 'nandini-wray',
  },
  {
    slug: 'transactions',
    name: 'Transactions',
    photo: 'pen',
    summary: 'Buying, selling and merging companies, from first conversation to completion.',
    headline: 'Sell once, buy carefully, and know your price before they do.',
    intro:
      'An owner may sell one company in a lifetime. The buyer across the table has often done it twenty times. We close that gap by preparing early, running a disciplined process and staying in the room until the money has moved.',
    callUs: [
      'Someone has made an approach and you are not sure it is serious.',
      'You want to sell within two years and have not started preparing.',
      'A competitor is available and you have never bought a company.',
    ],
    work: [
      { title: 'Selling a company', text: 'Preparation, buyer list, negotiation and completion, with one partner responsible throughout.' },
      { title: 'Buying a company', text: 'Target search, valuation, diligence and a plan for the first hundred days.' },
      { title: 'Mergers and partial sales', text: 'Deals where you keep a stake, and need the agreement to protect it.' },
    ],
    steps: [
      { title: 'Prepare', text: 'We read the business as a buyer would and fix what can be fixed. Two to four months.' },
      { title: 'Approach', text: 'We speak to a short list of credible buyers, in confidence, on the same timetable.' },
      { title: 'Negotiate', text: 'Price matters. So do warranties, earn-outs and what happens to your people.' },
      { title: 'Complete', text: 'We coordinate lawyers, accountants and lenders until the funds arrive.' },
    ],
    lead: 'tobias-heddle',
  },
  {
    slug: 'capital-raising',
    name: 'Capital raising',
    photo: 'columns',
    summary: 'Equity, growth debt and the mix between them, on terms you can live with.',
    headline: 'Raise the money that suits the plan, not the money on offer.',
    intro:
      'Capital comes with a personality. Some of it wants a monthly report, some wants a board seat, and some wants to sell your company in five years. We help you see which is which before you sign.',
    callUs: [
      'Orders are growing faster than working capital.',
      'An investor has sent a term sheet and it runs to nine pages.',
      'Your bank is comfortable with the past but not with the plan.',
    ],
    work: [
      { title: 'Growth equity', text: 'Minority and majority rounds with funds, family offices and strategic investors.' },
      { title: 'Private credit and bank debt', text: 'Facilities sized to the cash the business produces in an ordinary year.' },
      { title: 'Refinancing', text: 'Replacing expensive or short-dated borrowing before it becomes urgent.' },
    ],
    steps: [
      { title: 'Size', text: 'How much, for what, and what happens if the plan runs six months late.' },
      { title: 'Match', text: 'We approach the investors whose habits fit your business, usually fewer than fifteen.' },
      { title: 'Compare', text: 'Offers side by side in one table, including the terms people prefer not to mention.' },
      { title: 'Close', text: 'Documents, conditions and a calm first year of reporting.' },
    ],
    lead: 'kabir-vasundhar',
  },
  {
    slug: 'market-entry',
    name: 'Market entry',
    photo: 'ship',
    summary: 'Moving between India, the Gulf and the United States without learning everything twice.',
    headline: 'Enter a new market with customers, not just a licence.',
    intro:
      'India, the Gulf and the United States trade constantly and misread each other often. With partners in all three, we can tell you what the market is like on a Tuesday, not only what the report says.',
    callUs: [
      'You have won a first customer abroad and want ten more.',
      'You are choosing between a distributor, a partner and your own office.',
      'You opened overseas last year and it is not working.',
    ],
    work: [
      { title: 'Demand checks', text: 'Conversations with real buyers before anything is leased, hired or registered.' },
      { title: 'Partners and distributors', text: 'Finding them, checking them and agreeing terms you can leave.' },
      { title: 'Structure', text: 'The order in which to set up, hire and move money, worked out with your lawyers and tax advisers.' },
    ],
    steps: [
      { title: 'Ask', text: 'Thirty customer conversations in the new market. Six weeks.' },
      { title: 'Trial', text: 'A small, reversible start: one city, one product, one person who answers for it.' },
      { title: 'Commit', text: 'Premises, people and capital, once the trial has earned them.' },
    ],
    lead: 'layla-haddadin',
  },
]

export const engagements: Engagement[] = [
  {
    title: 'Three siblings, one diagnostics company',
    area: 'strategy',
    city: 'Mumbai',
    client: 'Regional diagnostics group, western India',
    text: 'One wanted to list, one wanted to sell and one wanted neither. We modelled all three routes and spent a day at the family table. They kept the company, sold two outlying labs and agreed the terms on which any of them could leave.',
    photo: 'flasks',
    outcome: { figure: '3', label: 'shareholders, one agreement' },
  },
  {
    title: 'A sale the staff heard about from the owner first',
    area: 'transactions',
    city: 'New York',
    client: 'Specialty packaging manufacturer, north-eastern United States',
    text: 'A founder sold a majority stake to an overseas trade buyer and stayed on for three years. Nothing leaked, and the announcement was made on the factory floor.',
    photo: 'cartons',
    outcome: { figure: '61%', label: 'of the company sold, with the founder staying on' },
  },
  {
    title: 'Growth debt for a cold-chain operator',
    area: 'capital-raising',
    city: 'Dubai',
    client: 'Temperature-controlled logistics company, the Gulf',
    text: 'The company needed four warehouses and did not want a new shareholder. We arranged a facility that is repaid as each site fills.',
    photo: 'warehouse',
    outcome: { figure: '$38m', label: 'borrowed, with no new shareholder' },
  },
  {
    title: 'From one American customer to a sales office',
    area: 'market-entry',
    city: 'New York',
    client: 'Food ingredients exporter, southern India',
    text: 'Thirty conversations with buyers showed that the demand was in the Midwest, not on the coast. The first office opened there with two people.',
    photo: 'spices',
    outcome: { figure: '30', label: 'conversations before the first lease' },
  },
  {
    title: 'Buying the competitor next door',
    area: 'transactions',
    city: 'Dubai',
    client: 'Marine services company, the Gulf',
    text: 'A first acquisition for a family business. We found an unfunded end-of-service liability in week three, and the price moved to reflect it.',
    photo: 'harbour',
    outcome: { figure: '9%', label: 'off the price after diligence' },
  },
]

export const insights: Insight[] = [
  {
    slug: 'buyers-read-monthly-accounts',
    photo: 'ledger',
    title: 'Buyers read your monthly accounts before your forecast',
    summary: 'The forecast is an argument. The monthly accounts are evidence. Here is how to make them agree before anyone asks.',
    areas: ['transactions', 'strategy'],
    author: 'tobias-heddle',
    date: '2026-11-18',
    body: `Owners preparing for a sale tend to put their effort into the forecast. It is the enjoyable part: new products, new regions, a line that rises to the right. Buyers will read it politely. Then they will ask for thirty-six months of management accounts and spend three weeks on those instead.

They are right to. A forecast tells a buyer what you hope. Monthly accounts tell them whether you know what is going on.

## What they are looking for

The first thing is timing. If the accounts for March were finished in June, the buyer learns that you ran the company without them for a quarter. Few will say so. Most will adjust the price.

The second is steadiness. A cost that moves between categories from month to month looks like either carelessness or concealment, and a buyer cannot tell which from the outside. The remedy is dull and effective: choose a set of categories and leave them alone.

The third is the exceptional item. One exceptional year is believable. If something exceptional happens every year, it is a cost of doing business, and it will be treated as one.

## Start two years early

None of this is difficult, but it cannot be done in a hurry. A buyer wants to see a pattern, and a pattern takes time to exist. Two years before a sale, we suggest three habits.

Close each month within fifteen days, even if a few numbers are estimates. Write half a page on what changed and why, while you still remember. Then compare the result with what you expected, and keep the comparison even when it is unflattering.

That last habit is worth the most. An owner who can show two years of small misses, each explained at the time, is more convincing than one who shows a perfect forecast and no history.

## When the numbers disagree

Sooner or later the forecast and the accounts will point in different directions. Say so first. A problem raised by the seller is a topic for discussion. The same problem found by the buyer is a reason to look for others.`,
  },
  {
    slug: 'three-kinds-of-money',
    photo: 'arches',
    title: 'Three kinds of money, and what each one wants back',
    summary: 'Equity, bank debt and private credit can all pay for the same warehouse. They will not treat you the same way afterwards.',
    areas: ['capital-raising'],
    author: 'kabir-vasundhar',
    date: '2026-10-07',
    body: `Suppose a company needs to build a warehouse. It can sell shares, borrow from a bank or borrow from a private credit fund. The warehouse will be identical in each case. The five years that follow will not be.

## Equity wants a future

An equity investor is paid when the company becomes worth more and the stake can be sold. That makes them patient about this year and impatient about the fifth. They will care about your growth, your management team and, sooner than you expect, your plan for an exit.

This suits a company with a large opportunity and uneven cash. It suits an owner much less if the honest plan is to run a good business for another twenty years.

## A bank wants a quiet life

A bank earns a modest return and cannot afford many mistakes. It wants security, predictable repayments and no surprises. If you can offer those, it is usually the least expensive money available.

The cost appears when something changes. Bank covenants are written for ordinary years. Before signing, take your worst year of the past ten, run it through the covenants and see what breaks.

## Private credit wants to be paid for flexibility

A credit fund will often lend where a bank will not, and more quickly. It may accept a later repayment or a less conventional form of security. It charges for this, and it reads its documents closely.

We think of it as a bridge. It is a good way to get from one place to another, provided you know where the other side is.

## Compare the bad year

Most companies compare offers on price. We suggest comparing them on a bad year. Put the three options side by side, assume sales fall by a fifth, and ask three questions of each. Who do we have to call? What can they make us do? What does it cost to put right?

The answers rarely match the ranking by interest rate. They are also a better guide to which investor you would like to have on the telephone.`,
  },
  {
    slug: 'open-the-office-last',
    photo: 'empty-office',
    title: 'Open the overseas office last',
    summary: 'An office feels like commitment. In a new market it is usually the most expensive way to find out whether anyone wants to buy.',
    areas: ['market-entry', 'strategy'],
    author: 'layla-haddadin',
    date: '2026-08-26',
    body: `There is a familiar order to expanding abroad. A company registers an entity, leases an office, hires a country manager and then starts looking for customers. Each step feels like progress. The first three can be finished without learning anything about the market.

We recommend the reverse.

## Thirty conversations

Begin with thirty conversations with people who could plausibly buy. Thirty is enough for a pattern to appear and few enough to finish in six weeks. Do not present anything. Ask what they buy now, from whom, and what would make them change.

The answers are often awkward. In the Gulf, a supplier may learn that the product is fine and the ninety-day delivery is not. In the United States, an exporter may find that the buyer they were aiming for no longer makes the decision. In India, a visitor may discover that the price was never the obstacle, and that after-sales service was.

It is much better to hear these things before signing a lease.

## A trial you can end

Next, run something small that can be stopped without embarrassment. One city, one product, one person who answers for the result. Agree in advance what would count as success and write the number down, because in six months everyone will remember it differently.

A distributor can be a sensible part of the trial. Keep the agreement short, limit it to a territory and make sure you can see who the end customers are. Companies that cannot name their customers have rented a market and not entered it.

## Then the office

If the trial works, the office almost designs itself. You will know which city it belongs in, what the first three people should do and roughly what it can afford. You will also have customers who are glad you came.

The office still matters. It is a promise to stay. That is exactly why it should come at the end, once you know that you mean it.`,
  },
]

export const people: Person[] = [
  {
    slug: 'nandini-wray',
    name: 'Nandini Wray',
    role: 'Founding partner, Strategy',
    city: 'Mumbai',
    bio: 'Ran the family textile business for nine years before co-founding the firm. Works mostly with owners deciding what to hand on, and to whom.',
  },
  {
    slug: 'tobias-heddle',
    name: 'Tobias Heddle',
    role: 'Founding partner, Transactions',
    city: 'New York',
    bio: 'Has spent a career on the seller’s side of the table. Known for asking to see the monthly accounts before the coffee arrives.',
  },
  {
    slug: 'layla-haddadin',
    name: 'Layla Haddadin',
    role: 'Partner, Market entry',
    city: 'Dubai',
    bio: 'Opened, and twice closed, overseas offices for an industrial group. Now helps other companies do it in a better order.',
  },
  {
    slug: 'kabir-vasundhar',
    name: 'Kabir Vasundhar',
    role: 'Partner, Capital raising',
    city: 'Dubai',
    bio: 'A former lender who reads term sheets from the back page forwards, because that is where the difficult parts are kept.',
  },
]

export const values = [
  { title: 'One partner, start to finish', text: 'The person who takes the first call signs the last page. We take on fewer mandates so that this stays true.' },
  { title: 'Say it in the first meeting', text: 'If we think the deal is wrong, you will hear it before you have paid us anything.' },
  { title: 'Write it so it can be argued with', text: 'Our advice fits on a few pages in plain language. If a board cannot disagree with it, it is not advice.' },
]

export const offices: Office[] = [
  {
    city: 'Mumbai',
    photo: 'mumbai',
    timeZone: 'Asia/Kolkata',
    opens: 9.5,
    closes: 18.5,
    summary: 'Where the firm began.',
    text: 'Our first office, and still the largest. The strategy team works from here with family-owned and founder-led companies across India.',
  },
  {
    city: 'Dubai',
    photo: 'dubai',
    timeZone: 'Asia/Dubai',
    opens: 10,
    closes: 19,
    summary: 'Capital raising and market entry.',
    text: 'The middle of the firm in every sense. Lenders, family offices and regional groups are close by, and the working day touches both of the others.',
  },
  {
    city: 'New York',
    photo: 'new-york',
    timeZone: 'America/New_York',
    opens: 9,
    closes: 18,
    summary: 'Transactions and American buyers.',
    text: 'Home of the transactions team. It works with owners selling in the United States, and with companies from India and the Gulf that want to buy or sell there.',
  },
]

export const roles: Role[] = [
  {
    slug: 'associate-transactions',
    title: 'Associate, Transactions',
    area: 'Transactions',
    city: 'New York',
    type: 'Full time',
    summary: 'Run the daily work of two or three live deals alongside a partner.',
    doing: [
      'Build and defend the valuation model.',
      'Keep buyers, lawyers and accountants on one timetable.',
      'Write the first draft of documents that owners will actually read.',
    ],
    bringing: [
      'Three or more years in transactions, audit or corporate finance.',
      'A model you would be happy to explain line by line.',
      'The nerve to tell a client that a number is wrong.',
    ],
  },
  {
    slug: 'analyst-strategy',
    title: 'Analyst, Strategy',
    area: 'Strategy',
    city: 'Mumbai',
    type: 'Full time',
    summary: 'Turn interviews, ledgers and factory visits into a clear view of a business.',
    doing: [
      'Sit in on owner and customer interviews and write them up the same day.',
      'Build the operating model for each option the board is weighing.',
      'Visit clients’ sites, often outside the large cities.',
    ],
    bringing: [
      'One to three years of work in any field where you had to be exact.',
      'Clear written English, and at least one other Indian language.',
      'Curiosity about how ordinary companies make money.',
    ],
  },
  {
    slug: 'vice-president-capital-raising',
    title: 'Vice president, Capital raising',
    area: 'Capital raising',
    city: 'Dubai',
    type: 'Full time',
    summary: 'Lead debt and equity raises for companies across the Gulf and India.',
    doing: [
      'Own the relationship with lenders, funds and family offices.',
      'Compare offers and explain the trade-offs to boards.',
      'Train two associates, properly.',
    ],
    bringing: [
      'Seven or more years in lending, private credit or growth equity.',
      'Experience of at least one deal that went wrong, and what you learned.',
      'Arabic or Hindi is useful, not essential.',
    ],
  },
]

export const areaBySlug = (slug?: string) => practiceAreas.find((a) => a.slug === slug)
export const personBySlug = (slug?: string) => people.find((p) => p.slug === slug)
