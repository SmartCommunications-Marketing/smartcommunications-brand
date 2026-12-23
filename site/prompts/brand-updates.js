/* Brand updates log (test, November 2026).
   The prompt builder adds only the updates newer than the date the reader's AI agent last learned the brand
   (their Claude brand kit or Copilot agent), so the agent doesn't have to rescan the whole brand guide.
   Add new entries at the top: date (YYYY-MM-DD) and one plain sentence or two. Keep them to rules an AI needs. */
window.SC_BRAND_UPDATES = {
  // the Claude brand kit release the team has: the default "last updated" date
  kitDate: "2026-12-16",
  updates: [
    { date: "2026-12-23", text: "Web and email buttons are Dodger Blue #0094FF with white text. Links are UI Blue #326EEF." },
    { date: "2026-12-23", text: "Chart colors go in this order: Dodger #0094FF, Indigo Dark #661DEE, Dodger Light #57B8FF, UI Blue Dark #1344C1, Indigo Light #BE9DFA, Dodger Dark #0062A8." },
    { date: "2026-12-23", text: "LinkedIn images are 1080×1350 px for organic posts and 1200×1200 px for paid. 1080×1080 and 1200×627 px are also fine." },
    { date: "2026-12-14", text: "There is now a Word proposal template for SmartSTART and implementation proposals. Start proposals from it and replace everything in [brackets]." },
    { date: "2026-12-14", text: "Segoe UI is for PowerPoint, Word and Excel files. Proxima Nova is for designed PDFs, print and video. Roboto is for product, website, social and ads." },
    { date: "2026-12-10", text: "The earlier Innovate27 logo with the gold sun is retired. Use only the 2027 Innovate logo with the outline clouds and teal \u201c27\u201d, and don't use sun gold on Innovate materials." },
    { date: "2026-12-10", text: "The Word template is now the 2026 Smart Communications report and statement of work template (cover page, contents, heading styles and tables). It replaces the letterhead template. Start Word documents from it." },
    { date: "2026-12-10", text: "Innovate 2027 has a stencil logo for coffee stencils, cut vinyl, engraving and other one-color items. Send makers the stencil PDF." },
    { date: "2026-11-19", text: "AI writes the words; the creative team makes public-facing visuals." },
    { date: "2026-11-17", text: "Innovate27 location photos come finished, with the Innovate27 bar, logo and color treatment. Use those versions, not plain city photos." },
    { date: "2026-11-16", text: "Conversation Cloud is retired. Say “the Smart Communications platform” or name the product. Don't use the Conversation Cloud logo or the cloud motif." },
    { date: "2026-11-16", text: "Don't use raw stock photos. Use finished, approved backgrounds only." },
  ],
};
