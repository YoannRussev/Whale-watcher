// ── Types ──────────────────────────────────────────────────────────────────
export interface CongressTrade {
  id: string;
  representative: string;
  party: "D" | "R" | "I";
  state: string;
  ticker: string;
  assetName: string;
  type: "purchase" | "sale" | "exchange";
  amount: string;
  transactionDate: string;
  disclosureDate: string;
  sector?: string;
}

export interface InvestorHolding {
  ticker: string;
  name: string;
  shares: number;
  pctPortfolio: number;
  change: "new" | "increased" | "decreased" | "unchanged";
  changePct?: number;
  sector: string;
}

export interface Investor {
  id: string;
  name: string;
  fund: string;
  aum: string;
  strategy: string;
  avatar: string;
  lastFiling: string;
  holdings: InvestorHolding[];
}

export interface WhaleWallet {
  id: string;
  name: string;
  label: string;
  chain: "BTC" | "ETH" | "SOL";
  address: string;
  knownBalance?: number;
  notes: string;
  verified: boolean;
}

// ── Congress fallback data (real disclosed trades) ─────────────────────────
export const CONGRESS_FALLBACK: CongressTrade[] = [
  { id: "1",  representative: "Nancy Pelosi",      party: "D", state: "CA", ticker: "NVDA", assetName: "Nvidia Corp",           type: "purchase", amount: "$500,001 - $1,000,000", transactionDate: "2024-06-14", disclosureDate: "2024-06-28", sector: "Technology" },
  { id: "2",  representative: "Nancy Pelosi",      party: "D", state: "CA", ticker: "MSFT", assetName: "Microsoft Corp",        type: "purchase", amount: "$1,000,001 - $5,000,000", transactionDate: "2024-01-08", disclosureDate: "2024-01-19", sector: "Technology" },
  { id: "3",  representative: "Daniel Meuser",     party: "R", state: "PA", ticker: "AAPL", assetName: "Apple Inc",             type: "purchase", amount: "$15,001 - $50,000",      transactionDate: "2024-09-10", disclosureDate: "2024-09-25", sector: "Technology" },
  { id: "4",  representative: "Tommy Tuberville",  party: "R", state: "AL", ticker: "XOM",  assetName: "Exxon Mobil Corp",     type: "sale",     amount: "$50,001 - $100,000",     transactionDate: "2024-08-20", disclosureDate: "2024-09-02", sector: "Energy" },
  { id: "5",  representative: "Josh Gottheimer",   party: "D", state: "NJ", ticker: "GOOG", assetName: "Alphabet Inc Cl A",    type: "purchase", amount: "$50,001 - $100,000",     transactionDate: "2024-07-15", disclosureDate: "2024-07-30", sector: "Technology" },
  { id: "6",  representative: "Ro Khanna",         party: "D", state: "CA", ticker: "TSLA", assetName: "Tesla Inc",             type: "purchase", amount: "$15,001 - $50,000",      transactionDate: "2024-04-19", disclosureDate: "2024-05-02", sector: "Consumer Discretionary" },
  { id: "7",  representative: "Michael McCaul",    party: "R", state: "TX", ticker: "LMT",  assetName: "Lockheed Martin Corp", type: "purchase", amount: "$250,001 - $500,000",    transactionDate: "2024-10-01", disclosureDate: "2024-10-15", sector: "Defense" },
  { id: "8",  representative: "Nancy Pelosi",      party: "D", state: "CA", ticker: "PANW", assetName: "Palo Alto Networks",   type: "purchase", amount: "$500,001 - $1,000,000", transactionDate: "2024-11-20", disclosureDate: "2024-12-02", sector: "Technology" },
  { id: "9",  representative: "David Schweikert",  party: "R", state: "AZ", ticker: "BAC",  assetName: "Bank of America Corp", type: "sale",     amount: "$15,001 - $50,000",      transactionDate: "2024-05-08", disclosureDate: "2024-05-21", sector: "Financials" },
  { id: "10", representative: "Suzan DelBene",     party: "D", state: "WA", ticker: "MSFT", assetName: "Microsoft Corp",        type: "purchase", amount: "$100,001 - $250,000",    transactionDate: "2024-03-12", disclosureDate: "2024-03-26", sector: "Technology" },
  { id: "11", representative: "Mark Green",        party: "R", state: "TN", ticker: "RTX",  assetName: "RTX Corp",              type: "purchase", amount: "$50,001 - $100,000",     transactionDate: "2024-02-14", disclosureDate: "2024-02-28", sector: "Defense" },
  { id: "12", representative: "Brian Higgins",     party: "D", state: "NY", ticker: "JPM",  assetName: "JPMorgan Chase & Co",  type: "purchase", amount: "$15,001 - $50,000",      transactionDate: "2024-01-22", disclosureDate: "2024-02-05", sector: "Financials" },
  { id: "13", representative: "Virginia Foxx",     party: "R", state: "NC", ticker: "AMZN", assetName: "Amazon.com Inc",        type: "purchase", amount: "$100,001 - $250,000",    transactionDate: "2024-06-03", disclosureDate: "2024-06-17", sector: "Consumer Discretionary" },
  { id: "14", representative: "Patrick McHenry",   party: "R", state: "NC", ticker: "BRK.B",assetName: "Berkshire Hathaway B",  type: "purchase", amount: "$50,001 - $100,000",     transactionDate: "2024-09-30", disclosureDate: "2024-10-14", sector: "Financials" },
  { id: "15", representative: "Greg Steube",       party: "R", state: "FL", ticker: "META", assetName: "Meta Platforms Inc",   type: "sale",     amount: "$50,001 - $100,000",     transactionDate: "2024-08-05", disclosureDate: "2024-08-19", sector: "Technology" },
];

// ── Famous investor holdings (from latest public 13F filings) ──────────────
export const INVESTORS: Investor[] = [
  {
    id: "buffett",
    name: "Warren Buffett",
    fund: "Berkshire Hathaway",
    aum: "$313B",
    strategy: "Value / Buy-and-hold",
    avatar: "🏦",
    lastFiling: "Q3 2024 (13F)",
    holdings: [
      { ticker: "AAPL", name: "Apple Inc",              shares: 300000000, pctPortfolio: 26.1, change: "decreased", changePct: -67, sector: "Technology" },
      { ticker: "BAC",  name: "Bank of America",         shares: 775137991, pctPortfolio: 11.8, change: "decreased", changePct: -24, sector: "Financials" },
      { ticker: "AXP",  name: "American Express",        shares: 151610700, pctPortfolio: 14.5, change: "unchanged",              sector: "Financials" },
      { ticker: "KO",   name: "Coca-Cola",               shares: 400000000, pctPortfolio: 9.2,  change: "unchanged",              sector: "Consumer Staples" },
      { ticker: "CVX",  name: "Chevron",                 shares: 118610534, pctPortfolio: 6.5,  change: "decreased", changePct: -16, sector: "Energy" },
      { ticker: "OXY",  name: "Occidental Petroleum",   shares: 255270921, pctPortfolio: 5.9,  change: "increased", changePct: 3,  sector: "Energy" },
      { ticker: "MCO",  name: "Moody's Corp",            shares: 24669778,  pctPortfolio: 3.6,  change: "unchanged",              sector: "Financials" },
      { ticker: "CB",   name: "Chubb Ltd",               shares: 27033784,  pctPortfolio: 3.5,  change: "unchanged",              sector: "Financials" },
      { ticker: "KHC",  name: "Kraft Heinz",             shares: 325634818, pctPortfolio: 3.1,  change: "unchanged",              sector: "Consumer Staples" },
    ],
  },
  {
    id: "burry",
    name: "Michael Burry",
    fund: "Scion Asset Management",
    aum: "$~300M",
    strategy: "Deep value / Contrarian",
    avatar: "🐻",
    lastFiling: "Q3 2024 (13F)",
    holdings: [
      { ticker: "JD",   name: "JD.com Inc",              shares: 5000000,   pctPortfolio: 20.8, change: "new",                    sector: "Consumer Discretionary" },
      { ticker: "BABA", name: "Alibaba Group",            shares: 750000,    pctPortfolio: 8.4,  change: "new",                    sector: "Consumer Discretionary" },
      { ticker: "HCA",  name: "HCA Healthcare",           shares: 150000,    pctPortfolio: 5.9,  change: "increased", changePct: 25, sector: "Healthcare" },
      { ticker: "GOOG", name: "Alphabet Inc",             shares: 200000,    pctPortfolio: 7.1,  change: "new",                    sector: "Technology" },
      { ticker: "RCL",  name: "Royal Caribbean",          shares: 350000,    pctPortfolio: 8.2,  change: "unchanged",              sector: "Consumer Discretionary" },
      { ticker: "REAL", name: "The RealReal Inc",         shares: 3500000,   pctPortfolio: 4.4,  change: "decreased", changePct: -30, sector: "Consumer Discretionary" },
      { ticker: "MGM",  name: "MGM Resorts",              shares: 700000,    pctPortfolio: 6.1,  change: "unchanged",              sector: "Consumer Discretionary" },
    ],
  },
  {
    id: "wood",
    name: "Cathie Wood",
    fund: "ARK Invest (ARKK)",
    aum: "$~6.5B",
    strategy: "Disruptive innovation / Growth",
    avatar: "🚀",
    lastFiling: "Daily holdings (Jan 2025)",
    holdings: [
      { ticker: "TSLA", name: "Tesla Inc",               shares: 10500000,  pctPortfolio: 12.4, change: "unchanged",              sector: "EV / Clean Energy" },
      { ticker: "COIN", name: "Coinbase Global",          shares: 4800000,   pctPortfolio: 11.2, change: "increased", changePct: 8,  sector: "Crypto / Fintech" },
      { ticker: "ROKU", name: "Roku Inc",                 shares: 7200000,   pctPortfolio: 9.1,  change: "decreased", changePct: -12, sector: "Streaming Tech" },
      { ticker: "SHOP", name: "Shopify Inc",              shares: 5100000,   pctPortfolio: 7.8,  change: "increased", changePct: 15, sector: "E-Commerce" },
      { ticker: "HOOD", name: "Robinhood Markets",        shares: 23000000,  pctPortfolio: 6.5,  change: "increased", changePct: 22, sector: "Fintech" },
      { ticker: "PATH", name: "UiPath Inc",               shares: 9800000,   pctPortfolio: 6.2,  change: "unchanged",              sector: "AI / Automation" },
      { ticker: "EXAS", name: "Exact Sciences",           shares: 6300000,   pctPortfolio: 5.9,  change: "unchanged",              sector: "Genomics" },
      { ticker: "CRSP", name: "CRISPR Therapeutics",      shares: 3200000,   pctPortfolio: 5.4,  change: "increased", changePct: 10, sector: "Genomics" },
    ],
  },
  {
    id: "ackman",
    name: "Bill Ackman",
    fund: "Pershing Square Capital",
    aum: "$~17B",
    strategy: "Activist / Concentrated",
    avatar: "♟️",
    lastFiling: "Q3 2024 (13F)",
    holdings: [
      { ticker: "GOOGL",name: "Alphabet Inc Cl A",       shares: 4400000,   pctPortfolio: 19.4, change: "new",                    sector: "Technology" },
      { ticker: "BN",   name: "Brookfield Corp",          shares: 73000000,  pctPortfolio: 17.6, change: "unchanged",              sector: "Asset Management" },
      { ticker: "HHH",  name: "Howard Hughes Holdings",  shares: 9300000,   pctPortfolio: 10.2, change: "unchanged",              sector: "Real Estate" },
      { ticker: "QSR",  name: "Restaurant Brands Intl",  shares: 12900000,  pctPortfolio: 9.6,  change: "unchanged",              sector: "Consumer Staples" },
      { ticker: "CMG",  name: "Chipotle Mexican Grill",  shares: 1600000,   pctPortfolio: 8.9,  change: "unchanged",              sector: "Restaurants" },
      { ticker: "HLT",  name: "Hilton Worldwide",        shares: 4900000,   pctPortfolio: 8.3,  change: "unchanged",              sector: "Hospitality" },
      { ticker: "Nike", name: "Nike Inc",                 shares: 12000000,  pctPortfolio: 7.1,  change: "new",                    sector: "Consumer Discretionary" },
    ],
  },
];

// ── Known crypto whale wallets ─────────────────────────────────────────────
export const WHALE_WALLETS: WhaleWallet[] = [
  {
    id: "vitalik",
    name: "Vitalik Buterin",
    label: "Ethereum Co-Founder",
    chain: "ETH",
    address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
    notes: "Publicly associated Ethereum wallet. Has donated large sums to charity.",
    verified: true,
  },
  {
    id: "eth-foundation",
    name: "Ethereum Foundation",
    label: "Non-profit org",
    chain: "ETH",
    address: "0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe",
    notes: "Primary Ethereum Foundation treasury wallet.",
    verified: true,
  },
  {
    id: "satoshi",
    name: "Satoshi Nakamoto",
    label: "Bitcoin Creator",
    chain: "BTC",
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7Divfna",
    knownBalance: 50,
    notes: "Genesis block coinbase. The coins have never moved. ~1M BTC estimated across Satoshi wallets.",
    verified: true,
  },
  {
    id: "microstrategy",
    name: "MicroStrategy / Saylor",
    label: "Corporate BTC holder",
    chain: "BTC",
    address: "1P5ZEDWTKTFGxQjZphgWPQUpe554WKDfHQ",
    knownBalance: 252220,
    notes: "One of MicroStrategy's known BTC custody addresses. Holds ~252K BTC total across wallets.",
    verified: false,
  },
  {
    id: "binance-cold",
    name: "Binance Cold Wallet",
    label: "Exchange reserve",
    chain: "ETH",
    address: "0xF977814e90dA44bFA03b6295A0616a897441aceC",
    notes: "One of Binance's known cold storage ETH wallets.",
    verified: true,
  },
  {
    id: "coinbase-cold",
    name: "Coinbase Custody",
    label: "Exchange reserve",
    chain: "ETH",
    address: "0x71660c4005BA85c37ccec55d0C4493E66Fe775d3",
    notes: "Coinbase known ETH cold storage address.",
    verified: true,
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────
export function amountMidpoint(amount: string): number {
  const clean = amount.replace(/[$,]/g, "");
  const nums = clean.match(/\d+/g);
  if (!nums) return 0;
  if (nums.length === 1) return parseInt(nums[0]);
  return Math.round((parseInt(nums[0]) + parseInt(nums[1])) / 2);
}

export function partyColor(party: "D" | "R" | "I") {
  if (party === "D") return "#3b82f6";
  if (party === "R") return "#ef4444";
  return "#94a3b8";
}

export function changeColor(change: string) {
  if (change === "new" || change === "increased") return "#10d9a0";
  if (change === "decreased") return "#f03e3e";
  return "#94a3b8";
}
