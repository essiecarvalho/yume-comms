const COMMISSION_DATA = {
  brand: {
    slotStatus: "Commissions Open",
    title: "Yumejoshi & Fanfic Writing Commissions",
    subtitle: "Custom OC x Canon, self-ship, yumelore bibles, angst, fluff & AUs of any length.",
    footer: "Open to custom prompts, lore expansion & negotiated lengths • DMs open"
  },

  // Zero-conversion-tax local BRL defaults + approximate USD/BRL display note
  currency: {
    default: "USD",
    approxBrlPerUsd: 5.75,
    noteUsd: "International payments in USD (PayPal / Ko-fi).",
    noteBrl: "Local BRL pricing without conversion markups (Pix). Approx. reference shown."
  },

  estimatorDefaults: {
    baseRateUsdPer1k: 18,
    baseRateBrlPer1k: 45
  },

  tiers: [
    {
      name: "Drabble / Vignette",
      words: "500 – 1,000 words",
      usd: "$10 – $15",
      brl: "R$ 25 – R$ 35",
      description: "Quick scenes, domestic fluff, angst snippets, or character headcanon moments."
    },
    {
      name: "One-Shot",
      words: "1,500 – 3,000 words",
      usd: "$25 – $50",
      brl: "R$ 60 – R$ 120",
      description: "Complete standalone stories, specific tropes, dates, or focused emotional arcs."
    },
    {
      name: "Long One-Shot",
      words: "3,500 – 5,000 words",
      usd: "$60 – $85",
      brl: "R$ 140 – R$ 200",
      description: "Deeper character dynamics, slow-burn beats, or multi-scene plot progression."
    },
    {
      name: "Multi-Chapter / Yumelore Epic",
      words: "6,000 – 10,000+ words",
      usd: "$100+ ($15–$20 / 1k)",
      brl: "R$ 240+ (R$ 40–R$ 55 / 1k)",
      description: "Full yumelore bibles, alternate universes, timelines, or sprawling origin stories."
    }
  ],

  addons: [
    {
      title: "Heavy Lore / OC Research",
      modifier: "+15% to +25%",
      detail: "Reading extensive OC docs, lore bibles, or researching an unfamiliar fandom/character voice."
    },
    {
      title: "Complex Themes / Spice",
      modifier: "+20% to +30%",
      detail: "Intricate AUs, heavy angst, action/fight choreography, or mature/NSFW scenes when agreed."
    },
    {
      title: "Rush Priority",
      modifier: "+25% to +50%",
      detail: "Priority scheduling for firm deadlines such as birthdays, anniversaries, or events."
    },
    {
      title: "Extra Main Characters",
      modifier: "+10% per character",
      detail: "Poly dynamics or multi-character ensemble scenes requiring extra POV/voice balancing."
    }
  ],

  tos: [
    {
      title: "Payment & Deposits",
      body: "Orders under $50 (or R$ 130) are paid 100% upfront. Larger lore or multi-chapter commissions use a 50% upfront deposit and 50% upon outline approval or midway milestone."
    },
    {
      title: "Check-Ins & Revisions",
      body: "You'll get a bullet outline before drafting and a midway snippet check-in. Includes up to 2 minor revisions (typos, dialogue polish, small OC details) at no extra cost; major plot rewrites are quoted separately."
    },
    {
      title: "Turnaround & Limits",
      body: "Short fics typically take 1–2 weeks; large lore pieces take 3–6 weeks. Open to almost anything—negotiable themes welcome—except extreme problematic or gross content."
    },
    {
      title: "Usage & Credit",
      body: "Personal enjoyment and sharing with credit are encouraged. No commercial resale, NFT/merch monetization, or feeding commissioned work into generative AI."
    }
  ],

  contact: {
    heading: "How to Commission",
    text: "Send a DM on @saeransohime with your idea, fandom/OC or self-ship details, approximate word count, and preferred currency (USD via PayPal/Ko-fi or BRL via Pix). Everything is negotiable within scope."
  },

 samples: [
    {
      id: "sample-1",
      title: "Merry Go Round of Liars",
      category: "Yume/Enemies to Lovers/Banter",
      length: "~1,400 words",
      summary: "Forced by Savior to perform a flawless waltz for the believers of Mint Eye, Saeran and his captive partner hide a tempest of mutual hostility, emotional tension, and undeniable connection beneath rigid ballroom frames and sharp insults. As the dance pushes them to physical limits, they must maintain the illusion of perfect unity while fighting the magnetic pull between them.",
      excerpt: "The waltz is a circle. It returns to where it began, over and over, much like our cycle of pursuit and rejection.",
      docUrl: "https://docs.google.com/document/d/1CaihdpK6mXIkIQBTIWA6sP5Tfto187cUyFDSPFHv-kk/edit?usp=sharing"
    },
    {
      id: "sample-2",
      title: "Elysium: Beneath the Snow",
      category: "Yumelore/Post canon",
      length: "~1,400 words",
      summary: "A post canon opening exploring shared past, forgiveness, and a cozy time beneath the warm lights among the snow.",
      excerpt: "     Warmth bloomed deep in my chest, a nearly forgotten joy rising to the surface, the very thing I had spent so long aching to share with Saeran.",
      docUrl: "https://docs.google.com/document/d/11Gut7MgVAxYTWvu_EnqIwvnOR57Cn7Qjhv01NKMmvx8/edit?usp=sharing"
    },
    {
      id: "sample-3",
      title: "Love Letters; From Sekar to Ajax (Past) and Ajax to Sekar (Future)",
      category: "Yume/Letters/Angst+Closure",
      length: "~1,000 words",
      excerpt:"Every imperfection, every scar, every moment of uncertainty has led us here, to this place where we can breathe easy and know that we have found something worth holding on to. Something that is ours, something that is forever.",
      docUrl: "Past: https://docs.google.com/document/d/1JYhiWDQ2QhtvJCw9MFMQeuqjbVQC_-uv1engV9V1Mu0/edit?usp=sharing | Future: https://docs.google.com/document/d/1ovMxfccIbZeOv4kXeBCl-4GxF6J06aN2308CJLdZkMM/edit?usp=sharing"
    }
  ]
};