/* -------------------------------------------------------------
   THE ANALYST DESK - APPLICATION SCRIPT
------------------------------------------------------------- */

// Default Configurations & Sector Watchlists
const DEFAULT_WATCHLISTS = [
    {
        name: "Nifty Bank",
        stocks: [
            { ticker: "HDFC BANK", price: "1,645.20", change: "+0.85%", up: true },
            { ticker: "ICICI BANK", price: "1,120.40", change: "-0.30%", up: false },
            { ticker: "SBI", price: "830.15", change: "+1.40%", up: true },
            { ticker: "AXIS BANK", price: "1,085.60", change: "-0.95%", up: false }
        ]
    },
    {
        name: "Nifty IT",
        stocks: [
            { ticker: "TCS", price: "3,850.00", change: "+1.12%", up: true },
            { ticker: "INFOSYS", price: "1,490.50", change: "+0.45%", up: true },
            { ticker: "WIPRO", price: "462.80", change: "-1.20%", up: false },
            { ticker: "HCL TECH", price: "1,340.25", change: "+0.15%", up: true }
        ]
    },
    {
        name: "Nifty Auto",
        stocks: [
            { ticker: "TATA MOTORS", price: "955.70", change: "+3.25%", up: true },
            { ticker: "M&M", price: "2,420.00", change: "+1.80%", up: true },
            { ticker: "MARUTI", price: "12,150.00", change: "-0.40%", up: false }
        ]
    }
];

// Live Academy Lessons Database (Self-Teaching Courseware)
const ACADEMY_LESSONS = {
    "0": {
        title: "Lesson 0: Charting Foundations & The Probability Mindset",
        concept: `
            <strong>Concept: The Game of Probabilities</strong><br><br>
            Textbooks teach you that indicators "predict" the price. In the live market, this is false. Prices move based on supply and demand (buyers vs. sellers). Indicators simply summarize who is winning the battle.<br><br>
            As a research analyst, your job is not to be a fortune teller. Your job is to find setups where the probability of a move is in your favor, and the risk is mathematically defined.<br><br>
            <strong>The Three Foundations of a Chart Setup:</strong><br>
            1. <strong>Structure (The 'Where')</strong>: Horizontal support/resistance zones. Where has the price turned back before?<br>
            2. <strong>Momentum (The 'When')</strong>: Speed of movement (RSI range, EMA slopes). Is the momentum shifting in favor of the buyers/sellers?<br>
            3. <strong>Validation (The 'Who')</strong>: Volume. Are institutions committing large capital at this price, or is it just retail noise? High volume validates price breakouts; low volume flags fakeouts.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Open a live chart (e.g. Reliance, TCS, or BTCUSD demo). Check its current EOD candle. Analyze if the three foundations (Structure, Momentum, and Volume) align for a setup.",
        fields: [
            { id: "asg-ticker", label: "Ticker Symbol Analyzed:", type: "text", placeholder: "e.g., RELIANCE", required: true },
            { id: "asg-structure", label: "Structure Check: Is price near a key support or resistance level?", type: "select", options: ["Near Major Support Level (Looking to Buy)", "Near Major Resistance Level (Looking to Sell/Short)", "In the Middle of No-Man's Land (No Setup)"], required: true },
            { id: "asg-momentum", label: "Momentum Check: Where is Daily RSI and what is the EMA trend?", type: "select", options: ["Bullish Momentum (RSI > 50 / above 50 EMA)", "Bearish Momentum (RSI < 50 / below 50 EMA)", "Neutral / Sideways Momentum"], required: true },
            { id: "asg-volume", label: "Volume Check: Is the volume expanding or below average?", type: "select", options: ["Volume Expanding (Institutional commitment)", "Volume Contracting (Thin retail action)", "Average Volume"], required: true },
            { id: "asg-rationale", label: "State your Confluence Conclusion (Is there a trade setup? Why or why not?):", type: "textarea", placeholder: "e.g., Reliance is near support at 2900, but daily RSI is sloping down at 38 and volume is very low. There is no buyer commitment yet, so I will wait for a hammer candle on high volume before buying.", required: true }
        ]
    },
    "1": {
        title: "Lesson 1: Drawing Price Action Zones (Support & Resistance)",
        concept: `
            <strong>Concept: Zones, Not Lines</strong><br><br>
            In textbook finance, support and resistance are taught as single price points (e.g. "Reliance has support at 2400"). In the real market, this leads to stop-loss hunts. Institutional orders are filled in block ranges. We must draw <strong>zones</strong> that cover the candle wicks (representing rejection) and the candle bodies (consensus).<br><br>
            <strong>Top-Down Timeframe Confluence:</strong><br>
            1. <strong>Weekly Chart</strong>: Identify major structural pivot levels where the price bounced after a multi-month trend.<br>
            2. <strong>Daily Chart</strong>: Fine-tune the zone. Mark swing highs and lows.<br>
            3. <strong>Hourly / 15-Minute Chart</strong>: Watch how price reacts inside the zone. Look for reversal candle patterns (like Hammers or Bullish Engulfing) to trigger trades.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Look at the Nifty 50 or Reliance chart on the live sandbox. Identify the nearest major DAILY support and resistance zones based on current market prices.",
        fields: [
            { id: "asg-ticker", label: "Ticker Symbol Analyzed:", type: "text", placeholder: "e.g., RELIANCE", required: true },
            { id: "asg-current-price", label: "Current Live Price (Rs.):", type: "number", placeholder: "e.g., 2950.40", required: true },
            { id: "asg-support-low", label: "Nearest Support Zone Low Range:", type: "number", placeholder: "e.g., 2900", required: true },
            { id: "asg-support-high", label: "Nearest Support Zone High Range:", type: "number", placeholder: "e.g., 2920", required: true },
            { id: "asg-resistance-low", label: "Nearest Resistance Zone Low Range:", type: "number", placeholder: "e.g., 3010", required: true },
            { id: "asg-resistance-high", label: "Nearest Resistance Zone High Range:", type: "number", placeholder: "e.g., 3030", required: true },
            { id: "asg-rationale", label: "Why did you choose these zones? (Describe the price action touches observed):", type: "textarea", placeholder: "Describe the S/R touches (e.g. Bounced twice from 2900 in May, and rejected from 3020 twice).", required: true }
        ]
    },
    "2": {
        title: "Lesson 2: RSI 60/40 Momentum Confluence",
        concept: `
            <strong>Concept: Cardiff's RSI Range Shifts</strong><br><br>
            The textbook says "RSI > 70 is overbought, RSI < 30 is oversold". In the Indian markets, strong momentum stocks can stay above 70 for months (e.g. PSU bank rallies). Instead, look at the trend ranges:<br><br>
            * <strong>Bull Market Range (RSI 40 - 80)</strong>: The RSI finds support around 40. A drop to 40 is a BUY trigger, not a sell signal. RSI struggles to drop below 40.<br>
            * <strong>Bear Market Range (RSI 20 - 60)</strong>: The RSI struggles to cross 60. Rallies to 60 represent a SHORT/SELL opportunity.<br><br>
            <strong>Momentum Confluence:</strong><br>
            To buy a dip: wait for price to hit a daily horizontal support zone AND wait for the daily RSI to pull back to the 40-45 range, followed by a bullish turn.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Look at the Daily chart of Nifty 50 or TCS. Determine its current RSI (14 period) value and classify the market sentiment based on range shifts.",
        fields: [
            { id: "asg-ticker", label: "Analyzed Ticker Symbol:", type: "text", placeholder: "e.g., NIFTY", required: true },
            { id: "asg-rsi-val", label: "Current Daily RSI (14) Value:", type: "number", placeholder: "e.g., 55.4", required: true },
            { id: "asg-rsi-classification", label: "RSI Range Classification:", type: "select", options: ["Bull Market Range (40-80, finding support at 40)", "Bear Market Range (20-60, finding resistance at 60)", "Sideways / Choppy Range (oscillating around 50)"], required: true },
            { id: "asg-action-plan", label: "Trading Action Plan (Based on RSI):", type: "textarea", placeholder: "e.g. RSI is at 42, which is the bull market support range. I will look for buying opportunities if price prints a reversal candlestick.", required: true }
        ]
    },
    "3": {
        title: "Lesson 3: Moving Averages (Slope & Dynamic Pullbacks)",
        concept: `
            <strong>Concept: The Institutional Line in the Sand</strong><br><br>
            We use the <strong>50 EMA</strong> for swing trend direction and the <strong>200 EMA</strong> as the institutional support line. But the most important rule is the <strong>Slope of the EMA</strong>:<br><br>
            * <strong>Sloping Upwards</strong>: Strong uptrend. Buy the pullbacks when the price dips to touch the 50 EMA.<br>
            * <strong>Sloping Downwards</strong>: Strong downtrend. Do not try to catch the falling knife.<br>
            * <strong>Flat / Horizontal</strong>: Sideways market. EMAs will generate late crossover signals and cause losses. Turn off EMA signals and trade horizontal support/resistance bounds.<br><br>
            <strong>Crossover Check</strong>: A Golden Crossover (50 EMA crossing above 200 EMA) is bullish only if the 200 EMA itself is sloped upwards or flattening after a long decline.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Select Tata Motors or SBI. Check their 200 EMA and 50 EMA on the Daily chart. Analyze the slope and crossover status.",
        fields: [
            { id: "asg-ticker", label: "Analyzed Ticker Symbol:", type: "text", placeholder: "e.g., SBI", required: true },
            { id: "asg-ema-pos", label: "Where is the price relative to the 50 & 200 EMA?", type: "select", options: ["Above both EMAs (Bullish)", "Below both EMAs (Bearish)", "Between 50 EMA and 200 EMA (Consolidating)"], required: true },
            { id: "asg-ema-slope", label: "What is the slope of the 200 EMA?", type: "select", options: ["Sloping Upwards (Uptrend)", "Sloping Downwards (Downtrend)", "Flat/Horizontal (Sideways Range)"], required: true },
            { id: "asg-ema-logic", label: "EMA Pullback Opportunity:", type: "textarea", placeholder: "e.g., 200 EMA is sloped up at 30 degrees. Price is pulling back to the 50 EMA at Rs. 820. If it holds, it is a high-probability swing buy.", required: true }
        ]
    },
    "4": {
        title: "Lesson 4: Corporate Earnings Quality (YoY & Margins)",
        concept: `
            <strong>Concept: Revenue is Vanity, Profit is Sanity, Margins are Reality</strong><br><br>
            When an Indian company announces quarterly results on the BSE/NSE corporate feed, retail media often screams about Net Profit growth. As an institutional analyst, you must verify the <strong>quality of earnings</strong>:<br><br>
            1. <strong>YoY Growth</strong>: Compare Q4 of this year against Q4 of last year. (Ignores seasonal cycles).<br>
            2. <strong>Operating Profit Margin (OPM)</strong>: Did margins expand or contract? If sales grew 20% but margin dropped from 22% to 15% because raw materials got expensive, the company has no pricing power. The stock will fall.<br>
            3. <strong>Other Income Check</strong>: Ensure a jump in Net Profit is not due to 'Other Income' (like selling land or tax refunds) which is a one-off non-operational gain.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Open Screener.in or NSE announcements. Find the latest quarterly results of TCS or Reliance. Enter their operational performance metrics.",
        fields: [
            { id: "asg-ticker", label: "Analyzed Company (e.g. TCS, RELIANCE):", type: "text", placeholder: "e.g., TCS", required: true },
            { id: "asg-quarter", label: "Quarter Analyzed (e.g. Q4FY26):", type: "text", placeholder: "e.g., Q4FY26", required: true },
            { id: "asg-sales-yoy", label: "Sales/Revenue YoY Growth (%):", type: "number", placeholder: "e.g., 8.5", required: true },
            { id: "asg-opm-curr", label: "Current Quarter OPM (%):", type: "number", placeholder: "e.g., 24.2", required: true },
            { id: "asg-opm-prev", label: "Same Quarter Previous Year OPM (%):", type: "number", placeholder: "e.g., 23.5", required: true },
            { id: "asg-earnings-verdict", label: "Earnings Quality Conclusion (Margin Expansion check):", type: "select", options: ["High Quality (OPM expanded YoY + Sales grew)", "Medium Quality (Sales grew but OPM contracted due to costs)", "Low Quality (Revenue stagnant or one-off Other Income boost)"], required: true },
            { id: "asg-earnings-details", label: "Write a short summary of the financial results:", type: "textarea", placeholder: "e.g., TCS sales grew 8% YoY. Margins expanded by 70 bps due to better employee utilization. This is a high-quality operational beat.", required: true }
        ]
    },
    "5": {
        title: "Lesson 5: FII/DII Sentiment & Market Opening (GIFT Nifty)",
        concept: `
            <strong>Concept: Tracking Institutional Smart Money</strong><br><br>
            Indian retail trades are small. The direction of the NSE Nifty is set by <strong>Foreign Institutional Investors (FIIs)</strong> and <strong>Domestic Institutional Investors (DIIs)</strong>. Every day after 6:30 PM, the NSE releases FII/DII Net Purchase activity in Rs. Crores.<br><br>
            * **FII Net Buying**: Strong bullish fuel.
            * **FII Net Selling**: Bearish headwind.
            * **GIFT Nifty**: Formerly SGX Nifty, traded in Gujarat's GIFT City. It acts as the market radar before our opening bell at 9:15 AM. If GIFT Nifty is trading up 0.50% at 8:30 AM, expect a Gap-Up open on Nifty 50.
        `,
        assignmentDesc: "<strong>Active Assignment:</strong> Look up previous session's FII/DII net data and check GIFT Nifty's current price trend to predict the next market opening direction.",
        fields: [
            { id: "asg-date", label: "Date of Analysis:", type: "text", placeholder: "e.g., 2026-06-18", required: true },
            { id: "asg-fii-val", label: "FII Net Purchase Value (Rs. Crores):", type: "number", placeholder: "e.g., -1240.50 (use negative for net selling)", required: true },
            { id: "asg-dii-val", label: "DII Net Purchase Value (Rs. Crores):", type: "number", placeholder: "e.g., 1850.30", required: true },
            { id: "asg-gift-nifty", label: "GIFT Nifty Trend (at 8:30 AM or current):", type: "select", options: ["Trading Up (Bullish Opening Expected)", "Trading Down (Bearish Opening Expected)", "Flat (Neutral Consolidation Expected)"], required: true },
            { id: "asg-market-outlook", label: "Write your opening market thesis:", type: "textarea", placeholder: "e.g., FIIs sold Rs 1240 Cr but DIIs supported with Rs 1850 Cr. GIFT Nifty is flat. I expect a neutral to slightly positive opening on Nifty 50 with stock-specific actions in IT.", required: true }
        ]
    }
};

const DEFAULT_PRE_MARKET = [
    { id: "pre-1", title: "Check GIFT Nifty / SGX Nifty IX opening price", desc: "If trading +/- 0.50%, expect a gap opening on the NSE Nifty 50 index at 09:15 AM." },
    { id: "pre-2", title: "Monitor FII / DII net flows (previous EOD)", desc: "Heavy FII net selling (> Rs. 1500 Cr) indicates institutional selling pressure; approach buys with caution." },
    { id: "pre-3", title: "Scan overnight sector news and macro cues", desc: "Check Brent Crude oil prices (affects paint/OMC stocks), US markets (affects IT), and metal prices." },
    { id: "pre-4", title: "Mark immediate Daily Support & Resistance zones", desc: "Draw EOD levels for Nifty 50 and Bank Nifty before the pre-open session starts at 09:00 AM." },
    { id: "pre-5", title: "Review scheduled corporate actions / result calendars", desc: "Check which Nifty heavyweight companies are reporting earnings today to prepare for volatility." }
];

const DEFAULT_POST_MARKET = [
    { id: "post-1", title: "Log all paper trades in the Execution Journal", desc: "Ensure entry price, stop loss, and targets are locked in with detailed logic." },
    { id: "post-2", title: "Scan watchlists for Sectoral Relative Strength", desc: "Identify sectors that remained green or closed near daily highs even if Nifty 50 closed in the red." },
    { id: "post-3", title: "Check NSE/BSE corporate filings (released post-3:30 PM)", desc: "Read immediate quarterly earnings statements and promoter bulk/block trade files." },
    { id: "post-4", title: "Audit triggered stops and targets", desc: "Review what went wrong on hit SLs and see if targets were prematurely closed due to fear." },
    { id: "post-5", title: "Draw EOD candle levels for primary watchlist", desc: "Update daily charts to see if key swing levels were broken or formed bullish/bearish candle wicks." }
];

const INDICATOR_DETAILS = {
    rsi: {
        title: "Relative Strength Index (RSI - 14 Period)",
        points: [
            "<strong>Indian Context Rule (Andrew Cardwell 60/40)</strong>: Forget textbook 70/30 rules. In a strong Indian bull trend, RSI finds support at 40 and rallies up to 80. In a bear trend, it fails at 60 and slides to 20.",
            "<strong>Divergence Signal</strong>: When Nifty makes a new higher high but RSI makes a lower high, it is a Bearish Divergence—expect a correction.",
            "<strong>Whip-saws (When it fails)</strong>: In a tight consolidative index range, RSI oscillates around 50, creating false breakout signals.",
            "<strong>Confluence Formula</strong>: RSI touches 40 support + Daily chart touches 50 EMA + bullish engulfing candle on 15m chart."
        ]
    },
    ema: {
        title: "Exponential Moving Averages (50 EMA & 200 EMA)",
        points: [
            "<strong>Trend Identifier</strong>: 200 EMA is the institutional trend boundary. If price is above 200 EMA, look only for buying setups.",
            "<strong>Golden Crossover</strong>: 50 EMA crossing above 200 EMA on the Daily chart confirms a long-term structural bull run.",
            "<strong>Sideways Whiplash</strong>: When the 200 EMA slope is flat, moving average crossovers are useless. Price will repeatedly cut through them.",
            "<strong>Dynamic Support</strong>: In strong trending stocks, buy pullbacks to the 50 EMA only if it lines up with an old horizontal breakout level."
        ]
    },
    macd: {
        title: "Moving Average Convergence Divergence (MACD)",
        points: [
            "<strong>Histogram Utility</strong>: The histogram represents the speed of price momentum. If dark red bars begin turning light red, momentum is slowing—a trend reversal warning.",
            "<strong>Signal Line Crossovers</strong>: Focus on signal crossovers that occur far away from the zero line; they represent higher probability exhaustion rebounds.",
            "<strong>Sideways Failure</strong>: MACD is a trend-following indicator. In choppy ranges, it lags behind the actual price turns, making you buy highs and short lows."
        ]
    },
    bb: {
        title: "Bollinger Bands (20 Period, 2 SD)",
        points: [
            "<strong>The Squeeze</strong>: When the upper and lower bands contract tightly, it means a massive breakout is coming. Buy the direction of the candle that closes outside the bands with elevated volume.",
            "<strong>Band Walking</strong>: Strong momentum stocks can climb along the upper band for weeks. Never attempt to short a stock just because it is touching the upper band.",
            "<strong>Mean Reversion</strong>: In a sideways range, buy at the lower band and exit at the upper band."
        ]
    },
    vp: {
        title: "Volume Profile (Visible Range - VRVP)",
        points: [
            "<strong>Point of Control (POC)</strong>: The red line representing the absolute highest volume traded in the chart window. It acts as an incredibly powerful price magnet.",
            "<strong>Low Volume Nodes (LVN)</strong>: Thin volume zones. Price moves extremely fast through these areas because there is little trading resistance.",
            "<strong>Value Area (VA)</strong>: The range (VAH to VAL) where 70% of the trading volume took place. Buying below VAL in an uptrend offers high-probability setups."
        ]
    }
};

// Application State Management
class AppState {
    constructor() {
        this.checklists = {
            preMarket: this.loadData("preMarketChecklist", DEFAULT_PRE_MARKET.map(item => ({ ...item, checked: false }))),
            postMarket: this.loadData("postMarketChecklist", DEFAULT_POST_MARKET.map(item => ({ ...item, checked: false })))
        };
        this.academyPortfolio = this.loadData("academyPortfolio", []);
        this.sandboxLogs = this.loadData("sandboxLogs", []);
        this.scoredAssets = this.loadData("scoredAssets", [
            // Pre-populated examples
            {
                ticker: "TCS",
                sector: "IT",
                pe: 29.5,
                industryPe: 28.0,
                roce: 42.1,
                de: 0.02,
                opm: 24.5,
                pledge: 0,
                score: 10,
                grade: "Excellent",
                gradeClass: "grade-excellent",
                recommendation: "HIGH QUALITY (HODL Grade)"
            },
            {
                ticker: "RELIANCE",
                sector: "Others",
                pe: 26.2,
                industryPe: 22.0,
                roce: 12.5,
                de: 0.38,
                opm: 16.8,
                pledge: 0,
                score: 8.5,
                grade: "Excellent",
                gradeClass: "grade-excellent",
                recommendation: "HIGH QUALITY (HODL Grade)"
            }
        ]);
        this.tradeJournal = this.loadData("tradeJournal", [
            // Pre-populated swing trade example
            {
                id: "trade-init-1",
                date: "2026-06-18 10:45",
                ticker: "TATA MOTORS",
                type: "Swing Buy",
                entry: 950.00,
                sl: 920.00,
                target: 1010.00,
                rr: "2.00",
                logic: "Price pulled back to the rising 50 EMA on daily chart. Forming a hammer candlestick. RSI is bouncing from 42 bull-support. Risking 30 points to gain 60 points.",
                status: "Active"
            }
        ]);
        this.activeSymbol = "NSE:NIFTY";
        this.tvWidget = null;
        this.unresolvedQueries = this.loadData("unresolvedQueries", []);
    }

    loadData(key, defaultValue) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error(`Failed to load key: ${key}`, e);
            return defaultValue;
        }
    }

    saveData(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error(`Failed to save key: ${key}`, e);
        }
    }

    updateChecklist(type, itemId, checked) {
        const list = type === "pre" ? this.checklists.preMarket : this.checklists.postMarket;
        const item = list.find(i => i.id === itemId);
        if (item) {
            item.checked = checked;
            this.saveData(type === "pre" ? "preMarketChecklist" : "postMarketChecklist", list);
        }
    }

    addAcademySubmission(submission) {
        const newSub = {
            id: 'sub-' + Date.now(),
            date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }).substring(0, 16),
            ...submission,
            status: "Approved by Mentor"
        };
        this.academyPortfolio.unshift(newSub);
        this.saveData("academyPortfolio", this.academyPortfolio);
        return newSub;
    }

    deleteAcademySubmission(id) {
        this.academyPortfolio = this.academyPortfolio.filter(s => s.id !== id);
        this.saveData("academyPortfolio", this.academyPortfolio);
    }

    clearAcademyPortfolio() {
        this.academyPortfolio = [];
        this.saveData("academyPortfolio", []);
    }

    addSandboxLog(symbol, observation, indicator) {
        const newLog = {
            id: 'log-' + Date.now(),
            time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            symbol: symbol.toUpperCase(),
            indicator: indicator,
            observation: observation
        };
        this.sandboxLogs.unshift(newLog);
        this.saveData("sandboxLogs", this.sandboxLogs);
        return newLog;
    }

    deleteSandboxLog(id) {
        this.sandboxLogs = this.sandboxLogs.filter(log => log.id !== id);
        this.saveData("sandboxLogs", this.sandboxLogs);
    }

    addScoredAsset(asset) {
        this.scoredAssets.unshift(asset);
        this.saveData("scoredAssets", this.scoredAssets);
    }

    deleteScoredAsset(ticker) {
        this.scoredAssets = this.scoredAssets.filter(asset => asset.ticker.toUpperCase() !== ticker.toUpperCase());
        this.saveData("scoredAssets", this.scoredAssets);
    }

    addTrade(trade) {
        this.tradeJournal.unshift(trade);
        this.saveData("tradeJournal", this.tradeJournal);
    }

    updateTradeStatus(tradeId, status) {
        const trade = this.tradeJournal.find(t => t.id === tradeId);
        if (trade) {
            trade.status = status;
            this.saveData("tradeJournal", this.tradeJournal);
        }
    }

    deleteTrade(tradeId) {
        this.tradeJournal = this.tradeJournal.filter(t => t.id !== tradeId);
        this.saveData("tradeJournal", this.tradeJournal);
    }

    clearJournal() {
        this.tradeJournal = [];
        this.saveData("tradeJournal", []);
    }

    addUnresolvedQuery(question) {
        const newQuery = {
            id: 'query-' + Date.now(),
            time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            question: question
        };
        this.unresolvedQueries.unshift(newQuery);
        this.saveData("unresolvedQueries", this.unresolvedQueries);
        return newQuery;
    }

    deleteUnresolvedQuery(id) {
        this.unresolvedQueries = this.unresolvedQueries.filter(q => q.id !== id);
        this.saveData("unresolvedQueries", this.unresolvedQueries);
    }

    resetAll() {
        localStorage.clear();
        window.location.reload();
    }

    importState(importedData) {
        try {
            if (importedData.preMarketChecklist) this.saveData("preMarketChecklist", importedData.preMarketChecklist);
            if (importedData.postMarketChecklist) this.saveData("postMarketChecklist", importedData.postMarketChecklist);
            if (importedData.academyPortfolio) this.saveData("academyPortfolio", importedData.academyPortfolio);
            if (importedData.sandboxLogs) this.saveData("sandboxLogs", importedData.sandboxLogs);
            if (importedData.scoredAssets) this.saveData("scoredAssets", importedData.scoredAssets);
            if (importedData.tradeJournal) this.saveData("tradeJournal", importedData.tradeJournal);
            if (importedData.unresolvedQueries) this.saveData("unresolvedQueries", importedData.unresolvedQueries);
            return true;
        } catch (e) {
            console.error("Import failed", e);
            return false;
        }
    }

    exportState() {
        return {
            preMarketChecklist: this.checklists.preMarket,
            postMarketChecklist: this.checklists.postMarket,
            academyPortfolio: this.academyPortfolio,
            sandboxLogs: this.sandboxLogs,
            scoredAssets: this.scoredAssets,
            tradeJournal: this.tradeJournal,
            unresolvedQueries: this.unresolvedQueries
        };
    }
}

// Global App Instance
const state = new AppState();

// -------------------------------------------------------------
// CORE INTERFACE CONTROLLERS
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    setupTabRouting();
    setupClock();
    setupWatchlists();
    setupChecklists();
    setupAcademy();
    setupTradingViewWidget();
    setupSandboxPlayground();
    setupScorecardEngine();
    setupJournalEngine();
    setupQueryDesk();
    setupDataActions();
}

// 1. Tab Navigation
function setupTabRouting() {
    const navItems = document.querySelectorAll(".nav-item");
    const tabPanels = document.querySelectorAll(".tab-panel");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetTab = item.getAttribute("data-tab");

            // Deactivate active links & panels
            navItems.forEach(nav => nav.classList.remove("active"));
            tabPanels.forEach(panel => panel.classList.remove("active"));

            // Activate target
            item.classList.add("active");
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add("active");
            }

            // Specific lazy loads
            if (targetTab === "tab-sandbox") {
                // Ensure TV widget matches current layout dimensions on tab reveal
                setTimeout(() => {
                    setupTradingViewWidget();
                }, 100);
            }
        });
    });
}

// 2. NSE/BSE Clock and Market Status Handler
function setupClock() {
    const marketTimeEl = document.getElementById("market-time");
    const marketStatusEl = document.getElementById("market-status");

    function updateMarketClock() {
        // Since we are working in Indian Market Context, let's render Indian Standard Time
        const now = new Date();
        const options = {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        const formatter = new Intl.DateTimeFormat('en-US', options);
        const timeStr = formatter.format(now);
        marketTimeEl.textContent = timeStr;

        // Check if market is open (9:15 AM to 3:30 PM, Mon-Fri)
        const day = now.getDay(); // Sunday = 0, Monday = 1, ... Saturday = 6
        const parts = timeStr.split(":");
        const hour = parseInt(parts[0], 10);
        const minute = parseInt(parts[1], 10);
        const timeValue = hour * 60 + minute; // total minutes elapsed in day

        const isWeekDay = day >= 1 && day <= 5;
        const preMarketRange = timeValue >= 510 && timeValue < 555; // 8:30 AM to 9:15 AM
        const liveMarketRange = timeValue >= 555 && timeValue < 930; // 9:15 AM to 3:30 PM
        const postMarketRange = timeValue >= 930 && timeValue < 975; // 3:30 PM to 4:15 PM

        if (isWeekDay && liveMarketRange) {
            marketStatusEl.className = "status-indicator live";
            marketStatusEl.textContent = "LIVE";
        } else if (isWeekDay && preMarketRange) {
            marketStatusEl.className = "status-indicator pre-market";
            marketStatusEl.textContent = "PRE-MARKET";
        } else if (isWeekDay && postMarketRange) {
            marketStatusEl.className = "status-indicator pre-market"; // Use orange/yellow theme for post-market
            marketStatusEl.textContent = "POST-MARKET";
        } else {
            marketStatusEl.className = "status-indicator closed";
            marketStatusEl.textContent = "CLOSED";
        }
    }

    updateMarketClock();
    setInterval(updateMarketClock, 1000);
}

// 3. Watchlists Populating
function setupWatchlists() {
    const watchlistsContainer = document.getElementById("sidebar-watchlists");
    watchlistsContainer.innerHTML = "";

    DEFAULT_WATCHLISTS.forEach(sector => {
        const sectorEl = document.createElement("div");
        sectorEl.className = "watchlist-sector";

        const titleEl = document.createElement("div");
        titleEl.className = "watchlist-sector-title";
        titleEl.innerHTML = `<span>${sector.name}</span> <i class="fa-solid fa-chevron-down small"></i>`;

        const stocksEl = document.createElement("div");
        stocksEl.className = "watchlist-stocks";

        // Accordion expand/collapse on title click
        titleEl.addEventListener("click", () => {
            const isVisible = stocksEl.style.display !== "none";
            stocksEl.style.display = isVisible ? "none" : "flex";
            titleEl.querySelector("i").className = isVisible ? "fa-solid fa-chevron-right small" : "fa-solid fa-chevron-down small";
        });

        sector.stocks.forEach(stock => {
            const stockRow = document.createElement("div");
            stockRow.className = "watchlist-stock-row";
            
            // Allow clicking a stock in the watchlist to set the sandbox chart ticker!
            stockRow.style.cursor = "pointer";
            stockRow.addEventListener("click", () => {
                const targetSymbol = "NSE:" + stock.ticker.replace(" ", "");
                state.activeSymbol = targetSymbol;
                
                // Highlight button selection in sandbox if open
                document.querySelectorAll(".btn-symbol").forEach(btn => {
                    if (btn.getAttribute("data-symbol") === targetSymbol) {
                        btn.classList.add("active");
                    } else {
                        btn.classList.remove("active");
                    }
                });

                // Update input field in sandbox form
                document.getElementById("sandbox-symbol").value = stock.ticker;

                // Load TradingView
                setupTradingViewWidget();
                
                // Switch to sandbox tab automatically
                document.querySelector('[data-tab="tab-sandbox"]').click();
                showNotification(`Loaded ${stock.ticker} into Chart Sandbox`);
            });

            const changeClass = stock.up ? "change up" : "change down";
            stockRow.innerHTML = `
                <span>${stock.ticker}</span>
                <span class="${changeClass}">${stock.price} (${stock.change})</span>
            `;
            stocksEl.appendChild(stockRow);
        });

        sectorEl.appendChild(titleEl);
        sectorEl.appendChild(stocksEl);
        watchlistsContainer.appendChild(sectorEl);
    });

    document.getElementById("refresh-watchlists").addEventListener("click", () => {
        setupWatchlists();
        showNotification("Watchlists refreshed.");
    });
}

// 4. Checklist Binding
function setupChecklists() {
    const preMarketContainer = document.getElementById("pre-market-checklist");
    const postMarketContainer = document.getElementById("post-market-checklist");

    renderChecklist(preMarketContainer, state.checklists.preMarket, "pre");
    renderChecklist(postMarketContainer, state.checklists.postMarket, "post");
}

function renderChecklist(container, items, type) {
    container.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.className = `checklist-item ${item.checked ? 'checked' : ''}`;
        li.setAttribute("data-id", item.id);

        li.innerHTML = `
            <input type="checkbox" ${item.checked ? 'checked' : ''}>
            <div class="checkbox-custom"></div>
            <div class="checklist-text">
                <div class="checklist-title">${item.title}</div>
                <div class="checklist-desc">${item.desc}</div>
            </div>
        `;

        li.addEventListener("click", (e) => {
            const checkbox = li.querySelector('input[type="checkbox"]');
            const newCheckedState = !checkbox.checked;
            
            checkbox.checked = newCheckedState;
            li.classList.toggle("checked", newCheckedState);
            state.updateChecklist(type, item.id, newCheckedState);

            if (newCheckedState) {
                showNotification(`Checked: ${item.title}`);
            }
        });

        container.appendChild(li);
    });
}

// 5. Live Academy & Assignment Desk Engine
function setupAcademy() {
    const lessonSelect = document.getElementById("lesson-select");
    const lessonBody = document.getElementById("lesson-content-body");
    const dynamicFieldsContainer = document.getElementById("dynamic-assignment-fields");
    const form = document.getElementById("academy-assignment-form");
    const tbody = document.getElementById("portfolio-tbody");
    const btnClear = document.getElementById("btn-clear-portfolio");

    if (!lessonSelect) return;

    // Load lesson content and fields when selection changes
    lessonSelect.addEventListener("change", () => {
        const val = lessonSelect.value;
        const lesson = ACADEMY_LESSONS[val];
        if (lesson) {
            // Render Lesson Concept
            lessonBody.innerHTML = `
                <h3 class="text-white">${lesson.title}</h3>
                <div class="mt-2 text-primary" style="font-size:0.85rem; line-height:1.5;">${lesson.concept}</div>
            `;

            // Render Dynamic Fields
            dynamicFieldsContainer.innerHTML = `
                <div class="info-box accent-box mb-3" style="font-size:0.75rem;">
                    ${lesson.assignmentDesc}
                </div>
            `;

            lesson.fields.forEach(field => {
                const group = document.createElement("div");
                group.className = "form-group";
                group.innerHTML = `<label for="${field.id}">${field.label}</label>`;

                if (field.type === "textarea") {
                    group.innerHTML += `
                        <textarea id="${field.id}" class="form-control" rows="3" placeholder="${field.placeholder}" ${field.required ? 'required' : ''}></textarea>
                    `;
                } else if (field.type === "select") {
                    group.innerHTML += `
                        <select id="${field.id}" class="form-control" ${field.required ? 'required' : ''}>
                            ${field.options.map(opt => `<option value="${opt}">${opt}</option>`).join("")}
                        </select>
                    `;
                } else {
                    group.innerHTML += `
                        <input type="${field.type}" id="${field.id}" class="form-control" placeholder="${field.placeholder || ''}" ${field.required ? 'required' : ''}>
                    `;
                }
                dynamicFieldsContainer.appendChild(group);
            });
        }
    });

    // Submit Assignment Form Handler
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const activeLessonVal = lessonSelect.value;
        const lesson = ACADEMY_LESSONS[activeLessonVal];
        if (!lesson) return;

        // Compile field values
        const data = {};
        let targetStock = "";
        let marketValueStr = "";
        let analysisText = "";

        lesson.fields.forEach(field => {
            const input = document.getElementById(field.id);
            if (input) {
                data[field.id] = input.value;
                
                // Identify key summary fields for the portfolio table
                if (field.id === "asg-ticker" || field.id === "asg-date") {
                    targetStock = input.value.toUpperCase();
                }
                if (field.id === "asg-current-price" || field.id === "asg-rsi-val" || field.id === "asg-fii-val") {
                    marketValueStr = input.value;
                }
                if (field.id === "asg-rationale" || field.id === "asg-action-plan" || field.id === "asg-ema-logic" || field.id === "asg-earnings-details" || field.id === "asg-market-outlook") {
                    analysisText = input.value;
                }
            }
        });

        // Validation checks
        if (analysisText.length < 20) {
            alert("Mentor Review Rule: Your analysis response must be at least 20 characters long to ensure you actually looked at the market data!");
            return;
        }

        const submission = {
            lessonId: activeLessonVal,
            lessonTitle: lesson.title,
            ticker: targetStock || "Market Cues",
            marketValue: marketValueStr || "N/A",
            analysis: analysisText,
            rawFields: data
        };

        state.addAcademySubmission(submission);
        renderPortfolio(tbody);
        updateAcademyProgress();
        form.reset();
        
        // Trigger select change to clear and rebuild inputs
        lessonSelect.dispatchEvent(new Event("change"));
        
        showNotification("Assignment submitted and stamped as APPROVED!");
    });

    // Reset Portfolio
    btnClear.addEventListener("click", () => {
        if (confirm("Are you sure you want to wipe your Academy Portfolio progress?")) {
            state.clearAcademyPortfolio();
            renderPortfolio(tbody);
            updateAcademyProgress();
            showNotification("Portfolio progress cleared.");
        }
    });

    // Initialize display
    lessonSelect.dispatchEvent(new Event("change"));
    renderPortfolio(tbody);
    updateAcademyProgress();
}

function renderPortfolio(tbody) {
    if (!tbody) return;
    tbody.innerHTML = "";

    if (state.academyPortfolio.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No assignments submitted yet. Select a lesson, read the concepts, and complete the live tasks above.</td></tr>`;
        return;
    }

    state.academyPortfolio.forEach(sub => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${sub.date}</td>
            <td><strong>${sub.lessonTitle.split(":")[0]}</strong></td>
            <td><span class="log-item-tag" style="font-size:0.75rem;">${sub.ticker}</span></td>
            <td class="font-bold text-accent">${sub.marketValue}</td>
            <td class="small" style="max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${sub.analysis}">${sub.analysis}</td>
            <td><span class="badge-td up"><i class="fa-solid fa-stamp"></i> STAMPED: ${sub.status}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function updateAcademyProgress() {
    const progressText = document.getElementById("academy-progress-text");
    const progressFill = document.getElementById("academy-progress-fill");
    if (!progressText || !progressFill) return;

    // Count unique lessons completed
    const completedLessonIds = new Set(state.academyPortfolio.map(sub => sub.lessonId));
    const uniqueCount = completedLessonIds.size;
    const pct = Math.round((uniqueCount / 6) * 100);

    progressText.textContent = `${uniqueCount}/6 Lessons Completed (${pct}%)`;
    progressFill.style.width = `${pct}%`;
}

// 6. TradingView Embed Chart Widget
function setupTradingViewWidget() {
    const container = document.getElementById("tradingview-container");
    if (!container) return;

    // Update the external TradingView link
    const openTvBtn = document.getElementById("btn-open-tv");
    if (openTvBtn) {
        openTvBtn.href = `https://in.tradingview.com/chart/?symbol=${state.activeSymbol}`;
    }

    // Destroy existing widget if any, clean container
    container.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.id = "tradingview_chart_frame";
    widgetDiv.style.width = "100%";
    widgetDiv.style.height = "100%";
    container.appendChild(widgetDiv);

    if (typeof TradingView !== "undefined") {
        state.tvWidget = new TradingView.widget({
            width: "100%",
            height: "100%",
            symbol: state.activeSymbol,
            interval: "D",
            timezone: "Asia/Kolkata",
            theme: "dark",
            style: "1",
            locale: "en",
            toolbar_bg: "#10141e",
            enable_publishing: false,
            hide_side_toolbar: false,
            allow_symbol_change: true,
            container_id: "tradingview_chart_frame",
            studies: [
                "RSI@tv-basicstudies",
                "MASimple@tv-basicstudies"
            ],
            // Custom CSS to blend borders
            overrides: {
                "paneProperties.background": "#131722",
                "paneProperties.vertGridProperties.color": "rgba(42, 46, 57, 0)",
                "paneProperties.horzGridProperties.color": "rgba(42, 46, 57, 0)",
            }
        });
    } else {
        container.innerHTML = `<div class="no-logs text-center" style="display:flex;align-items:center;justify-content:center;height:100%;">TradingView Charts Offline. Ensure internet connection.</div>`;
    }
}

// Sandbox Ticker Selectors
const symbolButtons = document.querySelectorAll(".btn-symbol");
symbolButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        symbolButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const symbol = btn.getAttribute("data-symbol");
        state.activeSymbol = symbol;
        
        // Populate symbol textbox
        const cleanTicker = symbol.split(":")[1];
        document.getElementById("sandbox-symbol").value = cleanTicker;
        
        setupTradingViewWidget();
        showNotification(`Chart symbol set to ${cleanTicker}`);
    });
});

// Bind demo chart button
const btnLoadDemo = document.getElementById("btn-load-demo");
if (btnLoadDemo) {
    btnLoadDemo.addEventListener("click", () => {
        state.activeSymbol = "BINANCE:BTCUSDT";
        document.getElementById("sandbox-symbol").value = "BTCUSDT";
        
        // Deactivate active buttons on NSE/BSE selectors
        symbolButtons.forEach(b => b.classList.remove("active"));
        
        setupTradingViewWidget();
        showNotification("Loaded BTCUSD demo chart. Indicators should render successfully now!");
    });
}

// 7. Sandbox Playgrounds & Observations Logging
function setupSandboxPlayground() {
    const indicatorSelect = document.getElementById("indicator-select");
    const infoBox = document.getElementById("indicator-info-box");
    const logForm = document.getElementById("sandbox-log-form");
    const logsList = document.getElementById("observation-logs-list");

    // Indicator Selector Change event
    indicatorSelect.addEventListener("change", () => {
        const selected = indicatorSelect.value;
        const details = INDICATOR_DETAILS[selected];
        
        if (details) {
            infoBox.innerHTML = `
                <strong>${details.title}</strong>
                <ul>
                    ${details.points.map(pt => `<li>${pt}</li>`).join("")}
                </ul>
            `;
        }
    });

    // Trigger initial change value to populate on load
    indicatorSelect.dispatchEvent(new Event("change"));

    // Save Log Form submit
    logForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const symbol = document.getElementById("sandbox-symbol").value;
        const obs = document.getElementById("sandbox-observations").value;
        const indicator = indicatorSelect.options[indicatorSelect.selectedIndex].text;

        if (symbol && obs) {
            state.addSandboxLog(symbol, obs, indicator);
            renderSandboxLogs(logsList);
            logForm.reset();
            // restore selected symbol from activeSymbol state
            document.getElementById("sandbox-symbol").value = state.activeSymbol.split(":")[1] || "";
            showNotification("Observation logged successfully!");
        }
    });

    renderSandboxLogs(logsList);
}

function renderSandboxLogs(container) {
    if (!container) return;
    container.innerHTML = "";

    if (state.sandboxLogs.length === 0) {
        container.innerHTML = `<div class="no-logs">No observations logged today. Master an indicator above and save your thoughts!</div>`;
        return;
    }

    state.sandboxLogs.forEach(log => {
        const item = document.createElement("div");
        item.className = "log-item";
        item.innerHTML = `
            <div class="log-item-header">
                <span class="log-item-tag">${log.symbol} (${log.indicator})</span>
                <span class="log-item-time">${log.time}</span>
            </div>
            <div class="log-item-body">${log.observation}</div>
            <button class="log-delete-btn" data-id="${log.id}"><i class="fa-solid fa-trash"></i></button>
        `;

        item.querySelector(".log-delete-btn").addEventListener("click", () => {
            state.deleteSandboxLog(log.id);
            renderSandboxLogs(container);
            showNotification("Observation deleted.");
        });

        container.appendChild(item);
    });
}

// 8. Fundamental Quality Scorecard Engine
function setupScorecardEngine() {
    const form = document.getElementById("scorecard-form");
    const resultContainer = document.getElementById("scorecard-result-container");
    const tbody = document.getElementById("scored-assets-tbody");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const ticker = document.getElementById("score-ticker").value.toUpperCase();
        const sector = document.getElementById("score-sector").value;
        const pe = parseFloat(document.getElementById("score-pe").value);
        const indPe = parseFloat(document.getElementById("score-industry-pe").value);
        const roce = parseFloat(document.getElementById("score-roce").value);
        const de = parseFloat(document.getElementById("score-de").value);
        const opm = parseFloat(document.getElementById("score-opm").value);
        const pledge = parseFloat(document.getElementById("score-pledge").value);
        const auditChecked = document.getElementById("score-audit").checked;
        const yoyChecked = document.getElementById("score-yoy").checked;

        // Scoring Logic (Max 10 points)
        let score = 0;
        const auditDetails = [];

        // ROCE: Target > 15% (3 points max)
        if (roce >= 15) {
            score += 3;
            auditDetails.push({ label: "ROCE (>15% benchmark)", status: "success", value: `${roce}% (+3 pts)` });
        } else if (roce >= 10 && roce < 15) {
            score += 1.5;
            auditDetails.push({ label: "ROCE (Moderate 10-15%)", status: "neutral", value: `${roce}% (+1.5 pts)` });
        } else {
            auditDetails.push({ label: "ROCE (<10% value destroyer)", status: "failed", value: `${roce}% (0 pts)` });
        }

        // Debt-to-Equity: Target < 1.0 (2 points max)
        if (sector === "Banking") {
            // Debt-to-Equity is irrelevant for banks, assign full points
            score += 2;
            auditDetails.push({ label: "Leverage (Banking sector exception)", status: "success", value: `D/E ignored (+2 pts)` });
        } else {
            if (de <= 0.5) {
                score += 2;
                auditDetails.push({ label: "Debt-to-Equity (Low Debt <=0.5)", status: "success", value: `${de} (+2 pts)` });
            } else if (de > 0.5 && de <= 1.0) {
                score += 1;
                auditDetails.push({ label: "Debt-to-Equity (Manageable 0.5-1.0)", status: "neutral", value: `${de} (+1 pt)` });
            } else {
                auditDetails.push({ label: "Debt-to-Equity (High Leverage >1.0)", status: "failed", value: `${de} (0 pts)` });
            }
        }

        // PE Valuation vs Industry PE (2 points max)
        if (pe <= indPe) {
            score += 2;
            auditDetails.push({ label: "Valuation (PE <= Industry PE)", status: "success", value: `${pe}x vs ${indPe}x (+2 pts)` });
        } else if (pe > indPe && pe <= 1.5 * indPe) {
            score += 1;
            auditDetails.push({ label: "Valuation (Modest Premium <= 1.5x)", status: "neutral", value: `${pe}x vs ${indPe}x (+1 pt)` });
        } else {
            auditDetails.push({ label: "Valuation (Heavily Overvalued > 1.5x)", status: "failed", value: `${pe}x vs ${indPe}x (0 pts)` });
        }

        // Operating Profit Margin (1 point max)
        if (opm >= 15) {
            score += 1;
            auditDetails.push({ label: "Operating Margins (High >15%)", status: "success", value: `${opm}% (+1 pt)` });
        } else if (opm >= 8 && opm < 15) {
            score += 0.5;
            auditDetails.push({ label: "Operating Margins (Thin 8-15%)", status: "neutral", value: `${opm}% (+0.5 pt)` });
        } else {
            auditDetails.push({ label: "Operating Margins (Poor <8%)", status: "failed", value: `${opm}% (0 pts)` });
        }

        // Promoter Pledge Risk (1 point max, red flag deduction if severe)
        if (pledge === 0) {
            score += 1;
            auditDetails.push({ label: "Promoter Pledge (Zero Pledge)", status: "success", value: "0% (+1 pt)" });
        } else if (pledge > 0 && pledge <= 10) {
            score += 0.5;
            auditDetails.push({ label: "Promoter Pledge (Low pledge <= 10%)", status: "neutral", value: `${pledge}% (+0.5 pt)` });
        } else {
            score -= 2; // severe penalty
            auditDetails.push({ label: "Promoter Pledge (DANGEROUS >10%)", status: "failed", value: `${pledge}% (-2 pts penalty)` });
        }

        // Auditor records (0.5 point max)
        if (auditChecked) {
            score += 0.5;
            auditDetails.push({ label: "Auditor Integrity Check", status: "success", value: "Clean (+0.5 pt)" });
        } else {
            auditDetails.push({ label: "Auditor Integrity Check", status: "failed", value: "Suspicious (0 pts)" });
        }

        // YoY Earnings growth (0.5 point max)
        if (yoyChecked) {
            score += 0.5;
            auditDetails.push({ label: "YoY Earnings Growth Check", status: "success", value: "Growing (+0.5 pt)" });
        } else {
            auditDetails.push({ label: "YoY Earnings Growth Check", status: "failed", value: "Stagnant (0 pts)" });
        }

        // Force score to scale [0, 10]
        score = Math.max(0, Math.min(10, score));

        // Determine grade and classes
        let grade = "Warning";
        let gradeClass = "grade-warning";
        let rec = "SPECULATIVE GRADE (Swing / Momentum play only)";

        if (score >= 8) {
            grade = "Excellent";
            gradeClass = "grade-excellent";
            rec = "HIGH QUALITY (HODL Grade)";
        } else if (score < 5) {
            grade = "Danger";
            gradeClass = "grade-danger";
            rec = "VALUE TRAP (Avoid completely)";
        }

        const calculatedAsset = {
            ticker: ticker,
            sector: sector,
            pe: pe,
            industryPe: indPe,
            roce: roce,
            de: de,
            opm: opm,
            pledge: pledge,
            score: score,
            grade: grade,
            gradeClass: gradeClass,
            recommendation: rec
        };

        // Save into global state
        state.addScoredAsset(calculatedAsset);
        
        // Render output
        renderResult(resultContainer, calculatedAsset, auditDetails);
        renderScoredAssetsLibrary(tbody);
        form.reset();
        showNotification(`Calculated asset quality score for ${ticker}`);
    });

    renderScoredAssetsLibrary(tbody);
}

function renderResult(container, asset, details) {
    const scorePct = asset.score * 10;
    container.innerHTML = `
        <div class="score-result-content">
            <div class="score-radial ${asset.gradeClass}" style="--score-percent: ${scorePct};">
                <div class="score-radial-text">
                    <div class="score-numerator">${asset.score.toFixed(1)}</div>
                    <div class="score-denominator">out of 10</div>
                </div>
            </div>
            <div class="score-grade-badge ${asset.gradeClass}">${asset.grade}</div>
            <h4 class="text-white mt-2">${asset.ticker} (${asset.sector})</h4>
            <p class="small text-muted font-bold">${asset.recommendation}</p>
            
            <div class="score-breakdown">
                <div class="nav-group-title" style="padding:0; margin-bottom:6px;">Analysis Audit Checklist</div>
                ${details.map(dt => `
                    <div class="breakdown-row ${dt.status}">
                        <span>${dt.label}</span>
                        <span>${dt.value}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function renderScoredAssetsLibrary(tbody) {
    if (!tbody) return;
    tbody.innerHTML = "";

    if (state.scoredAssets.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="text-center text-muted">No scored assets in the library.</td></tr>`;
        return;
    }

    state.scoredAssets.forEach(asset => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${asset.ticker}</strong></td>
            <td>${asset.sector}</td>
            <td>${asset.pe}x / ${asset.industryPe}x</td>
            <td>${asset.roce}%</td>
            <td>${asset.de === 0 ? "Bank" : asset.de}</td>
            <td>${asset.opm}%</td>
            <td>${asset.pledge}%</td>
            <td class="text-white font-bold">${asset.score.toFixed(1)}/10</td>
            <td><span class="badge-td ${asset.score >= 8 ? 'up' : (asset.score < 5 ? 'down' : 'badge-secondary')}">${asset.grade}</span></td>
            <td><button class="btn btn-danger btn-sm delete-asset-btn" data-ticker="${asset.ticker}"><i class="fa-solid fa-trash"></i></button></td>
        `;

        tr.querySelector(".delete-asset-btn").addEventListener("click", () => {
            state.deleteScoredAsset(asset.ticker);
            renderScoredAssetsLibrary(tbody);
            showNotification(`Removed ${asset.ticker} from library.`);
        });

        tbody.appendChild(tr);
    });
}

// 9. Execution Journal Paper Trading Engine
function setupJournalEngine() {
    const form = document.getElementById("journal-form");
    const tbody = document.getElementById("journal-tbody");
    const btnClear = document.getElementById("clear-journal");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const ticker = document.getElementById("trade-ticker").value.toUpperCase();
        const type = document.getElementById("trade-type").value;
        const entry = parseFloat(document.getElementById("trade-entry").value);
        const sl = parseFloat(document.getElementById("trade-sl").value);
        const target = parseFloat(document.getElementById("trade-target").value);
        const logic = document.getElementById("trade-logic").value;

        // Verify entry logic length
        if (logic.length < 15) {
            alert("Execution Rules: A detailed trade logic description (minimum 15 characters) is mandatory to force screen discipline!");
            return;
        }

        // Calculate Risk to Reward
        let rr = 0;
        if (type.includes("Buy")) {
            // Long position
            if (sl >= entry || target <= entry) {
                alert("Entry parameters mismatch: For BUY positions, Stop Loss must be lower than Entry, and Target must be higher than Entry.");
                return;
            }
            rr = (target - entry) / (entry - sl);
        } else {
            // Short position
            if (sl <= entry || target >= entry) {
                alert("Entry parameters mismatch: For SHORT positions, Stop Loss must be higher than Entry, and Target must be lower than Entry.");
                return;
            }
            rr = (entry - target) / (sl - entry);
        }

        const newPosition = {
            id: "trade-" + Date.now(),
            date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }).substring(0, 16),
            ticker: ticker,
            type: type,
            entry: entry,
            sl: sl,
            target: target,
            rr: rr.toFixed(2),
            logic: logic,
            status: "Active"
        };

        state.addTrade(newPosition);
        renderJournal(tbody);
        form.reset();
        showNotification(`Opened paper trading position for ${ticker}`);
    });

    btnClear.addEventListener("click", () => {
        if (confirm("Are you sure you want to delete all paper trading history? This cannot be undone.")) {
            state.clearJournal();
            renderJournal(tbody);
            showNotification("Journal wiped successfully.");
        }
    });

    renderJournal(tbody);
}

function renderJournal(tbody) {
    if (!tbody) return;
    tbody.innerHTML = "";

    if (state.tradeJournal.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="text-center text-muted">No trades logged in the journal yet. Force screen discipline by logging positions.</td></tr>`;
        updateJournalStats();
        return;
    }

    state.tradeJournal.forEach(trade => {
        const tr = document.createElement("tr");
        
        let statusActionsHtml = "";
        let rowClass = "";

        if (trade.status === "Active") {
            statusActionsHtml = `
                <button class="btn btn-sm btn-accent btn-action-win" data-id="${trade.id}" title="Mark Target Met"><i class="fa-solid fa-bullseye"></i></button>
                <button class="btn btn-sm btn-danger btn-action-lose" data-id="${trade.id}" title="Mark Stop Loss Hit"><i class="fa-solid fa-skull"></i></button>
            `;
        } else {
            rowClass = trade.status === "Target Met" ? "text-green" : "text-red";
            statusActionsHtml = `<span class="small font-bold">${trade.status}</span>`;
        }

        tr.className = rowClass;
        tr.innerHTML = `
            <td>${trade.date}</td>
            <td><strong>${trade.ticker}</strong></td>
            <td>${trade.type}</td>
            <td>${trade.entry.toFixed(2)}</td>
            <td>${trade.sl.toFixed(2)}</td>
            <td>${trade.target.toFixed(2)}</td>
            <td class="font-bold">${trade.rr}:1</td>
            <td class="small" style="max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${trade.logic}">${trade.logic}</td>
            <td class="text-center">${statusActionsHtml}</td>
            <td>
                <button class="btn btn-secondary btn-sm delete-trade-btn" data-id="${trade.id}"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;

        // Bind Action events
        const btnWin = tr.querySelector(".btn-action-win");
        if (btnWin) {
            btnWin.addEventListener("click", () => {
                state.updateTradeStatus(trade.id, "Target Met");
                renderJournal(tbody);
                showNotification(`Trade ${trade.ticker} target hit! (+${trade.rr} R)`);
            });
        }

        const btnLose = tr.querySelector(".btn-action-lose");
        if (btnLose) {
            btnLose.addEventListener("click", () => {
                state.updateTradeStatus(trade.id, "Stop Loss Hit");
                renderJournal(tbody);
                showNotification(`Trade ${trade.ticker} stopped out. (-1 R)`);
            });
        }

        tr.querySelector(".delete-trade-btn").addEventListener("click", () => {
            state.deleteTrade(trade.id);
            renderJournal(tbody);
            showNotification(`Deleted trade log of ${trade.ticker}`);
        });

        tbody.appendChild(tr);
    });

    updateJournalStats();
}

function updateJournalStats() {
    const totalTradesEl = document.getElementById("stat-total-trades");
    const winRateEl = document.getElementById("stat-win-rate");
    const avgRREl = document.getElementById("stat-net-rr");

    const total = state.tradeJournal.length;
    const closedTrades = state.tradeJournal.filter(t => t.status !== "Active");
    const wins = closedTrades.filter(t => t.status === "Target Met").length;

    totalTradesEl.textContent = total;
    
    // Win rate percentage
    const winRate = closedTrades.length > 0 ? Math.round((wins / closedTrades.length) * 100) : 0;
    winRateEl.textContent = `${winRate}%`;

    // Calculate Average Risk Reward of all trades
    let totalRR = 0;
    state.tradeJournal.forEach(t => {
        totalRR += parseFloat(t.rr);
    });
    const avgRR = total > 0 ? (totalRR / total).toFixed(1) : "0.0";
    avgRREl.textContent = `${avgRR}:1`;
}

// 10. Data Import/Export Operations
function setupDataActions() {
    const btnExport = document.getElementById("btn-export");
    const btnImportTrigger = document.getElementById("btn-import-trigger");
    const fileInput = document.getElementById("import-file");
    const btnReset = document.getElementById("btn-reset");

    // Export Data (JSON Download)
    btnExport.addEventListener("click", () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.exportState(), null, 4));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        
        const dateString = new Date().toISOString().slice(0,10);
        downloadAnchor.setAttribute("download", `TheAnalystDesk_DataExport_${dateString}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showNotification("Data exported to JSON file.");
    });

    // Import Data Trigger
    btnImportTrigger.addEventListener("click", () => {
        fileInput.click();
    });

    // File Input change
    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const importedObj = JSON.parse(evt.target.result);
                const success = state.importState(importedObj);
                if (success) {
                    showNotification("Data imported successfully! Reloading Desk...");
                    setTimeout(() => {
                        window.location.reload();
                    }, 1500);
                } else {
                    alert("Invalid JSON format. Make sure the file was exported from The Analyst Desk.");
                }
            } catch (err) {
                alert("Error reading file: " + err.message);
            }
        };
        reader.readAsText(file);
    });

    // Reset Desk
    btnReset.addEventListener("click", () => {
        if (confirm("WARNING: This will clear all logged checklists, syllabus progress, scorecard assets, and your paper trading logs. This cannot be undone.\n\nProceed to wipe the terminal?")) {
            state.resetAll();
        }
    });
}

// 11. Glossary & Mentor Query Desk Engine
const GLOSSARY_DB = {
    "PE": {
        term: "PE (Price-to-Earnings Ratio)",
        def: "Price-to-Earnings Ratio. Calculated as: Stock Price / Earnings Per Share (EPS). Tells you how many rupees investors are willing to pay for every Rs. 1 of company profit. Compare it against the Industry PE or historical averages. A PE of 30x is not 'expensive' if the company is growing at 30%+ YoY. Beware of low PE 'value traps' with declining businesses."
    },
    "ROCE": {
        term: "ROCE (Return on Capital Employed)",
        def: "Return on Capital Employed. Calculated as: EBIT / Capital Employed. Measures how efficiently a company allocates capital to generate profits. In India, look for companies with a consistent ROCE > 15%. This separates compounding wealth machines (TCS, Titan) from capital destroyers."
    },
    "ROE": {
        term: "ROE (Return on Equity)",
        def: "Return on Equity. Calculated as: Net Income / Shareholder's Equity. Measures profitability relative to the money shareholders have invested. Note: ROE can be artificially boosted by high debt (leverage), whereas ROCE cannot. That is why professional analysts prefer ROCE for debt-heavy sectors."
    },
    "DE": {
        term: "D/E (Debt-to-Equity Ratio)",
        def: "Debt-to-Equity Ratio. Calculated as: Total Debt / Shareholder's Equity. Measures financial leverage. For general sectors (IT, Pharma, Auto), keep D/E < 1.0. For Banks and NBFCs, D/E is ignored because leverage is their primary business model (use NPA instead)."
    },
    "OPM": {
        term: "OPM (Operating Profit Margin)",
        def: "Operating Profit Margin. Calculated as: Operating Profit / Sales. Indicates core operational efficiency and pricing power. Steady or expanding OPM over 3-5 years indicates a competitive 'moat' against competitors."
    },
    "PLEDGE": {
        term: "Promoter Pledge",
        def: "Promoter Share Pledging. Promoters lock their shares as collateral with banks to raise funds. If the stock falls, banks sell the shares, creating a crash circuit. If promoter pledge is > 10% on BSE/NSE filings, it is a severe corporate governance red flag."
    },
    "RSI": {
        term: "RSI (Relative Strength Index)",
        def: "Relative Strength Index. A momentum oscillator ranging from 0 to 100. Rather than using the outdated 70/30 oversold rules, look for Cardwell's range shifts: Bull market range (40 to 80, where 40 acts as support), Bear market range (20 to 60, where 60 acts as resistance)."
    },
    "EMA": {
        term: "EMA (Exponential Moving Average)",
        def: "Exponential Moving Average. A type of moving average that places a greater weight and significance on the most recent data points. The 50 EMA shows medium-term trends, and the 200 EMA acts as the institutional line in the sand (macro trend support)."
    },
    "MACD": {
        term: "MACD (Moving Average Convergence Divergence)",
        def: "Moving Average Convergence Divergence. A trend-following momentum indicator showing the relationship between two EMAs. Crossovers near the zero line indicate trend shifts, while histogram shrinkage warns of momentum exhaustion."
    },
    "BB": {
        term: "Bollinger Bands",
        def: "Bollinger Bands. A volatility indicator set 2 standard deviations above and below the 20-period simple moving average. Tight squeeze (bands contract) precedes explosive breakouts; walking the band (hugging the outer lines) indicates strong momentum."
    },
    "VP": {
        term: "Volume Profile (VRVP)",
        def: "Volume Profile (Visible Range). Shows trading volume traded at specific price levels rather than over time. Point of Control (POC) represents the heaviest traded price (magnetic support/resistance). Low Volume Nodes (LVNs) indicate thin zones where price moves fast."
    },
    "GIFT NIFTY": {
        term: "GIFT Nifty (formerly SGX Nifty)",
        def: "Trades on NSE International Exchange (NSE IX) in Gujarat's GIFT City. It trades for 21 hours daily and acts as the leading indicator of how the Indian Nifty 50 index will open at 9:15 AM."
    },
    "FII": {
        term: "FII (Foreign Institutional Investors)",
        def: "Foreign Institutional Investors. Foreign mutual funds, pension funds, or hedge funds investing in Indian stocks. FII net buying or selling flows (released EOD) dictate the macro market momentum."
    },
    "DII": {
        term: "DII (Domestic Institutional Investors)",
        def: "DII (Domestic Institutional Investors). Local Indian mutual funds, insurance companies (like LIC), and pension funds. DIIs often act as the counter-force, buying when FIIs dump shares."
    },
    "SAST": {
        term: "SAST Filings (SEBI SAST)",
        def: "Substantial Acquisition of Shares and Takeovers. SEBI SAST disclosures are corporate filings made on BSE/NSE when promoters or major shareholders buy or sell more than a certain percentage of shares. Useful to monitor insider buying."
    },
    "NPA": {
        term: "NPA (Non-Performing Assets)",
        def: "Non-Performing Assets. Loans given by banks that have defaulted or are close to default (no interest paid for 90 days). Essential for bank scorecarding: Net NPA must be < 1% for high-quality banks."
    },
    "USFDA": {
        term: "USFDA FDA Audits",
        def: "United States Food and Drug Administration. Inspects pharmaceutical manufacturing facilities in India exporting to the US. Observations are issued on 'Form 483'. Serious violations (Warning Letters or Import Alerts) can crash a pharma stock by 20%."
    }
};

function setupQueryDesk() {
    const searchInput = document.getElementById("glossary-search");
    const chipsContainer = document.getElementById("glossary-quick-chips");
    const resultBox = document.getElementById("glossary-result-box");
    const queryForm = document.getElementById("query-form");
    const queryInput = document.getElementById("query-question");
    const responseBubble = document.getElementById("mentor-response-bubble");
    const unresolvedList = document.getElementById("unresolved-queries-list");

    // Populate quick chips
    const chips = ["PE", "ROCE", "D/E", "OPM", "Pledge", "RSI", "EMA", "MACD", "Volume Profile", "GIFT Nifty", "FII/DII", "USFDA"];
    chipsContainer.innerHTML = "";
    chips.forEach(c => {
        const btn = document.createElement("button");
        btn.className = "btn btn-sm btn-symbol";
        btn.style.padding = "4px 8px";
        btn.style.fontSize = "0.7rem";
        btn.textContent = c;
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            searchInput.value = c;
            performGlossarySearch(c);
        });
        chipsContainer.appendChild(btn);
    });

    // Real-time Search Event
    searchInput.addEventListener("input", () => {
        performGlossarySearch(searchInput.value);
    });

    function performGlossarySearch(query) {
        const cleanQuery = query.toUpperCase().trim().replace("/", "");
        
        if (!cleanQuery) {
            resultBox.innerHTML = `
                <strong>Glossary Look-up</strong>
                <p class="text-muted">Type in the search box or click a chip above to see real-world terminal usage and definitions.</p>
            `;
            return;
        }

        // Try exact match
        let foundKey = Object.keys(GLOSSARY_DB).find(key => key === cleanQuery || key.replace("/", "") === cleanQuery);
        
        // Try partial match if no exact
        if (!foundKey) {
            foundKey = Object.keys(GLOSSARY_DB).find(key => key.includes(cleanQuery) || GLOSSARY_DB[key].term.toUpperCase().includes(cleanQuery));
        }

        if (foundKey) {
            const entry = GLOSSARY_DB[foundKey];
            resultBox.innerHTML = `
                <strong class="text-accent">${entry.term}</strong>
                <p class="mt-2" style="font-size:0.8rem; line-height:1.4;">${entry.def}</p>
            `;
        } else {
            resultBox.innerHTML = `
                <strong class="text-yellow">No matching abbreviation found</strong>
                <p class="mt-2 text-muted" style="font-size:0.75rem;">Try terms like ROCE, D/E, SAST, Pledge, RSI, or FII. You can log a custom question below to ask your mentor.</p>
            `;
        }
    }

    // Submit Custom Question
    queryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const questionText = queryInput.value.trim();
        if (!questionText) return;

        // Check if question contains any of our glossary keywords (fuzzy matching)
        const upperQ = questionText.toUpperCase();
        let matchedEntry = null;

        for (const key of Object.keys(GLOSSARY_DB)) {
            const regex = new RegExp(`\\b${key}\\b`, 'i');
            if (regex.test(upperQ) || upperQ.includes(" " + key) || upperQ.includes(key + " ")) {
                matchedEntry = GLOSSARY_DB[key];
                break;
            }
        }

        if (matchedEntry) {
            // Instantly answer it!
            responseBubble.style.display = "block";
            responseBubble.innerHTML = `
                <strong>Senior Analyst / Mentor Bot says:</strong>
                <p class="mt-2" style="font-size:0.8rem;">Yes, I can explain that. In our terminal, <strong>${matchedEntry.term}</strong> refers to:</p>
                <p class="mt-1" style="font-style: italic; font-size:0.8rem; border-left: 2px solid var(--color-accent); padding-left: 8px; color: var(--text-primary);">${matchedEntry.def}</p>
            `;
            showNotification(`Question matched glossary definition!`);
        } else {
            // Add to unresolved queries for weekly review
            state.addUnresolvedQuery(questionText);
            renderUnresolvedQueries(unresolvedList);
            
            responseBubble.style.display = "block";
            responseBubble.innerHTML = `
                <strong>Senior Analyst / Mentor Bot says:</strong>
                <p class="mt-2 text-yellow" style="font-size:0.8rem;">That's a specific query! I've logged this question in your "Pending Queries for Weekly Review" list on the right. You can discuss this with your mentor in your next 1-on-1 session.</p>
            `;
            showNotification("Question logged for weekly mentor review.");
        }

        queryForm.reset();
    });

    renderUnresolvedQueries(unresolvedList);
}

function renderUnresolvedQueries(container) {
    if (!container) return;
    container.innerHTML = "";

    if (state.unresolvedQueries.length === 0) {
        container.innerHTML = `<div class="no-logs">No pending queries. You're fully aligned!</div>`;
        return;
    }

    state.unresolvedQueries.forEach(query => {
        const item = document.createElement("div");
        item.className = "log-item";
        item.innerHTML = `
            <div class="log-item-header">
                <span class="log-item-tag" style="color: var(--color-yellow);"><i class="fa-solid fa-hourglass-half"></i> PENDING REVIEW</span>
                <span class="log-item-time">${query.time}</span>
            </div>
            <div class="log-item-body">${query.question}</div>
            <button class="log-delete-btn" data-id="${query.id}"><i class="fa-solid fa-trash"></i></button>
        `;

        item.querySelector(".log-delete-btn").addEventListener("click", () => {
            state.deleteUnresolvedQuery(query.id);
            renderUnresolvedQueries(container);
            showNotification("Query removed from list.");
        });

        container.appendChild(item);
    });
}

// Custom Toast notification UI helper
function showNotification(message) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove("hidden");

    // Clear previous timeout if any
    if (toast.timeoutId) {
        clearTimeout(toast.timeoutId);
    }

    toast.timeoutId = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3500);
}
