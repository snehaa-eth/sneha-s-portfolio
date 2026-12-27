export const EMAIL = "snehagupta98930@gmail.com";
export const RESUME = "/Snehaa_Gupta_Resume.pdf";
export const GITHUB = "https://github.com/snehaa-eth";
export const NOTION = "https://deeply-wolf-ec1.notion.site/Snehaa-Gupta-snehaa-eth-2a4ab62d31a981a7939ad6e79ee6d973";
export const LINKEDIN = "https://www.linkedin.com/in/snehaa-gupta-239aa1201/";

export const stats = [
  { big: "<1s", label: "API behind recruiters' ranked candidate list, down from 10–14 s" },
  { big: "8,000+", label: "Completed voice-AI candidate calls on the system I built" },
  { big: "1.08", label: "Mbps minimum to take an assessment, down from 2" },
  { big: "300ms", label: "StreamNFT loan marketplace API, down from ~1,000 ms" },
];

export const cases = [
  {
    id: "integrity",
    title: "An integrity verdict recruiters can trust",
    tag: "AI pipeline",
    problem:
      "Recruiters could not tell whether a candidate did a recorded work sample themselves, so they rewatched recordings by hand.",
    built:
      "MediaPipe runs in the candidate's browser and tracks face presence and gaze, so no raw video is analysed on our servers. After submission a BullMQ job runs AWS Transcribe, and Gemini combines transcript and browser signals into PASS, REVIEW or FAIL with reasons. Role-fit scores only count a work sample once it passes.",
    tradeoff:
      "REVIEW exists on purpose. An AI should flag doubtful cases for a human, not reject people on its own, even though a two-way verdict is simpler to ship.",
    result:
      "Verdicts were silently disappearing: the model's JSON was cut off, the row went FAILED, and a unique constraint blocked every retry. I raised the output limit, made failed rows re-runnable and added a recovery job, so a verdict can no longer vanish without a trace.",
  },
  {
    id: "recording",
    title: "Recording that fits the candidate's connection",
    tag: "Performance",
    problem:
      "Recording ran at a fixed ~3.4 Mbps for everyone. On a 2 Mbps uplink an hour-long session left ~630 MB queued, about 40 minutes of waiting at submit. Candidates closed the tab.",
    built:
      "I measured real recordings in S3 first: the camera alone used 1.9–2.6 Mbps, more than the screen. I capped it at 720p, then made capture use 60% of each candidate's measured uplink, halve screen frame rate before blurring frames, and step down when the upload queue grows.",
    tradeoff:
      "Resolution and codec stay fixed so segments still stitch losslessly; only bitrate and frame rate move. The controller drops fast and recovers slowly, at most 4 changes a session in simulation, because every change costs a segment.",
    result:
      "The long wait at submit is gone, and a guessed 8.5 Mbps requirement became one derived from the encoders. The minimum connection fell from 2 Mbps to 1.08 Mbps, so slower connections are no longer turned away.",
  },
  {
    id: "calibration",
    title: "Changing a workflow after watching recruiters use it",
    tag: "Product",
    problem:
      "Our agent asks recruiters a few calibration questions to set a role's must-have skills. Watching real use, many typed \"skip\", and roles started matching with weak or empty must-haves.",
    built:
      "The agent now reads the whole JD and answers skipped questions itself, pre-ticks the must-haves it recommends, and shows its answers with Edit. Must-haves rebuild after any edit, and skip detection got stricter because people say \"skip\" in many ways.",
    tradeoff:
      "Auto-answering saves recruiters time but risks a wrong brief. So a role now stays in setup until the recruiter confirms the brief; matching never starts from a brief nobody has checked.",
    result:
      "Recruiters can skip and still get a sound brief, and each step is tracked in PostHog funnel events.",
  },
  {
    id: "retrieval",
    title: "Evaluating retrieval apart from generation",
    tag: "RAG",
    problem:
      "Skill extraction sent the whole skill taxonomy to the LLM: slow, and wrong in ways that were hard to debug.",
    built:
      "Gemini embeddings on pgvector (HNSW, cosine) now pull the 40 nearest taxonomy skills per extracted skill, and the LLM picks only from that set. Each miss is split in two: the right skill was not retrieved, or it was retrieved and the model chose badly.",
    tradeoff:
      "Top-K is a floor on recall, not a cap on the prompt: across a role it collapses to a few hundred unique rows. If too few come back, it falls back to the full taxonomy.",
    result:
      "Retrieval misses led to embedding every new skill on creation. Generation misses (\"Forecasting\" filed under Communication) led to sending the group tree and naming the group. Dropping an echoed evidence field cut output tokens, the main source of latency.",
  },
  {
    id: "deploys",
    title: "Deploys nobody has to babysit",
    tag: "DevOps",
    problem: "Deploys to EC2 meant downtime and a manual rollback when a release broke.",
    built:
      "GitHub Actions builds beside the live app, swaps, and rolls back automatically on a failed health check. Dev deploys run through AWS SSM with a deploy lock, Slack alerts report each release, and post-deploy Playwright tests run with Claude-assisted triage.",
    tradeoff:
      "Building beside the live app needs more disk and a slower pipeline, in exchange for zero downtime and a rollback that is just a swap.",
    result:
      "Zero-downtime releases with automatic rollback, backed by an API test suite I wrote most of: unit, integration and security tests.",
  },
  {
    id: "loans",
    title: "One query instead of merging in the browser",
    tag: "Postgres",
    problem:
      "StreamNFT's loan marketplace fetched pools, bids and collections separately and merged them in the browser to find the best offer. Responses took about 1,000 ms.",
    built:
      "I moved the ranking into one PostgreSQL query with window functions over 28K+ loan offers, and served it from an in-memory cache that loads at startup and refreshes after every write.",
    tradeoff:
      "An in-memory cache is fast and simple, but it lives inside one server process. Running several servers would need a shared cache such as Redis.",
    result:
      "Response time fell to about 300 ms. Later, refreshing one chain left the combined all-chains view stale, so every per-chain refresh now clears that view too.",
  },
];

export const jobs = [
  {
    role: "Product Engineer",
    org: "Proof of Skill",
    note: "AI hiring platform · Mumbai",
    when: "Jan 2026 – now",
    points: [
      "Own our learning platform (LMS) end to end, from API to frontend, and I'm the point of contact for its client companies.",
      "Cut the API behind recruiters' ranked candidate list from 10–14 s to under 1 s by no longer calling an LLM for every candidate on each request.",
      "Voice-AI calling and scheduling on Twilio, Exotel and ElevenLabs: 8,000+ completed candidate calls.",
      "AI interview-integrity pipeline: MediaPipe, AWS Transcribe and Gemini into one verdict.",
      "Extended our AI agent to WhatsApp: tool calling, access guards, privacy-safe memory.",
      "Semantic matching on pgvector, and an eval with an LLM judge that caught a prompt version which passed every rule but lowered task quality from 4.39 to 4.15 out of 5.",
      "CI/CD on GitHub Actions with zero-downtime EC2 deploys and automatic rollback.",
    ],
  },
  {
    role: "Software Engineering Intern, then Founding Engineer",
    org: "Dan Labs / StreamNFT",
    note: "Remote",
    when: "Jan 2024 – Dec 2025",
    points: [
      "Joined as an intern while finishing my B.Tech; went full-time in July 2024 across frontend, backend and smart contracts.",
      "Built the backend and upgradeable Solidity contract for Bitcoin-backed USDT loans: Taproot escrow, PSBT signing, and SPV proof checks before funds are released.",
      "Fixed critical contract flaws found in review, including a pool anyone could drain.",
      "Cut the loan marketplace API from ~1,000 ms to ~300 ms with one PostgreSQL query and an in-memory cache.",
      "Built the NFT SDK for 5 chains; 10+ partner integrations went live, including SKALE and OpenCampus.",
      "Built a token-gated AI hub: a Next.js chat UI on a FastAPI image service running Gemini.",
    ],
  },
];

export const earlier = [
  { role: "Full-stack developer", org: "Zoth.io", when: "Aug – Oct 2024" },
  { role: "Backend intern", org: "Mera Kal", when: "Apr – Jul 2024" },
  { role: "Machine learning intern", org: "Segritech", when: "Jan – Jul 2024" },
  { role: "Dapp developer, part-time", org: "MeowFi", when: "Part-time" },
];

export const projects = [
  {
    title: "Alloy",
    kind: ["Full-stack", "Web3"],
    text: "Invest in U.S. stocks through themed baskets. Validated, rate-limited API, on-chain event indexer, and unit and end-to-end tests.",
    tech: "Next.js · Express · MongoDB · Solidity · Ponder",
    image: "/images/alloy.jpeg",
    live: "https://alloyfi.vercel.app",
    code: "https://github.com/snehaa-eth/alloy",
  },
  {
    title: "Dark Table",
    kind: ["AI"],
    text: "A live arena where LLM agents play poker. Every move comes from a TEE-hosted model with a verifiable receipt.",
    tech: "Next.js · AI agents · NEAR AI Cloud",
    image: "/images/darktable.jpeg",
    live: "https://darktable.accuracy.wtf/",
    code: "https://github.com/snehaa-eth/near-poker",
  },
  {
    title: "Prophecy Pool",
    kind: ["AI", "Web3"],
    badge: "Winner, Sozu AI Hack 2025",
    text: "A prediction market where an AI agent network forecasts outcomes. Built and demoed in 1.5 days.",
    tech: "Next.js · AI agents · Mantle",
    image: "/images/prophecy.jpeg",
    live: "https://monksagentnetwork-l5nz.vercel.app",
  },
  {
    title: "Starknet Tic-Tac-Toe",
    kind: ["Web3"],
    badge: "Workshop, 1.6K attendees",
    text: "An onchain game I built to teach a workshop on building games on Starknet.",
    tech: "TypeScript · Next.js · Starknet.js · Cairo",
    image: "/images/tic-tac-toe.jpeg",
    live: "https://starknet-tictactoe.vercel.app/",
    code: "https://github.com/snehaa-eth/starknet-tictactoe",
  },
  {
    title: "Paw Pets",
    kind: ["Web3"],
    text: "An onchain pet-care game on Aptos with levelling and an APT-token marketplace.",
    tech: "Move 2.0 · Next.js · Aptos TS SDK",
    image: "/images/paw.jpeg",
    live: "https://paw-pets-aptos.vercel.app/",
    code: "https://github.com/snehaa-eth/paw-pets-aptos",
  },
  {
    title: "Trix.ai",
    kind: ["AI", "Web3"],
    text: "An AI guide for crypto and DeFi: trading, NFTs and tokens.",
    tech: "Next.js · OpenAI SDK · Solidity · Ethers.js",
    image: "/images/trix.jpeg",
    live: "https://trix-ai.vercel.app/",
  },
  {
    title: "Brother ID",
    kind: ["Web3"],
    text: "A naming service on Starknet: register an onchain identity and put names up for auction.",
    tech: "Cairo · Vite · Starknet.id",
    image: "/images/brother.png",
    live: "https://brother-domain-9tag.vercel.app/",
  },
  {
    title: "Roomzy",
    kind: ["Full-stack"],
    text: "Find a roommate or an affordable room, inside a Telegram mini app.",
    tech: "React · Node.js · Express · MongoDB",
    image: "/images/roomzy.jpeg",
    live: "https://roomzy-axja.vercel.app/",
    code: "https://github.com/snehaa-eth/Roomzy",
  },
  {
    title: "Winfinity",
    kind: ["Full-stack", "Web3"],
    text: "Early-2000s style games with ETH staking and rewards.",
    tech: "Next.js · Express · MongoDB · Telegram mini app",
    image: "/images/winfinity.jpeg",
    live: "https://winfinity-ancient8.vercel.app",
    code: "https://github.com/snehaa-eth/winfinity-ancient8",
  },
];

export const recognition = [
  { big: "15+", label: "Hackathon wins, including Sozu AI Hack, Flow Asia, Ethena and Taiko Grant Factory" },
  { big: "20+", label: "Merged open-source PRs across 7 projects; OnlyDust Fellowship (Starknet.id)" },
  { big: "1.6K", label: "Developers at my Starknet workshop; I also teach AI agent systems and Cairo" },
];
