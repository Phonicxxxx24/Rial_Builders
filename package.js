// projects-data.js — All project data for Builder's Hub
// ─────────────────────────────────────────────────────
// HOW TO ADD A NEW WEEK:
//   1. Copy one of the week blocks below
//   2. Paste it at the TOP of projectsData (before the first existing week)
//   3. Update weekLabel, dateRange, and all project fields
//   4. For each project you can optionally set:
//      - image: "path/to/screenshot.png"  ← shown in the detail modal
//      - projectLink / githubLink          ← clickable buttons in modal
// ─────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────

// ── LEADERBOARD DATA ─────────────────────────────────
// HOW TO UPDATE EVERY WEEK:
//   1. Add a new object at the TOP of leaderboardData array
//   2. Fill in weekLabel, dateRange, and top3 (rank 1-3)
//   3. Each entry: { rank, builder, project, projectLink, votes }
// ─────────────────────────────────────────────────────
const leaderboardData = [
    {
        weekLabel: "Week 07",
        dateRange: "Feb 10-16, 2026",
        top3: [
            {
                rank: 1,
                builder: "gaminggop24",
                twitter: "@gaminggop24",
                project: "Rialo REX Native Privacy Simulator",
                projectLink: "https://privacy-simulator-rialo.vercel.app/",
                votes: null   // update when voting closes
            },
            {
                rank: 2,
                builder: "",  // TBD — update after voting
                twitter: "",
                project: "",
                projectLink: "",
                votes: null
            },
            {
                rank: 3,
                builder: "",  // TBD — update after voting
                twitter: "",
                project: "",
                projectLink: "",
                votes: null
            }
        ]
    }
    // ← ADD NEW WEEKS HERE AT THE TOP
];

const projectsData = {
    "2026-W07": {
        weekLabel: "Week 07",
        dateRange: "Feb 10-16, 2026",
        buildersHub: [
            {
                name: "Rialo REX Native Privacy Simulator",
                builder: "gaminggop24",
                twitter: "@gaminggop24",
                description: "An interactive visualizer demonstrating the critical difference between public blockchain execution and Rialo's Native Privacy (REX). Simulates real-time transaction flows showing how public mempools expose sensitive data to MEV bots, while Rialo's TEE enclaves keep inputs encrypted and secure.",
                tech: ["React", "TailwindCSS", "Framer Motion", "Lucide React", "Vite"],
                status: "launched",
                projectLink: "https://privacy-simulator-rialo.vercel.app/",
                githubLink: "",
                image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1768753341/Screenshot_2026-01-18_215209_xzihic.png",
                featured: true
            },
            {
                name: "RialoLend",
                builder: "linoxbt",
                twitter: "@linoxbt",
                description: "A decentralized, non-custodial lending and borrowing protocol built on the Rialo Network. Supply digital assets to earn interest and borrow against deposited collateral — all through auditable smart contracts with no intermediary.",
                tech: [],
                status: "launched",
                projectLink: "https://rialolend2.vercel.app/",
                githubLink: "",
                image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1771491568/Screenshot_2026-02-19_142853_f3dlnw.png",
                featured: false
            },
            {
                name: "Explorer.rialo",
                builder: "KETUM",
                twitter: "@sptnode",
                description: "A secure browser extension wallet for the Rialo blockchain (Devnet only). Explore and interact with the Rialo chain directly from your browser. Note: VOID is in active development — APIs subject to change. Unaudited code, use at your own risk.",
                tech: ["TypeScript", "HTML", "CSS", "JavaScript"],
                status: "building",
                projectLink: "https://explorer.rialo-community.xyz/at",
                githubLink: "",
                image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1771492184/image_yjxpdt.webp",
                featured: false
            },
            {
                name: "ForgeFlow",
                builder: "SHIRO ONI",
                twitter: "@Shirooni7723",
                description: "Drag-and-drop workflow builder for AI-powered automations. Built-in support for ChatGPT, DeepSeek, Mistral and other LLMs via OpenRouter. Includes triggers, API requests, AI model nodes, conditional logic, and blockchain workflow storage on Solana.",
                tech: ["TypeScript", "Python", "JavaScript", "Linux"],
                status: "building",
                projectLink: "https://forge-flow-rtdp.vercel.app/",
                githubLink: "",
                image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1771492600/Screenshot_2026-02-19_144630_cgkcae.png",
                featured: false
            },
            {
                name: "Obscura",
                builder: "!0xVikaJoestar",
                twitter: "@cryptocymol",
                description: "Next-generation DeFi platform with smart routing, multi-asset support, and encrypted vaults. Experience the Rialo Network simulation deployed on Base Sepolia Testnet.",
                tech: [],
                status: "building",
                projectLink: "https://www.rialo.online/",
                githubLink: "",
                image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1771497097/Screenshot_2026-02-19_160106_zyiece.png",
                featured: false
            }
        ],
        sharkTank: [
            {
                name: "NFT Marketplace",
                builder: "bob_dev#1234",
                twitter: "@bobbuilds",
                description: "Curated NFT marketplace focusing on emerging artists with zero platform fees for first 100 creators.",
                tech: ["Next.js", "Solidity", "IPFS", "Hardhat"],
                status: "pitching",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                votes: 34
            },
            {
                name: "DAO Governance Hub",
                builder: "diana#4242",
                twitter: "@diana_codes",
                description: "Simplified voting interface for DAOs with proposal templates and analytics tracking member engagement.",
                tech: ["React", "Web3.js", "Arweave", "GraphQL"],
                status: "pitching",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                votes: 28
            },
            {
                name: "Web3 Social Platform",
                builder: "fiona#3333",
                twitter: "@fi_creates",
                description: "Decentralized social media built on blockchain with token-gated communities and NFT profile pics.",
                tech: ["React", "Solidity", "IPFS", "The Graph"],
                status: "pitching",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                votes: 19
            },
            {
                name: "Layer2 Bridge Aggregator",
                builder: "kai#8888",
                twitter: "@kai_ships",
                description: "Find the cheapest and fastest L2 bridge route in real-time. Supports 12 bridges across 8 chains.",
                tech: ["TypeScript", "L2", "API"],
                status: "pitching",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                votes: 15
            }
        ],
        builderOfTheWeek: {
            projectName: "Rialo REX Native Privacy Simulator",
            builder: "gaminggop24",
            twitter: "@gaminggop24",
            description: "An interactive visualizer demonstrating the critical difference between public blockchain execution and Rialo's Native Privacy (REX). Features fully interactive simulation, educational comparisons, and visualizations of real-world use cases like Private DeFi and Authenticated Services.",
            reason: "Built and shipped an interactive privacy simulator that makes Rialo's core tech tangible and understandable for the whole community.",
            views: 0,
            projectLink: "https://privacy-simulator-rialo.vercel.app/",
            githubLink: "",
            image: "https://res.cloudinary.com/duf6r8fhk/image/upload/v1768753341/Screenshot_2026-01-18_215209_xzihic.png"
        }
    },

    "2026-W06": {
        weekLabel: "Week 06",
        dateRange: "Feb 03-09, 2026",
        buildersHub: [
            {
                name: "Blockchain Explorer",
                builder: "mike#4444",
                twitter: "@mike_codes",
                description: "Lightning-fast block explorer with advanced filtering and real-time mempool visualization.",
                tech: ["React", "Node.js", "Redis"],
                status: "building",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                streak: 2,
                featured: false
            },
            {
                name: "Token Swap Aggregator",
                builder: "sarah#7777",
                twitter: "@sarah_defi",
                description: "Multi-DEX aggregator finding best swap rates across 15+ exchanges with MEV protection.",
                tech: ["TypeScript", "Web3", "Ethers"],
                status: "launched",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                streak: 5,
                featured: false
            }
        ],
        sharkTank: [
            {
                name: "DeFi Insurance Protocol",
                builder: "alex#9999",
                twitter: "@alex_insures",
                description: "Decentralized insurance for smart contract risks with community-driven underwriting.",
                tech: ["Solidity", "React", "Chainlink"],
                status: "pitching",
                projectLink: "", // ADD LINK HERE
                githubLink: "", // ADD LINK HERE
                image: "",      // ADD IMAGE PATH HERE
                votes: 42
            }
        ],
        builderOfTheWeek: {
            projectName: "DeFi Dashboard Pro",
            builder: "alice#0001",
            twitter: "@alice_builds",
            description: "Real-time analytics for tracking DeFi portfolios across multiple chains with AI-powered insights.",
            reason: "Launched v2.0 with groundbreaking multi-chain support and reached 8-week consistency.",
            streak: 8,
            views: 234,
            projectLink: "", // ADD LINK HERE
            githubLink: "" // ADD LINK HERE
        }
    }

    // ← ADD NEW WEEKS HERE AT THE TOP of projectsData
};

// ─── Helper functions ────────────────────────────────

function getCurrentWeek() {
    return Object.keys(projectsData)[0]; // first key = most recent
}

function getAllWeeks() {
    return Object.keys(projectsData).map(weekKey => ({
        key: weekKey,
        label: projectsData[weekKey].weekLabel,
        dateRange: projectsData[weekKey].dateRange
    }));
}

function getWeekData(weekKey) {
    return projectsData[weekKey];
}

function getTotalStats() {
    const currentWeek = projectsData[getCurrentWeek()];
    return {
        buildersHubCount: currentWeek.buildersHub.length,
        sharkTankCount: currentWeek.sharkTank.length,
        weekNumber: parseInt(getCurrentWeek().split('-W')[1]),
        totalLaunched: Object.values(projectsData).reduce((sum, week) =>
            sum + week.buildersHub.filter(p => p.status === 'launched').length, 0
        ),
        topStreak: Math.max(...Object.values(projectsData).flatMap(week =>
            week.buildersHub.map(p => p.streak || 0)
        ))
    };
}

// Returns every project (both buildersHub + sharkTank) across all weeks,
// each tagged with weekKey, weekLabel, dateRange, and section ('hub'|'shark').
// Newest week first. Used by all-projects.html.
function getAllProjectsFlat() {
    const result = [];
    for (const weekKey of Object.keys(projectsData)) {
        const week = projectsData[weekKey];
        for (const p of week.buildersHub) {
            result.push({ ...p, weekKey, weekLabel: week.weekLabel, dateRange: week.dateRange, section: 'hub' });
        }
        for (const p of week.sharkTank) {
            result.push({ ...p, weekKey, weekLabel: week.weekLabel, dateRange: week.dateRange, section: 'shark' });
        }
    }
    return result;
}
