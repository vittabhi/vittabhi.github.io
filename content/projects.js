/* ==============================================================================
   HOW TO ADD A PROJECT
   ==============================================================================
   The Work grid and every project detail page render from the `projects`
   array below. To add a project, copy the example object and fill it in —
   no layout work needed.

   {
     slug: "my-new-project",              // unique, url-safe id
     title: "My New Project",
     category: "Equity Research",          // shows as the card tag
     date: "Sep 2026",
     summary: "One line. Numbers-forward.",
     metrics: [                            // 2–3 shown on the card + detail page
       { label: "IRR", value: "18%", count: 18, suffix: "%" },
       // `count`/`prefix`/`suffix`/`decimals` are optional — they enable the
       // count-up animation. Omit them for non-numeric values.
     ],
     thumbnail: null,                      // optional image path, e.g. "assets/my-thumb.jpg"
     links: [ { label: "Full deck (PDF)", url: "uploads/My Deck.pdf" } ],
     body: [                               // detail-page sections, in order
       { h: "Approach", p: "A paragraph of text." },
       { h: "Findings", p: "Another paragraph." },
     ],
   }

   Images: drop files in an `assets/` folder and reference them by path.
   Research entries (below) use the same schema; they render in the
   Research & Writing section.
   ============================================================================== */

export const projects = [
  {
    slug: "healthcare-industry-outlook",
    title: "Healthcare Industry Outlook",
    category: "Industry Research",
    date: "Jul 2025",
    summary:
      "Sector outlook across Pharma and MedTech: Pharma to ~$2.35tn by 2030 (6.1% CAGR), GLP-1 expansion and robotics adoption as key drivers.",
    metrics: [
      { label: "Pharma CAGR", value: "6.1%", count: 6.1, suffix: "%", decimals: 1 },
      { label: "MedTech CAGR", value: "6–7%" },
      { label: "GLP-1 sales by 2029", value: "$126bn", count: 126, prefix: "$", suffix: "bn" },
    ],
    thumbnail: null,
    links: [{ label: "Full report (PDF)", url: "uploads/Healthcare Industry Outlook.pdf" }],
    body: [
      {
        h: "Macro drivers",
        p: "Aging populations and chronic-disease prevalence steadily lift demand; global per-capita healthcare spending grows ~4.2% in 2025, stabilising near 5% annually through 2032, with US national health expenditure reaching ~$6.8tn by 2030. Digital health expands from $289bn (2024) to ~$946bn by 2030 — a 22.2% CAGR.",
      },
      {
        h: "Segment outlooks",
        p: "Pharma: ~$1.65tn (2024) to ~$2.35tn by 2030, ~6.1% CAGR, led by GLP-1s (est. $126bn by 2029), radioligand therapy and the shift to biologics; Asia-Pacific outpaces at 7–9%. MedTech: 6–7% CAGR on robotics adoption, outpatient migration and remote monitoring.",
      },
      {
        h: "Application",
        p: "The outlook framed screening for the Abbott equity research and Zimmer Biomet LBO that followed — segment growth, site-of-care shift and GLP-1 second-order effects fed directly into both models' operating assumptions.",
      },
    ],
  },
  {
    slug: "abbott-equity-research",
    covers: [
      { src: "uploads/Screenshot 2025-08-22 112025_edited.avif", alt: "Abbott Laboratories (ABT) — Company Overview title slide" },
      { src: "uploads/680de6_c7fc1360a79742258e0df262e1c07445~mv2.avif", alt: "Abbott DCF output — enterprise value bridge and WACC / growth sensitivity" },
    ],
    title: "Abbott Laboratories — Sell-Side Equity Research",
    category: "Equity Research",
    date: "Aug 2025",
    summary:
      "Fully integrated 3-statement model and DCF. HOLD — $118 base fair value vs $132 spot, scenario range $100–140.",
    metrics: [
      { label: "Base DCF value", value: "$118", count: 118, prefix: "$" },
      { label: "vs spot", value: "$132", count: 132, prefix: "$" },
      { label: "Scenario range", value: "$100–140" },
    ],
    thumbnail: null,
    links: [{ label: "Sell-side deck (PDF)", url: "uploads/ABT_Sell-Side_Deck.pdf" }],
    body: [
      {
        h: "Thesis",
        p: "Maintain HOLD: quality at a fair price. Defensive MedTech with strong free-cash-flow conversion, but the valuation is full — ABT trades at ~24× P/E against peers at 16–33×. Libre CGM (including OTC), Structural Heart and emerging-markets exposure drive growth; diagnostics normalisation and CGM pricing/mix are the watchpoints.",
      },
      {
        h: "Model & valuation",
        p: "Built a fully integrated 3-statement model from the 2024 10-K, driving a DCF on ~6–7% top-line CAGR and low-20s long-term EBIT margin, at a 7.83% WACC and 3% terminal growth. Base case supports $118/sh against $132 spot — roughly 12% downside — validated against relative valuation across the MedTech peer set.",
      },
      {
        h: "Scenarios",
        p: "Bull: faster Libre OTC and Structural Heart ramp, ~$140. Base: guide-like growth, ~$117–118. Bear: CGM price/mix pressure plus tariffs, ~$100. At spot, risk/reward is balanced — patience over chasing.",
      },
    ],
  },
  {
    slug: "zimmer-biomet-lbo",
    covers: [
      { src: "uploads/Screenshot 2025-08-28 053856.avif", alt: "Zimmer Biomet (ZBH) LBO model — assumptions, sources and uses" },
    ],
    title: "Zimmer Biomet — LBO & Investment Committee Memo",
    category: "Private Equity",
    date: "Aug 2025",
    summary:
      "Full LBO model and IC memo. Conditional Go — base case 18% IRR / 2.2× MOIC with strategic exits to Medtronic, J&J or Stryker.",
    metrics: [
      { label: "Base IRR", value: "18%", count: 18, suffix: "%" },
      { label: "MOIC", value: "2.2×", count: 2.2, suffix: "×", decimals: 1 },
      { label: "Entry multiple", value: "~10× EV/EBITDA" },
    ],
    thumbnail: null,
    links: [{ label: "IC memo (PDF)", url: "uploads/ZBH IC Memo.pdf" }],
    body: [
      {
        h: "Thesis",
        p: "Structural mispricing: ZBH trades at ~10× EV/EBITDA versus MedTech peers at 14–15×, reflecting post-spinoff scepticism that under-recognises the ROSA robotics pipeline and demographic tailwinds. #1 global position in hips and knees (~33% share) creates high switching costs; ~30% EBITDA margins and predictable free cash flow support deleveraging.",
      },
      {
        h: "Value creation",
        p: "ROSA robotics adoption across joint replacement, Paragon 28 broadening the extremities portfolio, and margin expansion from SG&A optimisation and supply-chain rationalisation. Demonstrated execution supports re-rating to 12–13× at exit, lifting IRR toward 23–25%; Medtronic, J&J and Stryker provide credible strategic exit optionality.",
      },
      {
        h: "Risks & structure",
        p: "Equity-heavy structure (46% equity / 54% debt) dampens returns despite the modest entry multiple — recommendation is a Conditional Go, contingent on de-risking the financing mix and exit visibility. Key monitorables: quarterly ROSA adoption KPIs, Paragon 28 integration synergies, and covenant headroom under exit-multiple stress tests.",
      },
    ],
  },];

/* Research & Writing entries — same schema. Add future published pieces
   (Substack, Seeking Alpha, journal) as new objects here. */
export const research = [
  {
    slug: "dissertation-monetary-policy",
    title:
      "How Do Long-Duration Equity Sectors React to Monetary Policy Surprises? UK Evidence 2020–2024",
    category: "Dissertation — BSc Economics, University of Warwick",
    date: "2025–26",
    summary:
      "Event study in R across 11 FTSE 350 sectors and 41 Bank of England MPC announcements, decomposing SONIA OIS surprises into target and path components with log P/E as a duration proxy.",
    metrics: [
      { label: "Duration return gap", value: "−3.3%", count: 3.3, prefix: "−", suffix: "%", decimals: 1 },
      { label: "FTSE 350 sectors", value: "11", count: 11 },
      { label: "MPC announcements", value: "41", count: 41 },
    ],
    thumbnail: null,
    links: [{ label: "Full paper available on request", url: "mailto:vitthabhi@gmail.com?subject=Dissertation%20request" }],
    body: [
      {
        h: "Abstract",
        p: "This paper studies how the duration of UK equity sectors conditions their response to monetary policy surprises. Using an event study across 11 FTSE 350 sectors and 41 Bank of England MPC announcements (2020–2024), SONIA OIS surprises are decomposed into target and path components, with log P/E serving as a sector-duration proxy.",
      },
      {
        h: "Headline result",
        p: "Under quantitative tightening, a +10bp path surprise implies a ~3.3% return gap between the highest- and lowest-duration sectors — path shocks, not target shocks, do the work, and the effect concentrates in the QT regime.",
      },
    ],
  },
];
