import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const MBA_SEMESTERS_1_TO_2: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'MBA Semester 1',
    subtitle: 'Executive Core Foundations: Financial Modeling & Valuation, Power BI Strategy, Managerial Economics, Exec Storylining, Marketing Metrics & Ops Systems',
    modules: [
      buildCompactCourse({
        id: 'deg_mba_finmodel',
        title: 'Corporate Financial Modeling, DCF Valuation & Scenarios',
        category: 'Finance & Valuation',
        description: 'Build dynamic 3-statement Excel forecasts, WACC/DCF valuation sensitivities & M&A-grade executive sensitivity tables.',
        iconName: 'TrendingUp',
        tools: ['Microsoft Excel / Google Sheets', 'Goal Seek & Data Tables'],
        whereUsed: ['Investment Banking & PE', 'Corporate FP&A', 'Management Consulting'],
        englishChannel: 'Corporate Finance Institute (CFI) / Aswath Damodaran',
        hindiChannel: 'The Valuation School (Parth Verma) / CA Rachana Ranade',
        searchTopic: '3 Statement Financial Modeling DCF Valuation WACC Parth Verma CFI',
        lessonIds: ['deg_mba_fin1', 'deg_mba_fin2', 'deg_mba_fin3'],
        lessonTitles: [
          'Integrated 3-Statement Linkage (Debt Sweep, CapEx & Working Capital Days)',
          'FCFF vs FCFE, WACC Mechanics & Terminal Value Guardrails (Gordon vs Exit Multiple)',
          'Tornado Sensitivity Charts & Executive Bear/Base/Bull Scenario Switches'
        ],
        summaries: [
          'Link Income Statement, Balance Sheet, and Cash Flow cleanly with zero hard-coded plugs and automated Balance Sheet balancing!',
          'Ensure Terminal Value assumptions obey long-term GDP realism (`g < WACC`) instead of 90% fantasy value!',
          'Empower CFO/IC decisions immediately via dynamic Scenario Switches (`CHOOSE`) and 2D WACC-vs-Growth Data Tables.'
        ],
        concepts: [
          'A sloppy MBA financial model hides broken Working Capital links (`Receivables = Revenue * DSO / 365`) or forces Balance Sheets to balance with manual plugs! Real models flow Net Income -> Cash Flow -> Cash + Retained Earnings automatically!',
          'Never let perpetual Terminal Growth `g` exceed long-run nominal GDP (`3–6%` depending on currency)—small shifts in `WACC - g` swing DCF valuations wildly, so ALWAYS wrap Valuation in a **2-Way Data Table**!',
          'Avoid circular `#REF!` traps on Interest Expense (`Average Debt`) or solve safely using Beginning Debt interest in rapid board models.'
        ],
        whyImportant: 'Core quantitative fluency expected across MBAs entering Consulting, Corporate Finance, Strategy, and Venture roles.',
        codeOrFormula: [
          'FCFF = EBIT * (1 - TaxRate) + D&A - CapEx - Delta_Working_Capital',
          'Terminal Value (Perpetuity) = FCFF_n * (1 + g) / (WACC - g)  // Strictly keep g < nominal GDP & g < WACC!',
          'Dynamic Scenario Switch: =CHOOSE($C$3, Bear_Assumption, Base_Assumption, Bull_Assumption)'
        ],
        keyTerms: [
          ['FCFF (Free Cash Flow to Firm)', 'Cash flow available to ALL capital providers (debt + equity) BEFORE debt service, discounted at WACC.'],
          ['WACC (Weighted Avg Cost of Capital)', 'Blended after-tax cost of Debt and Equity weighted strictly at Market Values—not stale book equity!'],
          ['Working Capital Drag', 'Cash trapped in rising Inventory + Receivables (`DSO/DIO`) minus Payables (`DPO`) as fast-growing firms scale.'],
          ['2-Way Sensitivity Table', 'Dynamic Excel matrix testing Valuation across simultaneous `WACC` and `Terminal Growth` perturbations.']
        ],
        branches: [
          ['3-Statement Link', ['NI -> Ret Earnings', 'CapEx & D&A Sched', 'Working Cap Days']],
          ['DCF & WACC', ['Match FCFF to WACC', 'Market Cap Weights', 'GDP-Realistic g']],
          ['Scenario Design', ['Zero Hardcode Logic', 'Bear/Base/Bull Switch', '2D Data Tables']],
          ['Board Audit', ['Balance Check = 0', 'Check Cash Burn', 'Crosscheck Multiples']]
        ],
        realLife: [
          'Exposing why a profitable rapidly growing D2C startup still runs out of bank cash due to exploding Receivable Days (`DSO 75d`)!',
          'Defending an acquisition bid calmly before a CFO Committee using a 2D EV/EBITDA vs WACC DCF matrix.',
          'Eliminating manual Balance Sheet plug errors by routing Ending Cash cleanly from Cash Flow Statement.'
        ],
        mistakes: [
          'Discounting **FCFE** (Equity cash flow) using **WACC** instead of Cost of Equity (`Ke`)—mixing Enterprise vs Equity bases corrupts valuation!',
          'Weighting WACC using historical **Book Value** of Equity rather than current **Market Capitalization**.'
        ],
        practicalGoals: [
          'Link a clean 3-Year Revenue -> EBITDA -> Net Income -> Cash Flow -> Balance Sheet model achieving `Assets - (L+E) = 0`.',
          'Compute FCFF and Terminal Value cross-checking Gordon Growth vs Exit EBITDA Multiple.',
          'Build a `CHOOSE()` Bear/Base/Bull toggle + 2-Way WACC-vs-Growth Excel Sensitivity Table.'
        ],
        expectedOutputs: [
          'Self-Balancing 3-Statement Forecast',
          'FCFF & Cross-Checked DCF Sheet',
          'Interactive Bear/Base/Bull Scenario Model'
        ],
        quizzes: [
          { q: 'Why MUST Free Cash Flow to Firm (**FCFF**) be discounted at **WACC**, whereas Free Cash Flow to Equity (**FCFE**) is discounted strictly at **Cost of Equity (`Ke`)**?', opts: ['FCFF belongs to BOTH debt and equity holders (pre-interest), while FCFE belongs strictly to equity holders after debt payments—cash flow and discount rate risk must match!', 'WACC excludes taxes', 'FCFE ignores CapEx', 'Both give identical outputs'], ans: 'A', exp: 'Matching numerator cash-flow claimants strictly to denominator capital providers prevents huge valuation bias.', hint: 'Match cash flow claimants to discount rate.', lvl: 'Beginner' },
          { q: 'How can a fast-growing company showing healthy positive **Net Profit** on its Income Statement still run out of cash and bounce payroll?', opts: ['Surging Working Capital (**uncollected Receivables `DSO` + bloated Inventory** + heavy CapEx) consumes actual cash faster than accounting profit arrives!', 'Depreciation adds taxes', 'Revenue doubles cash automatically', 'Payables reduce cash'], ans: 'A', exp: 'Accrual profit is not cash flow—Working Capital and CapEx timing drive liquidity survival.', hint: 'Receivables & inventory soak real cash.', lvl: 'Beginner' },
          { q: 'When computing **WACC**, should Equity weight use historical Balance Sheet **Book Equity** or current **Market Capitalization**?', opts: ['Current **Market Value** weights reflecting what investors actually pay today to buy the firm’s risk/return stream', 'Historical Book Value', 'Par share price of ₹10', 'Tax book value'], ans: 'A', exp: 'Market-value weights reflect true current opportunity cost of capital.', hint: 'Forward-looking market weights.', lvl: 'Beginner' },
          { q: 'Why does setting Terminal Perpetual Growth **`g = 9%`** when **`WACC = 10%`** ruin a corporate DCF valuation?', opts: ['`(WACC - g) = 1%` artificially inflates Terminal Value to 90%+ of valuation and implies the firm outgrows the entire economy forever!', 'Excel refuses percentages', 'Tax turns negative', 'Depreciation hits zero'], ans: 'A', exp: 'Perpetual steady-state growth `g` cannot exceed long-term nominal economy growth (`~2–5%`).', hint: 'Keep perpetual growth below nominal GDP.', lvl: 'Intermediate' },
          { q: 'Why keep ALL assumptions (Growth %, Tax %, Margin %) in **Blue Input Cells** separate from Black Formula Cells inside MBA financial models?', opts: ['Enables instant IC scenario auditing and 2-Way Sensitivity Tables without hunting hidden buried numbers inside 50 formulas!', 'Blue cells compute faster', 'Excel bans black inputs', 'Reduces file size'], ans: 'A', exp: 'Clean separation between inputs and calculations makes models auditable under live deal pressure.', hint: 'Auditable single-source input cells.', lvl: 'Intermediate' },
          { q: 'In a 3-Statement Excel forecast, what single **Balance Sheet Check (`= Assets - Liabilities - Equity`)** instantly exposes broken D&A, Working Capital, or Dividend links?', opts: ['Must evaluate strictly to **`0.00`** across EVERY forecasted column automatically—never force it with a manual plug!', 'Must equal Net Income', 'Must grow 10% yearly', 'Can differ by 5%'], ans: 'A', exp: 'Zero balancing error verifies double-entry accounting integrity across every projection year.', hint: 'Double-entry Assets = L + E every year.', lvl: 'Intermediate' },
          { q: 'Why cross-check Perpetuity Gordon Growth Terminal Value against an **Exit EV/EBITDA Multiple** in board valuation decks?', opts: ['Spotchecks implied exit multiples (`e.g., 28x EBITDA!` exposes overly rosy Gordon `g`) grounding DCF in realistic market exits', 'Multiples ignore cash', 'Replaces WACC', 'Removes Working Capital'], ans: 'A', exp: 'Triangulating Perpetuity vs Exit Multiple stops unrealistic hockey-stick assumptions.', hint: 'Triangulate realism via implied exit multiple.', lvl: 'Advanced' },
          { q: 'When evaluating an Indian startup raising debt at `11%` interest under `25%` corporate tax rate, what is its **After-Tax Cost of Debt** inside WACC?', opts: ['`11% * (1 - 0.25) = 8.25%` (incorporating the interest tax shield!)', '`11%` unchanged', '`13.75%`', '`2.75%`'], ans: 'A', exp: 'Tax-deductible interest lowers effective debt cost to `Kd * (1 - T)`.', hint: 'Apply `(1 - TaxRate)` interest tax shield.', lvl: 'Advanced' },
          { q: 'During M&A or startup expansion modeling, why switch from single-point projections to **Bear / Base / Bull Scenario Switches (`CHOOSE`) + Monte Carlo / Tornado Drivers**?', opts: ['Isolates which single operational assumption (`Customer Churn` vs `CAC`) drives 80% of downside bankruptcy/NPV risk!', 'Hides negative cash flow', 'Removes Balance Sheet', 'Doubles EBITDA'], ans: 'A', exp: 'Decision-makers care most about downside resilience and top sensitive levers.', hint: 'Surface top value & risk drivers.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_mba_bi',
        title: 'Power BI Executive Dashboards, DAX & KPI Storytelling',
        category: 'Business Intelligence',
        description: 'Architect clean Star-Schema executive BI models, write DAX YoY/Margin/Cohort measures & drive CXO decisions.',
        iconName: 'PieChart',
        tools: ['Power BI Desktop / Looker Studio', 'DAX & Power Query'],
        whereUsed: ['Strategy & BizOps', 'CXO Reporting', 'Consulting & Retail Ops'],
        englishChannel: 'Guy in a Cube / SQLBI',
        hindiChannel: 'Chandoo / Rishabh Mishra',
        searchTopic: 'Power BI Star Schema DAX Measures Executive Dashboard Guy in a Cube',
        lessonIds: ['deg_mba_bi1', 'deg_mba_bi2', 'deg_mba_bi3'],
        lessonTitles: [
          'Star Schema Modeling vs Flat-CSV BI Traps (Fact & Dimension Hygiene)',
          'Managerial DAX Measures: Profit Margin `DIVIDE()`, YoY Growth & `CALCULATE`',
          'Board-Ready Dashboard UX: Z-Pattern Hierarchy, KPI Cards & Drill-Through'
        ],
        summaries: [
          'Model clean Fact Sales tables linked 1-to-Many from Date, Product, and Region Dimensions—avoid slow bloated Mega-CSVs!',
          'Write dynamic DAX **Measures** (`DIVIDE(SUM(Profit), SUM(Sales))`) rather than static wrong Calculated Columns!',
          'Eliminate cluttered 14-widget rainbow dashboards; lead top-left with 3–4 Actionable Executive KPIs + Variance-to-Target!'
        ],
        concepts: [
          'Putting Margin % into a static Excel/Power BI **Calculated Column** then taking its `AVERAGE()` gives **mathematically wrong** unweighted averages across ₹100 vs ₹1 Crore orders! ALWAYS write **`DIVIDE(SUM(Profit), SUM(Sales))`** as a dynamic **Measure**!',
          'Linking a dedicated **Calendar Date Dimension (`DimDate`)** unlocked `TOTALYTD` and `SAMEPERIODLASTYEAR` time-intelligence cleanly across multi-year boards.',
          'Never cram 12 tiny colorful pie charts onto a CEO screen—limit pies to `<= 3` slices or use clean sorted Horizontal Bar Charts with explicit `vs Budget` variances!'
        ],
        whyImportant: 'Turns managers into fast, data-literate decision-makers across Finance, Marketing, Ops, and Strategy.',
        codeOrFormula: [
          '// Correct Dynamic DAX Ratio Measure:\nGross Margin % = DIVIDE(SUM(FactSales[GrossProfit]), SUM(FactSales[Revenue]), 0)',
          '// YoY Growth DAX:\nRev YoY % = VAR Prev = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])) RETURN DIVIDE([Total Revenue] - Prev, Prev)',
          'Star Schema Rule: 1-to-Many Single-Direction Filters (Dim Tables -> Fact Table)!'
        ],
        keyTerms: [
          ['Star Schema', 'Central transactional Fact table linked to crisp Lookup Dimensions (`DimDate`, `DimCustomer`, `DimProduct`).'],
          ['Measure vs Calculated Column', 'Dynamic aggregation re-evaluating cleanly at filter runtime vs static row-by-row materialization.'],
          ['`CALCULATE()` Context Shift', 'DAX engine function modifying active slicer/filter context for YoY, YTD, or Region shares.'],
          ['Z-Pattern CXO Layout', 'Top-left Headline KPIs -> Variance Trend -> Operational Drilldown guiding executive eyes in <5 seconds.']
        ],
        branches: [
          ['Data Modeling', ['Fact vs Dim Tables', 'Dedicated DimDate', 'No Bi-Dir Joins']],
          ['Managerial DAX', ['DIVIDE Zero-Safe', 'CALCULATE Context', 'YoY & YTD Growth']],
          ['Executive UX', ['Top-Left Headline KPI', 'Bar Over Clutter Pie', 'Target Variance']],
          ['Actionable Drill', ['Bookmark Scenarios', 'Tooltip Context', 'Clear Unit Scale']]
        ],
        realLife: [
          'Catching a ₹4 Cr reporting distortion caused by an analyst averaging row-level % margins instead of using weighted DAX `DIVIDE()`!',
          'Diagnosing Western Zone Q3 Margin drop cleanly via Region -> Category -> SKU Drill-Through in 10 seconds during a weekly MBR.',
          'Replacing 18 stagnant Friday Excel PPT decks with one auto-refreshed Power BI Sales Variance hub.'
        ],
        mistakes: [
          'Using unweighted `AVERAGE([Margin %])` on store/product ratios instead of `DIVIDE(SUM(Profit), SUM(Sales))`.',
          'Building 10-slice 3D pie charts with overlapping labels on CXO executive slides.'
        ],
        practicalGoals: [
          'Connect a clean Star Schema (`FactSales` + `DimDate` + `DimProduct` + `DimStore`) disabling messy bi-directional filters.',
          'Write 4 essential MBA DAX Measures: `Revenue`, `Gross Margin %`, `YTD Revenue`, and `YoY Growth %`.',
          'Lay out a clean 1-Page Executive MBR Dashboard comparing Actual vs Target Variance.'
        ],
        expectedOutputs: [
          'Clean 4-Table Star Schema Model',
          '4 Verified Managerial DAX Measures',
          'Executive Actual-vs-Target BI Page'
        ],
        quizzes: [
          { q: 'Why MUST `Gross Margin %` be authored as a DAX **Measure (`DIVIDE(SUM(Profit), SUM(Rev))`)** rather than averaging a row-level **Calculated Column**?', opts: ['Averaging per-row percentages ignores order size differences, skewing results badly—dynamic `SUM/SUM` measures re-weight accurately across ANY slicer filter!', 'Calculated columns forbid division', 'Measures run offline', 'DAX rejects percentages'], ans: 'A', exp: 'Ratios must aggregate numerator and denominator separately in filter context (`Ratio of Sums`).', hint: 'Weighted Ratio of Sums vs wrong unweighted average.', lvl: 'Beginner' },
          { q: 'Why build a **Star Schema** (Central `FactSales` + `DimDate` / `DimProduct` / `DimRegion`) instead of importing 1 flat 80-column CSV?', opts: ['Compresses memory heavily, eliminates duplicate text update errors, and avoids slow ambiguous DAX filter propagation', 'Star schemas look pretty', 'CSV bans dates', 'Power BI rejects 1 table'], ans: 'A', exp: 'Star schemas deliver huge speed, scalability, and clean time-intelligence.', hint: 'Fast columnar compression & clean filters.', lvl: 'Beginner' },
          { q: 'Why prefer **Zero-Safe `DIVIDE(a, b, 0)`** over raw `a / b` in executive Power BI cards?', opts: ['Prevents ugly `Infinity` or `NaN` broken dashboard cards whenever a new branch/month has `b = 0` revenue!', 'Makes fonts larger', 'Skips nulls', 'Doubles query speed'], ans: 'A', exp: '`DIVIDE()` gracefully handles divide-by-zero cleanly in executive reports.', hint: 'Prevent Infinity/NaN breaks on 0 denominator.', lvl: 'Beginner' },
          { q: 'Why build a dedicated contiguous **`DimDate` Calendar Table** (marked as Date Table) rather than relying on raw `OrderDate` columns for YoY growth?', opts: ['Time-intelligence functions (`SAMEPERIODLASTYEAR`, `TOTALYTD`) break silently on missing holiday/weekend dates unless backed by an unbroken Calendar table!', 'OrderDate lacks years', 'Calcs need string dates', 'Saves 50% RAM'], ans: 'A', exp: 'Unbroken 365-day calendar dimensions guarantee reliable YoY and rolling-period DAX.', hint: 'Gapless calendar required for Time Intelligence.', lvl: 'Intermediate' },
          { q: 'Why do experienced BI architects avoid slapping **Bi-Directional Cross-Filtering (`Both`)** across every relationship arrow?', opts: ['Creates ambiguous filter loops and unexpected silent total drifts across multi-fact models—use clean 1-to-Many single-direction flows (`Dim -> Fact`)!', 'Turns visuals upside down', 'Blocks slicers', 'Doubles file size'], ans: 'A', exp: 'Single-direction filtering keeps filter paths predictable and fast.', hint: 'Avoid ambiguous filter loops.', lvl: 'Intermediate' },
          { q: 'Why replace 9-slice 3D Pie Charts with **Sorted Horizontal Bar Charts + Target Reference Line** on CXO dashboards?', opts: ['Human eyes judge bar length and variance-to-target accurately in 2 seconds whereas tiny pie angles obscure subtle drops!', 'Bar charts need no numbers', 'Pies break Excel', 'Only bars export PDF'], ans: 'A', exp: 'Clean bar comparisons minimize visual distortion during rapid executive decisions.', hint: 'Accurate fast visual comparison.', lvl: 'Intermediate' },
          { q: 'What crucial context makes `"Q3 Revenue: ₹42 Cr"` genuinely actionable for a Business Unit Head?', opts: ['Pairing raw headline number alongside **Variance vs Target/Budget (`-6.2%`) + YoY Delta (`+11.4%`) + Top Driver Breakdown**!', 'Making font 48px purple', 'Hiding Q2', 'Using 6 decimal places'], ans: 'A', exp: 'Isolated numbers lack judgment context—variances and benchmarks drive action immediately.', hint: 'Always show Target & Prior Variance.', lvl: 'Advanced' },
          { q: 'Why aggregate/shape messy dirty joins upstream in **Power Query / SQL Views** before loading into Power BI VertiPaq?', opts: ['Clean narrow typed tables push transformations efficiently to source/import refresh, keeping live dashboard clicks sub-second!', 'Power BI lacks DAX', 'SQL draws charts', 'VertiPaq rejects strings'], ans: 'A', exp: 'Roche’s Maxim: transform data as far upstream as possible, as far downstream as necessary.', hint: 'Transform cleanly upstream for crisp speed.', lvl: 'Advanced' },
          { q: 'How does **Row-Level Security (`RLS`)** let one shared Power BI dashboard serve 50 Regional Sales Directors securely?', opts: ['Filters rows automatically by `USERPRINCIPALNAME()` so North Director sees solely North margin/deals while South Director sees South!', 'Hides tabs by color', 'Splits into 50 files', 'Exports static PDFs'], ans: 'A', exp: 'Centralized RLS guarantees single-source-of-truth governance without manual file duplication.', hint: 'Dynamic user-scoped row governance.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s1_mgr_economics',
        title: 'Managerial Economics, Unit Economics & Pricing Power',
        category: 'Economics & Strategy',
        description: 'Optimize contribution margins, break-even elasticity, LTV/CAC ratios & multi-tier pricing strategies cleanly.',
        iconName: 'Scale',
        tools: ['Unit Economics Sheet', 'Elasticity & Pricing Model'],
        whereUsed: ['Product Management', 'Venture Capital / Startups', 'Pricing Strategy'],
        englishChannel: 'MIT OpenCourseWare Economics / Lenny’s Podcast',
        hindiChannel: 'Think School / Pranjal Kamra',
        searchTopic: 'Unit Economics LTV CAC Contribution Margin Pricing Strategy MBA',
        lessonIds: ['mba_s1_ec1', 'mba_s1_ec2', 'mba_s1_ec3'],
        lessonTitles: [
          'CM1/CM2/CM3 Contribution Margins & Stopping Fake GMV Growth',
          'Price Elasticity of Demand, Bundling & Willingness-to-Pay (Van Westendorp)',
          'LTV / CAC Payback Period & Avoiding Sunk-Cost Escalation Bias'
        ],
        summaries: [
          'Separate Gross GMV vanity from true Contribution Margin (`CM1/CM2/CM3`) after shipping, discounts, and refunds!',
          'Lift net operating profit dramatically with smart Good-Better-Best tier pricing rather than desperate 20% flat discounting!',
          'Require crisp CAC Payback (`<12 months`) and ignore irrecoverable Sunk Costs cleanly in shut-down/pivot decisions!'
        ],
        concepts: [
          'A food/commerce startup bragging `"₹100 Cr GMV"` while burning ₹40 variable delivery/discount subsidy on EVERY order goes bankrupt faster as volume scales (`Negative Unit Economics`)!',
          'Raising price +10% on inelastic high-value B2B software (`Elasticity = -0.3`) drops volume only -3% while **exploding operating profit margin +25–40%**!',
          'Never keep funding a failing product simply because `"We already spent ₹4 Cr on it"` (**Sunk Cost Fallacy**)—decisions depend strictly on *forward* incremental NPV!'
        ],
        whyImportant: 'Stops MBA leaders from confusing revenue volume with profitable value creation.',
        codeOrFormula: [
          'CM1 = Net Revenue - COGS | CM2 = CM1 - Fulfillment/Payment/Shipping | CM3 = CM2 - Performance Marketing!',
          'CAC Payback (Months) = Blended_CAC / (Monthly_ARPU * Gross_Margin_%)   // Healthy Target <= 12 Months!',
          'Price Elasticity = (% Change in Qty Demanded) / (% Change in Price)  // |E| < 1 => Raise Price lifts Revenue!'
        ],
        keyTerms: [
          ['Contribution Margin (CM1/2/3)', 'Per-order cash remaining after subtracting variable product, logistics, and acquisition costs to cover fixed overhead.'],
          ['CAC Payback Period', 'Months needed for a customer’s gross-margin cash flow to recover upfront Customer Acquisition Cost.'],
          ['Sunk Cost Fallacy', 'Irrationally throwing good future capital after irrecoverable past expenditures rather than forward ROI.'],
          ['Value-Based Pricing', 'Pricing anchored to measurable customer ROI/ROI saved rather than naive Cost-Plus markup.']
        ],
        branches: [
          ['Unit Economics', ['CM1 vs CM2 vs CM3', 'Beware Vanity GMV', 'Refund/COD Leakage']],
          ['Pricing Power', ['Elasticity |E| < 1', 'Good-Better-Best', 'Kill Margin-Killing Discounts']],
          ['SaaS / Growth', ['Blended vs Paid CAC', 'Gross-Margin LTV', 'Payback < 12 Mos']],
          ['Rational Choices', ['Incremental Margin', 'Drop Sunk Costs', 'Opportunity Cost']]
        ],
        realLife: [
          'Catching a D2C clothing brand whose 30% Cash-on-Delivery RTO returns wiped out entire CM2 per-order profit!',
          'Increasing B2B SaaS ACV 28% smoothly simply by replacing flat pricing with Usage + Enterprise Compliance tiers.',
          'Shutting down a dead unprofitable regional warehouse cleanly despite ₹80L prior setup cost ("Sunk Cost").'
        ],
        mistakes: [
          'Calculating Customer Lifetime Value (`LTV = ARPU * Months`) using **Revenue** instead of **Gross Margin** (overstates cash vastly!).',
          'Slashing prices 20% permanently on thin 25% gross-margin products (you must sell **5× more units** just to earn the same rupee profit!).'
        ],
        practicalGoals: [
          'Audit a messy D2C startup P&L computing exact `CM1`, `CM2`, `CM3` per order.',
          'Model a SaaS `LTV / CAC` + Monthly Payback Sensitivity sheet cleanly using Gross Margin (not revenue!).',
          'Evaluate a Discounting vs Value-Bundling trade scenario proving impact on operating profit.'
        ],
        expectedOutputs: [
          'Per-Order CM1/CM2/CM3 Unit Audit',
          'Gross-Margin LTV & CAC Payback Sheet',
          'Elasticity & Tier-Pricing Profit Memo'
        ],
        quizzes: [
          { q: 'Why MUST SaaS/Subscription **LTV (Lifetime Value)** multiply lifetime duration by **Gross Margin %**, never raw Revenue?', opts: ['Because server, support, and COGS costs still must be paid every month—raw Revenue LTV massively overstates cash available to pay back CAC!', 'Gross margin skips churn', 'CAC uses tax', 'Revenue changes monthly'], ans: 'A', exp: 'Only gross profit contribution repays Customer Acquisition Cost and fixed overhead.', hint: 'Subtract COGS/delivery first.', lvl: 'Beginner' },
          { q: 'If a retail product carries a **`25%` Gross Margin** (₹100 price, ₹75 cost -> ₹25 profit) and you offer a **`10%` flat discount** (₹90 price -> ₹15 profit), how much must unit volume jump just to earn the SAME total profit?', opts: ['Must sell **+67% more units** (`25/15 = 1.67×`)—showing how reckless discounting destroys profit!', 'Only +10% more units', '+5% units', 'Zero extra units'], ans: 'A', exp: 'Discounts come 100% straight out of bottom-line margin dollars.', hint: 'Discount cuts ₹25 profit down to ₹15!', lvl: 'Beginner' },
          { q: 'An EdTech startup argues `"We must invest another ₹2 Cr into this failing app because we already spent ₹5 Cr!"`. What cognitive trap is this?', opts: ['**Sunk Cost Fallacy**—evaluate purely *forward* incremental cash flows & opportunity cost, never irrecoverable past spend!', 'Economies of scale', 'Elasticity shift', 'Network effect'], ans: 'A', exp: 'Past sunk capital cannot be recovered regardless of tomorrow’s decision.', hint: 'Throwing good money after lost money.', lvl: 'Beginner' },
          { q: 'What danger hides when an e-commerce founder pitches **`₹80 Cr GMV`** with **`-12%` CM2 Contribution Margin** ("We’ll make it up on scale")?', opts: ['Without clear structural cost drops, selling MORE subsidized orders accelerates cash burn exponentially toward insolvency!', 'GMV converts to EBITDA', 'Marketing turns free', 'Fixed costs vanish'], ans: 'A', exp: 'Fix negative variable unit margins before pouring acquisition spend on scale.', hint: 'Never scale negative variable unit margin.', lvl: 'Intermediate' },
          { q: 'When Price Elasticity of Demand equals **`-0.4`** (Inelastic) for an enterprise compliance tool, how does raising price `+15%` impact revenue and profit?', opts: ['Volume dips slightly (~6%), driving **Total Revenue UP +8% and Operating Profit sharply higher**!', 'Volume drops 40%', 'Revenue collapses', 'Profit turns negative'], ans: 'A', exp: 'Inelastic segments (`|E| < 1`) gain revenue and pure margin when priced to true value.', hint: '|E| < 1 inelastic value pricing.', lvl: 'Intermediate' },
          { q: 'Why track **CAC Payback Period (Months)** cleanly alongside raw `LTV : CAC` ratio (`3:1`)?', opts: ['A `5:1` LTV/CAC that takes **38 months** to pay back drains startup working capital fatally unless funded cheaply!', 'Payback ignores churn', 'LTV runs weekly', 'CAC equals margin'], ans: 'A', exp: 'Capital efficiency depends heavily on how rapidly acquisition cash returns.', hint: 'Working capital survival & payback speed.', lvl: 'Intermediate' },
          { q: 'In **Good-Better-Best 3-Tier Pricing**, why do SaaS companies introduce a strategic high-priced **"Enterprise Anchor Tier"**?', opts: ['Captures high willingness-to-pay from large buyers AND makes the middle **Pro Tier** feel high-value by contrast (**Anchoring**)!', 'Nobody buys middle tier', 'Hides bugs', 'Eliminates free trial'], ans: 'A', exp: 'Structured tier anchoring segments customer willingness-to-pay cleanly without leaving money on the table.', hint: 'Segment WTP + behavioral anchoring.', lvl: 'Advanced' },
          { q: 'What hidden distortion strikes when teams quote **"Blended CAC"** (`Marketing Spend / All Signups including Organic`) to justify heavy paid ad spend?', opts: ['Masks terrible unprofitable **Incremental Paid CAC** behind free organic word-of-mouth traffic—ALWAYS track **Marginal Paid CAC** independently!', 'Blended CAC always higher', 'Organic costs double', 'Skips attribution'], ans: 'A', exp: 'Incremental channel efficiency (`Marginal Paid CAC`) decides whether scaling ad spend creates or destroys value.', hint: 'Isolate Marginal Paid CAC from free organic.', lvl: 'Advanced' },
          { q: 'Why does **High Customer Churn (`8%/month`)** cap subscription scaling catastrophically even with cheap CAC?', opts: ['At 8% monthly churn (~63% annual loss!), growth hits a concrete ceiling where new sales merely replace leaking buckets instead of compounding!', 'Churn cuts server bills', 'ARPU doubles', 'LTV hits infinity'], ans: 'A', exp: 'Retention forms the base of compounding subscription economics (`LTV ≈ GM / Churn`).', hint: 'Leaky bucket retention ceiling.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s1_exec_comms',
        title: 'Executive Communication, Minto Pyramid & Board Decks',
        category: 'Leadership Comms',
        description: 'Structure SCQA problem statements, Bottom-Line-Up-Front (BLUF) memos & McKinsey-grade slide decks that move rooms.',
        iconName: 'Presentation',
        tools: ['Minto Pyramid / SCQA', 'PowerPoint / Google Slides'],
        whereUsed: ['Consulting Case Decks', 'Board Reviews', 'Product & CXO Memos'],
        englishChannel: 'Firm Learning / Slide Cow',
        hindiChannel: 'Think School / Ankur Warikoo',
        searchTopic: 'Minto Pyramid Principle SCQA McKinsey Consulting Slide Action Titles',
        lessonIds: ['mba_s1_ec1m', 'mba_s1_ec2m', 'mba_s1_ec3m'],
        lessonTitles: [
          'Answer-First Thinking: Minto Pyramid & Crisp SCQA Framing',
          'Action Titles ("So What?") & MECE Issue-Tree Structuring',
          'Executive Writing Hygiene: Eliminating Wall-of-Text & Data Chart Clutter'
        ],
        summaries: [
          'Never save your recommendation for Slide 24—put the **Answer First (BLUF)** in 30 seconds, backed by MECE pillars!',
          'Replace lazy topic slide titles (`"Q3 Sales"`) with insight **Action Titles (`"South Region Price Cuts Compressed Margin 320bps"`)**!',
          'Structure complex messy problems into clean **MECE (Mutually Exclusive, Collectively Exhaustive)** branches before pulling charts.'
        ],
        concepts: [
          'Senior VPs lose patience cleanly in 45 seconds when junior managers walk chronologically `"First we downloaded data, then cleaned Excel, then..."` (**Mystery Novel Style**)—ALWAYS speak **Minto Answer-First**: Conclusion -> 3 Supporting Arguments -> Evidence!',
          'Read ONLY the **Top Action Titles** across all 12 slides in your deck: if those 12 headlines alone tell the full logical story (**Horizontal Storyline**), your deck is board-ready!',
          '**MECE** prevents missed root causes and double-counting: e.g., Profit Problem splits cleanly into `Revenue (Price × Volume)` and `Cost (Fixed + Variable)`!'
        ],
        whyImportant: 'Consulting/CXO signature communication skill separating high-potential MBA leaders immediately.',
        codeOrFormula: [
          'SCQA Opening:\nSituation (Agreed Fact) -> Complication (Why Now/Pain) -> Question -> Answer (Recommendation FIRST!)',
          'Bad Title: "Customer Churn Analysis"\nAction Title: "Onboarding Drop in Days 1–7 Drives 68% of Annual Churn; Fix Saves ₹1.8 Cr"',
          'MECE Test: Do branches overlap anywhere (Mutually Exclusive)? Together cover 100% of problem (Collectively Exhaustive)?'
        ],
        keyTerms: [
          ['Minto Pyramid (BLUF)', 'Leading immediately with core conclusion/recommendation up front, supported underneath by grouped logic & proof.'],
          ['SCQA Narrative', 'Situation -> Complication -> Question -> Answer framing winning executive buy-in in 3 sentences.'],
          ['MECE Framework', 'Partitioning any business problem cleanly with zero overlap and zero blind-spot gaps.'],
          ['Action Title ("So What?")', 'Full-sentence slide headline stating the key takeaway proven by that slide’s chart/table.']
        ],
        branches: [
          ['Answer First', ['BLUF in 30s', 'SCQA Hook', '3 Key Pillars']],
          ['Action Titles', ['"So What?" Headlines', 'Horizontal Storyline', 'Kill Vague Labels']],
          ['MECE Trees', ['Profit = Rev - Cost', 'Zero Overlaps', 'No Blind Spots']],
          ['Clean Visuals', ['1 Insight Per Slide', 'Highlight Key Bar', 'Pre-Read 1-Pager']]
        ],
        realLife: [
          'Winning a 5-minute CEO budget approval cleanly with a 1-page Minto Memo after peer teams lost attention on 40-slide dumps.',
          'Turning a rambling 10-minute status meeting into a crisp 90-second SCQA decision update.',
          'Structuring a B-School Case Competition winning deck cleanly using Horizontal Action-Title storylines.'
        ],
        mistakes: [
          'Using generic 2-word labels (`"Market Overview"`, `"Conclusion"`) as slide headers instead of crisp takeaway Action Titles.',
          'Reading dense 80-word slide paragraphs aloud while distracted executives race ahead skipping your voice.'
        ],
        practicalGoals: [
          'Rewrite 4 lazy topic titles (`"Churn Data"`, `"Costs"`) into crisp quantified **Action Titles**.',
          'Draft a tight 4-sentence SCQA Recommendation Memo for a real campus or company initiative.',
          'Build a clean 3-level MECE Profitability Issue Tree decomposing a margin decline cleanly.'
        ],
        expectedOutputs: [
          '4 Converted Action-Title Headlines',
          '4-Sentence SCQA Executive Brief',
          'MECE Margin Diagnostic Tree'
        ],
        quizzes: [
          { q: 'Why does the **Minto Pyramid Principle** place the main recommendation **FIRST ("Answer-First")** instead of building suspense until the final slide?', opts: ['Busy executives grasp the destination immediately and evaluate supporting evidence logically rather than guessing where a long walkthrough leads', 'First slides load faster', 'PowerPoint bans final slides', 'Hides bad math'], ans: 'A', exp: 'Top-down synthesis matches executive decision-making under tight time limits.', hint: 'Lead with recommendation, follow with support.', lvl: 'Beginner' },
          { q: 'Which slide headline follows proper consulting **Action Title ("So What?")** discipline?', opts: ['`"Tier-2 City Checkout Dropoffs Account for 64% of Lost Revenue; UPI Auto-Retry Recovers ₹2.4 Cr"`', '`"Checkout Funnel Data Q3"`', '`"Slide 4: Analysis"`', '`"Revenue Overview"`'], ans: 'A', exp: 'Action Titles state the explicit quantified insight proven below.', hint: 'Full insight takeaway, not topic label.', lvl: 'Beginner' },
          { q: 'What does **MECE** stand for when structuring MBA case/consulting problem trees?', opts: ['**Mutually Exclusive, Collectively Exhaustive** (branches don’t overlap and leave zero gaps)', 'Mostly Easy, Cheap Execution', 'Minimum Effort, Clear Ending', 'Market Entry, Cost Estimate'], ans: 'A', exp: 'MECE rigor prevents duplicate analysis and missed root drivers.', hint: 'Zero overlaps + zero blind spots.', lvl: 'Beginner' },
          { q: 'How do you quickly verify **Horizontal Flow ("Storyline")** across a 10-slide board presentation before presenting?', opts: ['Read ONLY the 10 **Action Titles** sequentially—they alone should read like a coherent, convincing 1-minute executive memo!', 'Check animation transitions', 'Count total colors', 'Spellcheck footer'], ans: 'A', exp: 'Ghost-deck Action Title checks expose logical jumps immediately before polishing charts.', hint: 'Headlines alone tell the full story.', lvl: 'Intermediate' },
          { q: 'In **SCQA Framing**, what role does the **"Complication (`C`)"** perform right after stating an agreed **Situation (`S`)**?', opts: ['Identifies the urgent friction, threat, or shifting disruption forcing a concrete decision/action *now*', 'Lists employee birthdays', 'Summarizes appendix', 'Skips numbers'], ans: 'A', exp: 'Complication creates immediate executive urgency for the Question & Answer.', hint: 'Urgent trigger forcing action now.', lvl: 'Intermediate' },
          { q: 'Why violate **MECE** if a Retail Turnaround plan splits causes into: `(1) High Discounts`, `(2) Online Competition`, `(3) Falling Margin`?', opts: ['Falling Margin IS the outcome (overlaps with High Discounts), while fixed overhead/store ops/mix are missing—dirty overlap & blind spots!', 'Three branches illegal', 'Needs 10 slides', 'Costs lack metrics'], ans: 'A', exp: 'Keep tree branches cleanly on comparable structural axes (`Price`, `Volume`, `Variable Cost`, `Fixed Cost`).', hint: 'Overlapping metric + cause violates MECE.', lvl: 'Intermediate' },
          { q: 'During a high-stakes board Q&A when a Director interrupts Slide 3 asking `"Skip ahead—how much CAPEX does this take?"`, how should an MBA leader react?', opts: ['Answer crisp in 1 sentence (`"₹1.4 Cr with 11-month payback"`), note exact slide/appendix backup, and stay composed seamlessly!', 'Refuse until finishing slides 4–12', 'Panic quietly', 'Read bullet 1 again'], ans: 'A', exp: 'Answer-First agility lets leaders converse dynamically rather than reciting scripts.', hint: 'Answer directly immediately with poise.', lvl: 'Advanced' },
          { q: 'Why place **Supporting Charts/Annotations directly matching the Action Title** with ONE highlighted accent color (`grey out noise, highlight key driver!`)?', opts: ['Directs attention instantly within 3 seconds onto the specific trend proving the headline without forcing eyes to hunt messy grids!', 'Hides competitors', 'Saves printer ink', 'Removes axis labels'], ans: 'A', exp: 'Preattentive visual highlighting accelerates comprehension massively.', hint: 'Mute clutter, highlight key takeaway bar.', lvl: 'Advanced' },
          { q: 'Why is a tight **1-Page Narrative Memo ("6-Pager / 1-Pager Pre-Read")** often superior to loose PowerPoint bullets for strategic debates?', opts: ['Full prose sentences expose sloppy hand-waving gaps that ambiguous 4-word bullet fragments easily hide!', 'Slides lack charts', 'Word runs faster', 'PDFs delete verbs'], ans: 'A', exp: 'Structured narrative forces crisp causal logic cleanly before discussion.', hint: 'Full prose prevents ambiguous bullet fog.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s1_mkt_metrics',
        title: 'Marketing Analytics, Funnel Conversion & Attribution',
        category: 'Marketing Growth',
        description: 'Optimize AARRR pirate funnels, spot vanity reach vs conversion lift, cohort retention & attribution honesty.',
        iconName: 'Target',
        tools: ['Cohort Retention Sheet', 'AARRR Funnel Diagnostic'],
        whereUsed: ['Brand & Growth Marketing', 'Product Marketing', 'Consumer Tech'],
        englishChannel: 'Reforge / Lenny’s Podcast',
        hindiChannel: 'Think School / Raj Shamani Clips',
        searchTopic: 'AARRR Funnel Cohort Retention Marketing Attribution Incrementality',
        lessonIds: ['mba_s1_mk1', 'mba_s1_mk2', 'mba_s1_mk3'],
        lessonTitles: [
          'AARRR Funnel Leaks: Diagnosing Acquisition vs Activation vs Retention Drops',
          'Cohort Retention Curves: Flattening Curves Over Vanity Signups',
          'Last-Click vs Incrementality (Holdout Geo Tests) Against Ad Spend Waste'
        ],
        summaries: [
          'Never pour paid ads into an activation/retention funnel leaking 85% of new users on Day 1—fix the biggest step drop first!',
          'Measure whether Cohort retention lines **flatten horizontally above zero** rather than plunging to 0% by Month 4.',
          'Recognize how Last-Click brand-search ads steal credit for users who ALREADY intended to buy—prove true **Incrementality**!'
        ],
        concepts: [
          'Buying Instagram ads for `"Brand Name Search"` or `"Retargeting recent cart visitors"` shows gorgeous 8× ROAS inside Ad Manager yet drives nearly ZERO **Incremental Lift**—test **Geo Holdouts** to measure true causal lift!',
          'A flat Cohort Retention curve stabilizing at `25%` after Week 8 signals genuine **Product-Market Fit**, whereas a curve diving toward `0%` means you are buying temporary rental traffic!',
          'Fixing a `20% -> 40%` Onboarding Activation bottleneck DOUBLES downstream paid revenue without spending ₹1 extra on Google/Meta ads!'
        ],
        whyImportant: 'Transforms marketing managers from impression-chasers into accountable revenue & retention drivers.',
        codeOrFormula: [
          'AARRR Steps: Acquisition -> Activation ("Aha! Moment") -> Retention -> Referral -> Revenue!',
          'iROAS (Incremental ROAS) = (Treatment_Rev - Control_Holdout_Rev) / Incremental_Ad_Spend',
          'Cohort Retention % (Month m) = Active_Users_in_Month_m / Original_Cohort_Signups * 100'
        ],
        keyTerms: [
          ['Cohort Retention Curve', 'Tracking what % of a signup month batch stays active over Months 1–12; flattening above zero proves lasting value.'],
          ['Incremental Lift (iROAS)', 'Net extra sales actually caused by ads vs baseline sales that would have happened organically anyway.'],
          ['Activation "Aha!" Event', 'Specific early behavior (`first 3 orders`, `invited teammate`) strongly separating long-term retained users from churners.'],
          ['Last-Click Bias', 'Giving 100% credit to the final branded search click right before checkout while ignoring prior awareness/product touchpoints.']
        ],
        branches: [
          ['AARRR Funnel', ['Spot Biggest Leak', 'Activation > Top Spend', 'Viral K-Factor']],
          ['Cohort Curves', ['Track Monthly Cohorts', 'Curve Must Flatten', 'Spot Early Decay']],
          ['Attribution', ['Last-Click Trap', 'Brand Search Illusion', 'Geo Holdout Test']],
          ['Customer Insights', ['RFM Segments', 'Win/Loss Calls', 'Net Promoter Drivers']]
        ],
        realLife: [
          'Proving via a 2-week Geo Holdout that turning off branded Google search ads lost almost zero total sales—freeing ₹18L/quarter into real cold acquisition!',
          'Cutting Meta CAC waste cleanly after Cohort charts showed coupon-hunter cohorts churned 96% by Month 2.',
          'Lifting 90-day SaaS retention +18% simply by guiding new signups to their first template completion in <3 minutes.'
        ],
        mistakes: [
          'Celebrating `"1 Million Impressions & 50,000 Installs"` while Month-1 active retention collapses to `1.8%`.',
          'Paying ad agencies on raw platform-reported ROAS (each ad platform double-claims the SAME checkout conversion!).'
        ],
        practicalGoals: [
          'Diagnose a 5-stage e-commerce AARRR funnel identifying the single highest-leverage percentage bottleneck.',
          'Build and read a 6-month triangular Cohort Retention Heatmap distinguishing healthy flattening vs decay.',
          'Design a crisp 4-week Paid-Ad Geo Holdout Incrementality experiment brief.'
        ],
        expectedOutputs: [
          'AARRR Bottleneck ROI Prioritization Sheet',
          'Triangular Cohort Retention Heatmap',
          'Causal Geo-Holdout Incrementality Plan'
        ],
        quizzes: [
          { q: 'Which shape on a multi-month **Cohort Retention Curve** proves an app has achieved real durable value rather than temporary ad hype?', opts: ['The curve drops initially then **flattens cleanly into a steady horizontal plateau above 0%** (e.g., 28% still active Month 6–12)', 'Dives smoothly down to 0% by Month 4', 'Starts at 5% and drops', 'Only tracks Day 1'], ans: 'A', exp: 'A flattening tail cohort proves a loyal core experiences ongoing recurring value.', hint: 'Flattening horizontal retention plateau.', lvl: 'Beginner' },
          { q: 'Why can bidding heavily on **Exact Brand-Name Search Ads** (when your brand already ranks #1 organically!) look amazing on Last-Click ROAS yet waste real money?', opts: ['Most users typing your exact brand name already intended to buy organically—paid ads steal last-click credit for sales you already owned (**Low Incrementality**)!', 'Google blocks brand clicks', 'Users dislike green links', 'ROAS turns negative mathematically'], ans: 'A', exp: 'Distinguish correlation attribution from true causal incrementality via holdout experiments.', hint: 'Cannibalizing existing organic intent.', lvl: 'Beginner' },
          { q: 'An app gains `100,000` paid installs/month, yet only `12%` finish setup (`Activation`), and `2%` remain by Day 30. What priority fixes ROI fastest?', opts: ['Pause heavy scaling ads temporarily and fix the broken **Onboarding Activation & Core Product Value** FIRST!', 'Double Instagram ad spend immediately', 'Buy celebrity billboards', 'Change app icon color'], ans: 'A', exp: 'Fix leaky core product buckets before pouring expensive ad water inside.', hint: 'Fix leaking funnel before scaling ad spend.', lvl: 'Beginner' },
          { q: 'Why does adding Meta Ads ROAS (`4.2x`) + Google Ads ROAS (`5.1x`) routinely exceed total company Shopify sales?', opts: ['Each ad platform independently claims 100% credit for the SAME customer who clicked both a reel and a search link (**Double Counting**)!', 'Shopify deletes taxes', 'ROAS skips discounts', 'Users buy twice'], ans: 'A', exp: 'Reconcile platform-claimed attribution against unified Holdout / MMM / MER (`Total Rev / Total Ad Spend`).', hint: 'Overlapping cross-platform double counting.', lvl: 'Intermediate' },
          { q: 'How does **MER (Marketing Efficiency Ratio = Total Business Revenue / Total Paid Ad Spend)** defeat platform self-attribution games?', opts: ['Provides an honest top-line cash-truth check against total revenue growth without trusting self-grading ad pixels', 'Tracks individual clicks', 'Replaces analytics', 'Measures email opens'], ans: 'A', exp: 'Top-down MER + Incrementality keeps marketing budgets financially accountable.', hint: 'Honest macro business efficiency truth.', lvl: 'Intermediate' },
          { q: 'What separates **RFM Segmentation** (`Recency, Frequency, Monetary`) from naive age/city demographic personas?', opts: ['Targets customers based on actual proven **purchase behavior** (`VIP Champions` vs `At-Risk Lapsing` vs `One-Time Discount Hunters`)!', 'Uses horoscope dates', 'Skips CRM data', 'Needs 0 math'], ans: 'A', exp: 'Behavioral RFM segmentation drives vastly sharper lifecycle retention campaigns.', hint: 'Behavior predicts value better than age.', lvl: 'Intermediate' },
          { q: 'Why run a **2-Week Geo-Holdout Test** (ads OFF in matched Test Cities vs ON in Control Cities) for upper-funnel YouTube/TV awareness campaigns?', opts: ['Directly measures true incremental city-level revenue lift where cookie/click pixels cannot track cross-device viewing cleanly!', 'Saves 2 cities forever', 'Blocks Google Analytics', 'Skips creative assets'], ans: 'A', exp: 'Geo-matched experiments establish clean causal marketing ROI across offline/cross-device touchpoints.', hint: 'Causal cross-device incrementality proof.', lvl: 'Advanced' },
          { q: 'Why segment retention cohorts separately by **Acquisition Channel (`Organic Referral` vs `50%-Off Coupon Ads`)** instead of averaging all users?', opts: ['Discount-acquired coupon users often churn immediately post-promo while referral users retain 4× longer—blending hides terrible paid channels!', 'Referral costs 10x', 'Coupons raise LTV', 'Apps ban channels'], ans: 'A', exp: 'Channel-sliced payback reveals which acquisition sources actually create durable LTV.', hint: 'Channel quality determines true payback.', lvl: 'Advanced' },
          { q: 'What dangerous bias arises when judging an enterprise B2B marketing campaign’s ROI after **only 14 days** when typical deal cycles take **90 days**?', opts: ['**Right-Censoring Time Lag Bias** falsely marks slow high-value enterprise pipeline touches as `"Zero Revenue"` before deals close!', 'Deals close faster', 'Costs turn free', 'CRM deletes leads'], ans: 'A', exp: 'Respect full sales-cycle attribution windows and evaluate intermediate qualified pipeline metrics (`SQLs`).', hint: 'Match evaluation window to sales cycle length.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s1_ops_systems',
        title: 'Operations Systems, Bottleneck Queues & Inventory Tradeoffs',
        category: 'Operations Strategy',
        description: 'Apply Little’s Law (`WIP = Throughput × CycleTime`), Newsvendor stocking & Bullwhip dampening across ops.',
        iconName: 'Truck',
        tools: ['Operations Queuing Sheet', 'EOQ & Safety Stock Model'],
        whereUsed: ['Supply Chain & Logistics', 'Quick Commerce / Ops', 'Healthcare & Service Ops'],
        englishChannel: 'MIT Supply Chain / CFI Operations',
        hindiChannel: 'Think School / Gate Smashers Ops',
        searchTopic: 'Littles Law Bullwhip Effect Safety Stock Inventory Operations MBA',
        lessonIds: ['mba_s1_op1', 'mba_s1_op2', 'mba_s1_op3'],
        lessonTitles: [
          'Process Flow & Little’s Law: Why Utilization 99% Destroys Wait Times',
          'Safety Stock Math, Service Levels (`Z * sigma * sqrt(L)`) & Newsvendor Tradeoffs',
          'Dampening the Bullwhip Effect Across Multi-Tier Supply Chains'
        ],
        summaries: [
          'Recognize nonlinear queuing spikes above 85% capacity—don’t staff call centers/dark stores to 98% utilization!',
          'Size inventory buffers scientifically balancing stockout lost margin against perishability/markdown waste.',
          'Stop batch-ordering distortions and promotional spikes from whipping suppliers 5× harder upstream (**Bullwhip**).'
        ],
        concepts: [
          'At **98% hospital bed or server utilization**, any slight random arrival burst creates **infinite exponential wait lines** (`Wait ∝ rho / (1 - rho)`)! Smart Ops managers intentionally hold 15–20% slack capacity on high-variance customer services!',
          'The **Bullwhip Effect**: tiny ±10% retail customer swings explode into ±80% factory order whips upstream due to monthly batching, price promos, and panic hoarding—cured via shared real-time **POS Sell-Through Data** and smaller frequent replenishment!',
          'Over-stocking 1-day fresh bakery/fashion costs full markdown (`Co`), whereas stocking out loses margin (`Cu`)—**Critical Ratio = `Cu / (Cu + Co)`** sets optimal stock cleanly!'
        ],
        whyImportant: 'Equips MBA managers to cut stockouts, wait times, and working-capital inventory cash traps.',
        codeOrFormula: [
          'Little’s Law: L = lambda * W  (Avg WIP Inventory = Throughput Rate * Avg Lead/Cycle Time!)',
          'Safety Stock (Demand Uncertainty) = Z_service * sigma_daily_demand * SQRT(Lead_Time_Days)',
          'Newsvendor Critical Service Ratio = Underage_Cost / (Underage_Cost + Overage_Cost)'
        ],
        keyTerms: [
          ['Little’s Law (`L = λW`)', 'Fundamental steady-state relation tying Work-in-Progress directly to Throughput and Lead Time.'],
          ['95%+ Utilization Trap', 'Queuing nonlinearity where running variable human/delivery queues near 100% causes explosive wait-time spikes.'],
          ['Bullwhip Effect', 'Demand variability amplifying wildly upstream across distributors/factories due to batching and delayed POS visibility.'],
          ['Safety Stock Buffer', 'Extra inventory guarding specifically against demand spikes and supplier lead-time variance (`sqrt(L)`).']
        ],
        branches: [
          ['Queues & Flow', ['Little Law L = λW', 'Avoid >85% Util Trap', 'Pool Parallel Queues']],
          ['Inventory ROI', ['Safety Stock Formula', 'Newsvendor Cu/(Cu+Co)', 'Halve Lead Time Win']],
          ['Bullwhip Fix', ['Share Live POS Data', 'Everyday Low Price', 'Smaller Frequent Orders']],
          ['Service Ops', ['Triaged Fast Lanes', 'Manage Wait Perception', 'Cross-Train Staff']]
        ],
        realLife: [
          'Slashing customer bank/airport counter waits 60% simply by merging 4 separate lines into 1 **Pooled Single Serpentine Queue**!',
          'Freeing ₹3.2 Cr cash stuck in excess Safety Stock across regional hubs by negotiating supplier Lead Time down from 16 days to 4 days (`sqrt(16)=4 -> sqrt(4)=2` halves safety stock!).',
          'Stopping Diwali flash-promo panic shortages cleanly by replacing forward-buying spikes with real-time EDI POS sharing.'
        ],
        mistakes: [
          'Targeting `"100% Nurse / Support Agent / Rider Utilization"` (guarantees horrific 40-minute wait collapses during slight bursts!).',
          'Keeping fixed arbitrary `"Always hold 30 days stock"` rules across both steady staples and volatile seasonal SKUs.'
        ],
        practicalGoals: [
          'Compute queue wait-time growth from `70% -> 85% -> 95%` utilization demonstrating why slack protects SLAs.',
          'Calculate Safety Stock & Newsvendor Critical Ratio across a high-margin tech SKU vs perishable SKU.',
          'Diagnose 4 drivers of Bullwhip amplification in a retail case and map operational fixes.'
        ],
        expectedOutputs: [
          'Queuing Utilization-vs-Wait Analysis',
          'Safety Stock & Newsvendor Optimization Sheet',
          'Bullwhip Mitigation Strategy Plan'
        ],
        quizzes: [
          { q: 'Why does aiming for **`98%` Staff Utilization** in a customer support call center or hospital ER backfire disastrously?', opts: ['Under random arrivals, queue wait times explode non-linearly toward infinity near 100% utilization (`1 / (1 - rho)`)!', 'Staff quit at 98%', 'Software crashes at 98%', 'Payroll doubles'], ans: 'A', exp: 'High-variability service systems need intentional surge slack (typically 75–85% target utilization).', hint: 'Exponential queuing explosion near 100%.', lvl: 'Beginner' },
          { q: 'How does merging 5 separate grocery checkout lines into **1 Shared Single Queue feeding 5 counters** cut average wait variance cleanly?', opts: ['**Queue Pooling** prevents getting stuck behind one slow cart while adjacent counters sit idle, slashing maximum waits dramatically!', 'Cashiers scan 5× faster', 'Removes barcodes', 'Shrinks items'], ans: 'A', exp: 'Pooled servers eliminate idle-capacity waste alongside stranded slow queues.', hint: 'Eliminate idle counter while stuck in slow line.', lvl: 'Beginner' },
          { q: 'What is the **Bullwhip Effect** in multi-echelon supply chains?', opts: ['Small consumer demand ripples amplify into huge erratic inventory swings upstream across wholesalers and factories!', 'Faster truck speeds', 'Lower shipping rates', 'Zero warehouse inventory'], ans: 'A', exp: 'Order batching, price promos, and unshared POS forecasts magnify upstream noise.', hint: 'Small consumer wobble -> huge factory swing.', lvl: 'Beginner' },
          { q: 'Applying Little’s Law (`Inventory = Throughput × CycleTime`), if you cut factory production **Lead Time in HALF** while holding daily demand constant, what happens to Work-In-Progress cash tied up?', opts: ['**WIP Inventory halves (-50%)**, freeing huge working capital cash immediately!', 'WIP doubles', 'Throughput drops 50%', 'Zero change'], ans: 'A', exp: 'Faster cycle throughput shrinks pipeline working-capital bloat directly.', hint: 'Half CycleTime -> half WIP.', lvl: 'Intermediate' },
          { q: 'According to Safety Stock math (`Z * sigma * sqrt(L)`), why does cutting Supplier Lead Time from `16 days` to `4 days` shrink required safety buffer **by 50%**?', opts: ['Standard deviation of demand uncertainty scales with the **Square Root of Lead Time (`sqrt(16)=4 -> sqrt(4)=2`)**!', 'Prices drop half', 'Z hits zero', 'Suppliers pay taxes'], ans: 'A', exp: 'Shorter, reliable local replenishment dramatically shrinks required safety cash buffers.', hint: 'Square root of lead time (`4 -> 2`).', lvl: 'Intermediate' },
          { q: 'In the **Newsvendor Model**, a high-margin luxury jacket yields `₹2,000` gross profit (`Cu`) per sale and loses `₹500` salvage (`Co`) if unsold. What is its optimal **Critical Service Probability (`Cu / (Cu + Co)`)**?', opts: ['**80%** (`2000 / 2500 = 0.80`)—justifying stocking aggressively above average demand!', '20%', '50%', '100%'], ans: 'A', exp: 'Stocking generously makes financial sense whenever underage lost profit vastly exceeds overage markdown cost.', hint: '2000 / (2000 + 500).', lvl: 'Intermediate' },
          { q: 'Which 2 actions directly tame the **Bullwhip Effect** between retail stores and upstream factories?', opts: ['Share real-time daily **Consumer POS Sell-Through Data** directly upstream + adopt **Everyday Low Pricing** (avoiding huge quarterly forward-buy discount spikes!)', 'Order only twice per year', 'Hide retail sales', 'Add 4 more brokers'], ans: 'A', exp: 'Shared visibility and smaller continuous replenishment eliminate artificial order bursts.', hint: 'Live POS visibility + smooth pricing.', lvl: 'Advanced' },
          { q: 'When a fast-growing fulfillment warehouse merges **2 regional warehouses into 1 centralized hub**, roughly how does aggregate Safety Stock change (`Square Root Law of Inventory`)?', opts: ['Total needed safety stock **drops by ~29%** (`1 / sqrt(2)`) via statistical demand risk pooling across regions!', 'Doubles inventory', 'Stays 100% identical', 'Hits zero'], ans: 'A', exp: 'Centralization pools uncorrelated regional demand spikes (balanced carefully against outbound shipping lead time!).', hint: 'Risk pooling scales by 1/sqrt(N).', lvl: 'Advanced' },
          { q: 'Why implement **Triage / Express Fast-Track Lanes** (like Quick `<5 items` checkout or ER severity triage) inside mixed-job queues?', opts: ['Prevents short 1-minute tasks from suffering huge average wait delays stuck behind one giant 45-minute complex job (**Shortest Processing Time**)!', 'Doubles total workers', 'Bans big orders', 'Skips payment'], ans: 'A', exp: 'Separating quick variance classes cuts overall average waiting time per customer steeply.', hint: 'Prevent fast jobs starving behind giant jobs.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'MBA Semester 2',
    subtitle: 'Analytical Decision Mastery: Business Analytics & Forecasting, GenAI Management Workflows, Corporate Strategy, Accounting Controls, Org Talent & B2B Negotiation',
    modules: [
      buildCompactCourse({
        id: 'deg_mba_analytics',
        title: 'Applied Business Analytics, Forecasting & A/B ROI',
        category: 'Business Analytics',
        description: 'Run managerial regression/churn forecasts, separate correlation from causation & optimize marketing/price decisions.',
        iconName: 'BarChart3',
        tools: ['Excel Data Analysis / Python / R', 'A/B Significance Tools'],
        whereUsed: ['Strategy & BizOps', 'Product Management', 'Growth & Pricing Teams'],
        englishChannel: 'StatQuest / CFI Business Analytics',
        hindiChannel: 'Krish Naik / Chandoo',
        searchTopic: 'Business Analytics Regression Forecasting A/B Testing MBA Decision',
        lessonIds: ['deg_mba_an1', 'deg_mba_an2', 'deg_mba_an3'],
        lessonTitles: [
          'Statistical vs Business Significance: Lifting Margin, Not Just Tiny `p < 0.05` Noise',
          'Interpreting Multiple Regression Coefficients & Simpson’s Paradox in Boardrooms',
          'Demand Forecasting (`MAPE vs WAPE`), Seasonality & Confident Error Bands'
        ],
        summaries: [
          'Reject expensive redesigns that hit `p = 0.01` across 2M clicks yet yield only `+0.04%` revenue—demand **Practical Business ROI**!',
          'Avoid embarrassing boardroom blunders by slicing aggregated rates for **Simpson’s Paradox** confounding variables.',
          'Measure retail demand accuracy with **WAPE** (volume-weighted error) instead of blowing up `MAPE` on tiny-volume SKUs!'
        ],
        concepts: [
          'With 5,000,000 website hits, a meaningless `+0.02%` click color change hits `p < 0.01` statistical significance yet loses ₹50 Lakhs in engineering cost! Always check **Minimum Practically Significant Lift**!',
          '**Simpson’s Paradox**: Store Type A looks worse in total conversion only because Type A gets 90% hard enterprise leads while winning inside BOTH enterprise and SMB slices separately!',
          '**MAPE** explodes mathematically to `2,000%` whenever a small slow SKU sells `1` unit vs `20` forecasted—managers use **WAPE (`SUM(|Error|) / SUM(Actual)`)** to weight big-revenue errors honestly!'
        ],
        whyImportant: 'Equips MBA decision-makers to challenge misleading charts and extract genuine causal business lift.',
        codeOrFormula: [
          'WAPE (Weighted Absolute % Error) = SUM(|Actual - Forecast|) / SUM(Actual)  // Safe on 0/low SKUs!',
          'Practical ROI Gate: Expected Incremental Profit > Implementation + Opportunity Cost (NOT just p < 0.05!)',
          'Simpson Check: Always stratify Conversion/Margin rates by Mix (Channel / City Tier / Segment) BEFORE concluding!'
        ],
        keyTerms: [
          ['Statistical vs Practical Signif.', '`p < 0.05` proves an effect isn’t zero, whereas Effect Size proves whether lift actually pays back business cost!'],
          ['Simpson’s Paradox', 'Aggregate average reversing the true directional trend seen inside every underlying subgroup due to mix skew.'],
          ['WAPE Forecast Metric', 'Volume-weighted forecast error metric avoiding extreme low-volume SKU explosions seen in raw unweighted MAPE.'],
          ['Confounding Variable', 'Hidden third factor (`Holiday Season`, `Wealthy Region`) creating fake causal links between price/ads and sales.']
        ],
        branches: [
          ['Causal Decisions', ['Stat vs Practical ROI', 'Spot Confounders', 'Randomized A/B Holdout']],
          ['Board Pitfalls', ['Simpson’s Paradox', 'Survivorship Bias', 'Mix-Shift Effect']],
          ['Forecasting', ['WAPE Over MAPE', 'De-Seasonalize Trend', 'Prediction Intervals']],
          ['Regression', ['Hold Other Vars Fixed', 'Omitted Variable Bias', 'Confidence Bounds']]
        ],
        realLife: [
          'Preventing an executive team from canceling an effective rural loan agent program after exposing a Simpson’s Mix-Shift paradox!',
          'Switching retail inventory scorecards from broken `MAPE` to `WAPE` + `Bias %` immediately aligning planning incentives.',
          'Shutting down an expensive UI feature test despite `p = 0.02` because incremental net margin was less than server cost.'
        ],
        mistakes: [
          'Averaging store `MAPE` blindly across zero/low-volume SKUs producing nonsense 900% error reports.',
          'Mistaking observational correlation (`Premium users buy more -> send promo to force everyone Premium!`) for causation.'
        ],
        practicalGoals: [
          'Audit a messy conversion dataset uncovering a classic Simpson’s Paradox reversal across segments.',
          'Compare unweighted `MAPE` vs `WAPE` + `Forecast Bias` on a 10-SKU retail demand sheet.',
          'Evaluate a mock A/B experiment deciding Launch vs No-Launch based on Confidence Interval + Business ROI!'
        ],
        expectedOutputs: [
          'Simpson’s Paradox Executive Audit',
          'WAPE & Forecast Bias Scorecard',
          'Statistical vs Practical ROI Memo'
        ],
        quizzes: [
          { q: 'With `3,000,000` monthly users, an A/B pricing tweak yields `p = 0.008` with `+₹1.2 Lakhs/yr` lift—while engineering + maintenance costs `₹18 Lakhs/yr`. What should an MBA leader decide?', opts: ['**Do NOT launch**—statistical significance with huge samples detects tiny lifts that still fail **Practical Business ROI**!', 'Launch immediately because p < 0.01', 'Re-test 10 times', 'Double price blindly'], ans: 'A', exp: 'Statistical significance alone never justifies negative net-ROI investments.', hint: 'Separate p-value from business materiality.', lvl: 'Beginner' },
          { q: 'Why do supply-chain and retail MBA teams prefer **WAPE (`SUM(|Err|) / SUM(Actual)`)** over plain **unweighted MAPE**?', opts: ['Raw `MAPE` blows up to huge misleading % errors on `1–2` unit slow SKUs whereas WAPE weights error fairly by total unit/revenue volume!', 'WAPE hides high errors', 'MAPE bans decimals', 'Excel lacks SUM'], ans: 'A', exp: 'WAPE handles intermittent zero/low-volume SKUs cleanly and weights business-critical items proportionally.', hint: 'Avoid tiny-SKU % explosion.', lvl: 'Beginner' },
          { q: 'During **Simpson’s Paradox**, Sales Team A beats Team B in BOTH Enterprise (`40% vs 32%`) AND SMB (`22% vs 18%`), yet shows a LOWER total blended average. How is that mathematically possible?', opts: ['Team A handles overwhelmingly tough low-rate **SMB leads** while Team B gets mostly easy Enterprise leads (**Segment Mix Skew**)!', 'Arithmetic broke', 'Team A dropped customers', 'Totals cannot reverse'], ans: 'A', exp: 'Weighted mix shifts across unequal subgroup sizes can invert overall blended percentages completely.', hint: 'Unequal segment mix weights.', lvl: 'Beginner' },
          { q: 'Why MUST management decks inspect **Forecast Bias (`SUM(Forecast - Actual) / SUM(Actual)`)** alongside accuracy (`WAPE`)?', opts: ['`20% WAPE` could hide systematic `+20%` chronic over-forecasting bloating warehouse inventory or `-20%` under-forecasting causing empty shelves!', 'Bias counts employees', 'WAPE ignores signs', 'Bias checks spelling'], ans: 'A', exp: 'Tracking directional bias spots systematic sandbagging or excessive optimism cleanly.', hint: 'Detect chronic systematic over/under bias.', lvl: 'Intermediate' },
          { q: 'In WW2, analysts looked at returning bombers covered in wing bullet holes and proposed armoring ONLY wings. What analytical error did Abraham Wald expose (**Survivorship Bias**)?', opts: ['Planes hit in engines/cockpit **never returned** to be counted—you must armor the missing non-surviving areas, not just observed survivors!', 'Bullets missed wings', 'Wings weigh zero', 'Engines lack metal'], ans: 'A', exp: 'Studying strictly surviving startups, customers, or assets ignores dead/churned failures hiding crucial causes.', hint: 'Missing non-survivor failure data.', lvl: 'Intermediate' },
          { q: 'A regression shows Ice-Cream Ad Spend predicts Drowning rates strongly (`R^2 = 0.84`). Why shouldn’t regulators ban ads to prevent drownings?', opts: ['Classic **Omitted Confounding Variable (Summer Heat)** drives BOTH ice cream buying and beach swimming simultaneously!', 'Correlation equals causation', 'Need 100 more rows', 'Regression inverted signs'], ans: 'A', exp: 'Always probe missing causal confounders before turning observational correlations into policy.', hint: 'Confounding third variable.', lvl: 'Intermediate' },
          { q: 'When presenting sales forecasts to a Board, why display an **80% / 95% Prediction Interval Fan** alongside the single Base line?', opts: ['Communicates realistic uncertainty spread so Ops prepares flexible capacity contingencies instead of treating point estimates as exact destiny!', 'Makes slides busy', 'Hides poor modeling', 'Removes seasonality'], ans: 'A', exp: 'Range thinking equips operations and treasury teams with resilient safety bands.', hint: 'Honest uncertainty range planning.', lvl: 'Advanced' },
          { q: 'What **Goodhart’s Law** backlash hits an executive team that ties 100% of Support Manager bonuses strictly to `"Average Ticket Handle Time < 3 mins"`?', opts: ['Agents game the metric by hanging up/marking complex customer problems `"Solved"` prematurely—driving repeat tickets & churn sky-high!', 'Tickets solve faster genuinely', 'CSAT hits 100%', 'Costs vanish'], ans: 'A', exp: 'Pair speed KPIs with counter-balancing **Quality/CSAT/Re-Open** guardrails.', hint: 'Metric gaming when KPI becomes target.', lvl: 'Advanced' },
          { q: 'Why evaluate a **Difference-in-Differences (DiD)** pre/post baseline when measuring a city-level offline retail billboard launch?', opts: ['Controls for natural seasonal growth shifts common across both Test and matched Control cities during the campaign month!', 'Skips control cities', 'Doubles revenue', 'Measures clicks'], ans: 'A', exp: 'Comparing pre-to-post deltas across treated vs comparable control cities isolates true campaign lift.', hint: 'Subtract shared seasonal baseline shift.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_mba_mgmt_ai',
        title: 'AI Strategy, Enterprise Copilots & ROI Governance',
        category: 'AI Leadership',
        description: 'Evaluate Build-vs-Buy AI business cases, manage hallucination/IP governance & redesign real enterprise workflows.',
        iconName: 'Sparkles',
        tools: ['AI ROI Matrix', 'Governance & Risk Checklist'],
        whereUsed: ['Product Management', 'Digital Transformation', 'Consulting & Strategy'],
        englishChannel: 'Harvard Business Review / DeepLearning.AI AI for Everyone',
        hindiChannel: 'Think School / Krish Naik',
        searchTopic: 'AI Strategy Enterprise Adoption ROI Governance Management MBA',
        lessonIds: ['deg_mba_ai1', 'deg_mba_ai2', 'deg_mba_ai3'],
        lessonTitles: [
          'Where GenAI Creates Real P&L Value vs Hype-Driven POC Purgatory',
          'Total Cost of AI Ownership: API/Eval/Change-Management vs Build-vs-Buy',
          'Enterprise AI Governance: Data Privacy, Liability & Human-in-the-Loop Design'
        ],
        summaries: [
          'Anchor AI investments strictly in high-volume bottleneck workflows (support drafting, contract triage, internal knowledge search)—never vanity chatbots!',
          'Account for hidden AI OPEX: data cleaning, continuous evals, human review routing, and employee change-management training!',
          'Mandate zero-training-retention enterprise APIs, explicit copyright/PII boundaries, and human signoff on irreversible client/financial actions.'
        ],
        concepts: [
          '90% of corporate "AI Innovation Labs" stall inside endless shiny **Proof-of-Concept (POC) Purgatory** because they chase cool tech demos instead of fixing real P&L workflows with measurable baseline speed/cost savings!',
          'Do NOT train a custom expensive LLM when a clean SaaS workflow or RAG Copilot solves 85% of time savings in 3 weeks (**Buy/Configure > Build Custom** unless proprietary moat demands it!).',
          'AI governance isn’t red tape—it protects the company from pasting confidential M&A deals into public models or automating illegal biased credit rejections!'
        ],
        whyImportant: 'Prepares MBA leaders to capture durable productivity and competitive advantage safely with AI.',
        codeOrFormula: [
          'AI Business Case ROI = (Hours_Saved * Loaded_Wage + Revenue_Lift) - (API_Compute + Integration + Ongoing_Eval_Maint)',
          'Build vs Buy Rule: Commodity Support/Docs/Coding -> Buy SaaS Copilot | Proprietary Workflow Moat -> RAG / Domain Customize!',
          'Risk Tiering: Low-Risk Internal Draft -> Auto/Quick Review | High-Risk Legal/Medical/Credit -> Mandatory Human Signoff + Audit Log!'
        ],
        keyTerms: [
          ['POC Purgatory', 'Building dozens of isolated shiny AI demos that never cross into live integrated employee workflows or P&L impact.'],
          ['Change Management (Adoption)', 'Training teams, redesigning incentives, and integrating AI directly inside existing CRM/ERP screens so staff actually use it.'],
          ['Human-in-the-Loop (HITL)', 'Workflow gate ensuring AI accelerates 80% draft work while accountable humans approve final high-stakes decisions.'],
          ['Zero-Data-Retention Enterprise Tier', 'Contractual cloud AI terms guaranteeing proprietary company prompts/docs are NEVER used to train external public models.']
        ],
        branches: [
          ['P&L Value', ['Fix Slow Bottlenecks', 'Escape POC Trap', 'Measure Baseline First']],
          ['Build vs Buy', ['SaaS Commodity First', 'Full TCO Not Just API', 'Change Mgmt 50%']],
          ['Enterprise Risk', ['Zero-Retain Contracts', 'No Public PII Paste', 'Citation Grounding']],
          ['HITL Ops', ['AI Drafts 80%', 'Human Verifies High-Risk', 'Log Audit Trail']]
        ],
        realLife: [
          'Slashing legal contract review turnaround from 5 days to 4 hours by giving counsel a cited clause-comparison RAG co-pilot with human signoff!',
          'Killing a ₹1.5 Cr vanity "Custom LLM Training" proposal in favor of a ₹12 Lakh enterprise RAG knowledge hub saving 14 hours/rep/month.',
          'Banning consumer chatbot pasting cleanly while rolling out an approved Zero-Retention corporate AI workspace.'
        ],
        mistakes: [
          'Budgeting ONLY API token fees while forgetting **70% of real AI success cost**: clean data pipelines, eval QA, and employee workflow adoption!',
          'Letting an unverified chatbot quote legally binding refund/pricing exceptions automatically to angry customers!'
        ],
        practicalGoals: [
          'Score 4 candidate corporate AI proposals on Impact vs Feasibility vs Risk classifying Buy vs RAG vs Reject.',
          'Build a 12-month AI TCO & ROI Calculator factoring Integration, Eval Maintenance, Adoption, and Productivity Lift.',
          'Draft a crisp 1-Page Enterprise GenAI Acceptable Use & HITL Governance Policy.'
        ],
        expectedOutputs: [
          'AI Use-Case Build-vs-Buy Prioritization Matrix',
          'Full-TCO Enterprise AI ROI Sheet',
          '1-Page Corporate AI Governance Policy'
        ],
        quizzes: [
          { q: 'Why do most enterprise GenAI initiatives stall inside **"POC Purgatory"** delivering zero P&L impact?', opts: ['Teams chase isolated flashy chatbot demos disconnected from real core workflows, clean proprietary data, and measurable adoption KPIs!', 'LLMs stop running after 30 days', 'Servers ban JSON', 'Employees read too fast'], ans: 'A', exp: 'Production ROI demands workflow integration, user adoption, and clear baseline metrics.', hint: 'Demos disconnected from real daily workflows.', lvl: 'Beginner' },
          { q: 'What crucial contract clause MUST enterprise CIOs/MBAs demand before connecting confidential legal or HR files to a cloud LLM API?', opts: ['**Zero Data Retention / No Public Training Guarantee** ensuring company prompts never train vendor foundation models', 'Unlimited font colors', 'Free domain hosting', 'No JSON schemas'], ans: 'A', exp: 'Enterprise API terms legally protect corporate IP and regulated client privacy.', hint: 'Protect confidential data from model training.', lvl: 'Beginner' },
          { q: 'When an airline/retail customer-support chatbot hallucinates a fake `$500` refund policy promise, who holds legal accountability in court?', opts: ['**The Company** deploying the AI—which is why strict grounding + Human-in-the-Loop gates are mandatory on binding terms!', 'The customer', 'Internet provider', 'Open-source maintainers'], ans: 'A', exp: 'Organizations remain legally responsible for representations made by deployed automated agents.', hint: 'Deploying firm bears full liability.', lvl: 'Beginner' },
          { q: 'Why should an MBA Product Director usually **BUY** an off-the-shelf CRM/Coding Copilot rather than **BUILDING** a custom in-house model for generic summaries?', opts: ['Generic productivity is commodity infrastructure—buying saves months and capital to focus custom engineering strictly on differentiated proprietary moats!', 'Buying forces layoffs', 'In-house lacks React', 'Custom is illegal'], ans: 'A', exp: 'Reserve custom engineering budgets for core competitive differentiation.', hint: 'Buy commodity, build core moat.', lvl: 'Intermediate' },
          { q: 'In calculating true **AI Total Cost of Ownership (TCO)**, what major hidden costs often exceed raw LLM API token fees?', opts: ['Upstream document cleaning, evaluation QA engineers, security compliance, and **Employee Change Management / Training**!', 'Laptop keyboards', 'Logo design', 'Printer ink'], ans: 'A', exp: 'Token costs shrink rapidly while data hygiene and organizational adoption remain critical investments.', hint: 'Data prep, eval QA & change management.', lvl: 'Intermediate' },
          { q: 'How does **Human-in-the-Loop (HITL)** ("AI drafts, Human signs off") unlock massive ROI safely in Healthcare, Legal, and Credit Underwriting?', opts: ['Eliminates ~75% manual blank-page drafting time while preserving strict expert accountability and judgment on edge risks!', 'Replaces all experts Day 1', 'Doubles compliance fines', 'Slows work down'], ans: 'A', exp: 'Copilot augmentation outperforms risky full automation on high-consequence domains.', hint: '80% draft speed + 100% expert accountability.', lvl: 'Intermediate' },
          { q: 'What dangerous **"Automation Complacency"** failure happens months after rolling out a `93%`-accurate AI reviewer?', opts: ['Over-trusted tired staff blindly rubber-stamp `"Approve All"` without verifying edge inputs, letting rare severe `7%` hallucinations slip straight to clients!', 'Staff check twice as hard', 'Accuracy hits 100%', 'Servers freeze'], ans: 'A', exp: 'Design UIs showing explicit source citations, highlighted uncertainty, and randomized audit spot-checks.', hint: 'UI rubber-stamping hides 7% errors.', lvl: 'Advanced' },
          { q: 'When measuring whether an expensive Sales AI Copilot actually works after 3 months, why test against an **Unexposed Control Group** rather than asking reps `"Do you like it?"`?', opts: ['Compares true Quota Attainment / Deal Cycle Speed lift objectively against peers rather than subjective novelty survey hype!', 'Surveys cost too much', 'Sales teams hate speed', 'Controls skip CRM'], ans: 'A', exp: 'Randomized or matched rollout measurement isolates genuine business impact cleanly.', hint: 'Measure real business KPIs vs control.', lvl: 'Advanced' },
          { q: 'What strategic moat survives even as underlying frontier AI models become cheap and widely available to EVERY competitor?', opts: ['**Proprietary clean operational data, deep workflow integration, customer trust, distribution scale, and domain speed of execution!**', 'Prompt wording secrets alone', 'Slightly nicer CSS gradient', 'Longer chatbots'], ans: 'A', exp: 'Prompts copy easily; proprietary data flywheels, customer lock-in, and execution speed endure.', hint: 'Data, trust, distribution & workflow lock-in.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s2_corp_strategy',
        title: 'Corporate Strategy, Competitive Moats & Market Entry',
        category: 'Corporate Strategy',
        description: 'Assess Hamilton Helmer 7 Powers, Porter’s Five Forces, Build-Partner-Acquire & capital allocation decisions.',
        iconName: 'Compass',
        tools: ['7 Powers Moat Audit', 'Ansoff & Porter Matrices'],
        whereUsed: ['Corporate Strategy & M&A', 'Management Consulting', 'Founder Leadership'],
        englishChannel: 'Harvard Business Review / Stratechery Concepts',
        hindiChannel: 'Think School / Case Studies Hindi',
        searchTopic: 'Competitive Strategy Moats 7 Powers Porters Five Forces MBA Case',
        lessonIds: ['mba_s2_st1', 'mba_s2_st2', 'mba_s2_st3'],
        lessonTitles: [
          'Why Operational Efficiency Isn’t Strategy: Porter’s Tradeoffs & 7 Powers',
          'Network Effects, Switching Costs & Counter-Positioning Moats',
          'Market Entry, Build-Partner-Acquire & Stopping Diworsification'
        ],
        summaries: [
          'Competitors copy `"better software & faster shipping"`—true Strategy demands deliberate **Tradeoffs** choosing what NOT to do!',
          'Evaluate durable competitive moats objectively (`Network Effects`, `Switching Costs`, `Scale`, `Counter-Positioning`) rather than hand-waving `"good brand"`.',
          'Avoid **"Diworsification"**—only acquire or enter adjacent markets where shared distribution or capability truly creates >1+1=3 value!'
        ],
        concepts: [
          'Michael Porter’s key insight: **"Operational Effectiveness is NOT Strategy"**! Copying rivals’ AI tools helps temporarily until everyone copies them—lasting advantage requires choosing a distinct value configuration where rivals *hurt their own business* if they copy you (**Counter-Positioning**, like Vanguard’s low-fee index funds vs high-fee banks)!',
          'Always distinguish true **Two-Sided Network Effects** (Uber/LinkedIn get better for every buyer as sellers join) from fake **"Scale Economies"** (getting slightly cheaper server discounts)!',
          '70% of corporate M&A acquisitions destroy buyer shareholder value due to overpaying synergy fantasies and clashing post-merger cultures!'
        ],
        whyImportant: 'Develops sharp executive strategic judgment for consulting, VC, and general management tracks.',
        codeOrFormula: [
          '7 Powers Moats (Helmer): Scale Economies | Network Economies | Counter-Positioning | Switching Costs | Branding | Cornered Resource | Process Power',
          'True Strategy Test: "What valuable customer segment/feature are we DELIBERATELY refusing so our core stays unbeatable?"',
          'M&A Sanity: Buy Price <= Standalone Value + Conservative Verified Synergies - Integration Friction!'
        ],
        keyTerms: [
          ['Counter-Positioning', 'Adopting a superior business model that incumbents dare not copy because doing so cannibalizes their existing profit pool.'],
          ['Switching Costs', 'Financial, data-workflow, or retraining friction locking enterprise customers cleanly into existing platforms (`SAP`, `AWS`).'],
          ['Five Forces Analysis', 'Evaluating industry profitability structurally across Rivalry, Supplier/Buyer Power, Entrants, and Substitutes.'],
          ['Diworsification', 'Peter Lynch’s term for reckless acquisitions outside core competence that dilute capital and focus.']
        ],
        branches: [
          ['Porter Rigor', ['Tradeoffs What NOT Do', 'Ops Eff != Strategy', 'Five Forces Structure']],
          ['7 Moats', ['Network Effects', 'Switching Costs', 'Counter-Positioning']],
          ['Market Entry', ['Beachhead Wedge First', 'Build vs Partner vs Buy', 'Localize Economics']],
          ['M&A Discipline', ['Synergy Skepticism', 'Culture Fit Check', 'Avoid Diworsify']]
        ],
        realLife: [
          'Explaining how Zerodha counter-positioned legacy 0.5% commission brokers cleanly with flat ₹20 brokerage + low-burn tech!',
          'Why Southwest Airlines refused assigned seating, hot meals, and hub-and-spoke lounges to achieve unmatched 20-minute aircraft turnarounds.',
          'Rejecting an impulsive unprofitable `"Let’s launch food delivery inside our fintech app"` distraction via strict Beachhead Strategy.'
        ],
        mistakes: [
          'Writing `"First-Mover Advantage"` blindly as a moat (Google beat AltaVista, iPhone beat Nokia, UPI beat early wallets!).',
          'Trying to serve luxury enterprise AND ultra-cheap SMB identically from one bloated conflicted product.'
        ],
        practicalGoals: [
          'Audit a major Indian or global company across Helmer’s **7 Powers** verifying true moats vs weak advantages.',
          'Define a strict **Strategic Tradeoff ("What We Will NOT Serve")** for an industry disruptor case.',
          'Evaluate a Build-vs-Partner-vs-Acquire matrix for entering a fast-growing adjacent market.'
        ],
        expectedOutputs: [
          '7-Powers Competitive Moat Audit',
          'Strategic Tradeoff & Positioning Canvas',
          'Build-Partner-Acquire Decision Matrix'
        ],
        quizzes: [
          { q: 'Why did Michael Porter emphasize **"The essence of strategy is choosing what NOT to do"**?', opts: ['Attempting to match every competitor feature destroys distinctive focus and eliminates clear competitive positioning tradeoffs', 'Doing less saves HTML', 'Strategy bans growth', 'Customers hate choices'], ans: 'A', exp: 'Clear tradeoffs lock reinforcing activity systems that straddling competitors cannot imitate cleanly.', hint: 'Tradeoffs protect distinctive positioning.', lvl: 'Beginner' },
          { q: 'Why is simply `"First-Mover Advantage"` often a weak unreliable moat in tech & consumer startups?', opts: ['Fast second-movers (`Google`, `Meta`, `Zerodha`, `Zoom`) frequently learn from pioneers’ expensive mistakes and win on superior execution & distribution!', 'First movers always bankrupt', 'Patents last 1 month', 'Customers hate early apps'], ans: 'A', exp: 'Being first helps only if rapidly converted into Switching Costs, Network Effects, or Scale Economies.', hint: 'Fast followers learn & out-execute.', lvl: 'Beginner' },
          { q: 'Which moat explains why large incumbents hesitated to copy **Vanguard’s 0.05% Index Funds** or **Zerodha’s Zero-Brokerage Delivery**?', opts: ['**Counter-Positioning**—copying the disruptor would immediately wipe out incumbents’ massive existing legacy fee revenue!', 'Incumbents lacked computers', 'Government banned copying', 'Lower fees reduce clients'], ans: 'A', exp: 'Incumbent cannibalization paralysis protects counter-positioned disruptors for years.', hint: 'Incumbents cannot copy without cannibalizing self.', lvl: 'Beginner' },
          { q: 'According to **Porter’s Five Forces**, why do global Airlines historically earn thin returns compared to Enterprise ERP Software (`SAP`/`Salesforce`)?', opts: ['Airlines suffer brutal **commoditized rivalry, low switching costs, and high supplier power (`Boeing/Airbus + unions`)**, whereas ERP enjoys massive switching costs!', 'Airlines fly fewer people', 'Software pays zero salaries', 'Oil is infinite'], ans: 'A', exp: 'Industry structure governs average long-term profitability powerfully across competitors.', hint: 'Structural supplier power & zero switching friction.', lvl: 'Intermediate' },
          { q: 'What distinguishes genuine **Two-Sided Network Effects** from simple **Economies of Scale**?', opts: ['Under Network Effects, every extra participant directly increases the product’s **value to other users** (`UPI`, `LinkedIn`), whereas Scale merely lowers unit cost!', 'Scale raises prices', 'Both mean identical factories', 'Network requires 5G'], ans: 'A', exp: 'Value-side utility scaling differs fundamentally from supply-side unit cost reduction.', hint: 'User value increases vs unit cost falls.', lvl: 'Intermediate' },
          { q: 'What causes **`~70%`** of corporate M&A mergers/acquisitions to destroy shareholder value?', opts: ['Overpaying based on inflated fantasy **"Revenue Synergies"**, hidden debt/tech debt, and toxic post-merger culture integration failures!', 'Lawyers charge 50%', 'Stocks stop trading', 'Accounting forbids growth'], ans: 'A', exp: 'Disciplined acquirers underwrite strict conservative Cost Synergies and explicit Day-100 integration plans.', hint: 'Synergy over-optimism & integration failure.', lvl: 'Intermediate' },
          { q: 'Why do smart startups capture a tiny urgent **Beachhead Niche** first (Amazon Books, Facebook Harvard) before going broad?', opts: ['Concentrates scarce cash & product focus to achieve overwhelming dominance + word-of-mouth economics inside one tight segment before expanding adjacently!', 'Amazon lacked warehouse shelves', 'Broad markets ban startups', 'Saves tax'], ans: 'A', exp: 'Bowling-pin beachhead expansion builds momentum instead of spreading thin everywhere.', hint: 'Dominate tight beachhead wedge first.', lvl: 'Advanced' },
          { q: 'What strategic trap is **Peter Lynch’s "Diworsification"** warning management against?', opts: ['Expanding/acquiring into unrelated unfamiliar markets solely for "growth optics"—diluting capital returns and distracting leadership from the core engine!', 'Selling two products', 'Hiring diverse teams', 'Expanding globally safely'], ans: 'A', exp: 'Allocate surplus free cash strictly where capability fit and ROIC exceed cost of capital.', hint: 'Value-destroying unrelated expansion.', lvl: 'Advanced' },
          { q: 'When evaluating **Partner vs Acquire** to enter a hot new technology gap, when is a **Strategic Partnership / JV** strictly superior upfront?', opts: ['When market demand or tech standards remain highly uncertain—gaining optionality to test/learn WITHOUT risking massive irreversible acquisition capital!', 'Whenever company is rich', 'When banks demand M&A', 'Partnerships pay zero tax'], ans: 'A', exp: 'Partnerships buy real options cleanly under high uncertainty before committing full buyout equity.', hint: 'Buy cheap learning options under uncertainty.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s2_acct_controls',
        title: 'Managerial Accounting, Budgeting & Audit Controls',
        category: 'Accounting & Control',
        description: 'Run Variance Analysis (`Price vs Volume`), Zero-Based Budgeting, Working Capital Cycles & internal fraud controls.',
        iconName: 'FileSpreadsheet',
        tools: ['Variance Bridge Waterfall', 'Cash Conversion Cycle Sheet'],
        whereUsed: ['Corporate FP&A', 'Plant Controllers', 'General Management'],
        englishChannel: 'CFI Managerial Accounting / Edspira',
        hindiChannel: 'CA Parag Gupta / CA Rachana Ranade',
        searchTopic: 'Variance Analysis Zero Based Budgeting Cash Conversion Cycle MBA',
        lessonIds: ['mba_s2_ac1', 'mba_s2_ac2', 'mba_s2_ac3'],
        lessonTitles: [
          'Executive Variance Bridges: Separating Price, Volume, Mix & Cost Effects',
          'Cash Conversion Cycle (`DIO + DSO - DPO`) & Zero-Based vs Incremental Budgets',
          'Internal Governance Controls: Segregation of Duties & Revenue Recognition Integrity'
        ],
        summaries: [
          'Explain why Profit missed Budget cleanly using a **Waterfall Variance Bridge** (`Price -₹20L`, `Volume +₹12L`, `Input Cost -₹8L`)!',
          'Measure working-capital financing speed via **Cash Conversion Cycle** (Amazon operates *negative* CCC funded by suppliers!).',
          'Prevent internal embezzlement and fake "channel-stuffing" revenue traps through Segregation of Duties and accrual integrity.'
        ],
        concepts: [
          'Rolling forward `"Last Year Budget + 10%"` blindly rewards bloated dying departments! **Zero-Based Budgeting (ZBB)** makes discretionary overhead justify every rupee fresh against strategic priorities!',
          'Splitting `Actual - Budget` into **Volume Variance + Rate/Price Variance + Mix Variance** prevents blaming the Factory Plant Manager when Sales slashed selling prices or Commodity Copper surged globally!',
          'The golden internal control rule: the person **Approving Vendors** MUST NEVER be the same person **Reconciling Bank Payments** (**Segregation of Duties**)!',
        ],
        whyImportant: 'Equips future P&L owners to read financial bridges accurately and protect company cash cleanly.',
        codeOrFormula: [
          'Cash Conversion Cycle (CCC) = DIO (Inventory Days) + DSO (Receivable Days) - DPO (Payable Days)',
          'Profit Bridge Split:\nSales Volume Variance = (Actual_Qty - Budget_Qty) * Budget_Margin\nPrice/Rate Variance   = (Actual_Price - Budget_Price) * Actual_Qty',
          'Segregation of Duties (SoD): Authorize Transaction != Custody of Asset != Record/Reconcile Books!'
        ],
        keyTerms: [
          ['Cash Conversion Cycle (CCC)', 'Net days cash stays tied in operations from paying suppliers to collecting customer receipts (`Negative CCC` = cash machine!).'],
          ['Zero-Based Budgeting (ZBB)', 'Re-justifying discretionary operating spend from zero base annually rather than inflating last year’s spend blindly.'],
          ['Bridge Variance Decomposition', 'Isolating uncontrollable external commodity/FX shifts from internal operating efficiency variances.'],
          ['Segregation of Duties (SoD)', 'Splitting approval, payment custody, and ledger reconciliation across independent people to prevent internal fraud.']
        ],
        branches: [
          ['Variance Bridges', ['Volume vs Price Split', 'Mix Shift Effect', 'Fair Accountability']],
          ['Working Capital', ['DIO + DSO - DPO', 'Negative CCC Power', 'ZBB Overhead Trim']],
          ['Fraud Controls', ['Split Auth/Pay/Audit', '3-Way PO Matching', 'Spot Channel Stuffing']],
          ['Rev Rec Rules', ['Deliver Before Book', 'Watch Deferred Rev', 'Cut-Off Integrity']]
        ],
        realLife: [
          'Explaining on an MBR call that Plant efficiency actually BEAT budget while high raw-lithium spot rates drove the cost miss via a clean Variance Bridge.',
          'Unlocking ₹6 Cr operating cash cleanly without loans by tightening bloated `68-day DSO` invoice collections down to `38 days`!',
          'Exposing fake Dec-31 year-end "Channel Stuffing" where distributors got coerced into taking oversized stock with silent January return side-letters.'
        ],
        mistakes: [
          'Booking 3-year upfront annual enterprise SaaS cash straight into **Year-1 Revenue** instead of **Deferred Revenue liability** recognized monthly!',
          'Evaluating managers purely on controllable + uncontrollable blended costs without isolating Price vs Efficiency.'
        ],
        practicalGoals: [
          'Build an Excel Profit Variance Waterfall Bridge splitting Budget vs Actual across Price, Volume, and Cost.',
          'Compute `DIO`, `DSO`, `DPO`, and `CCC` for two competing retail giants (e.g., Traditional vs Amazon/DMart).',
          'Audit a procurement workflow flagging 3 Segregation-of-Duties & 3-Way Match internal control gaps.'
        ],
        expectedOutputs: [
          'Budget-to-Actual Waterfall Variance Bridge',
          'Cash Conversion Cycle Benchmark Sheet',
          'Procurement SoD & Rev-Rec Audit Memo'
        ],
        quizzes: [
          { q: 'How can a giant retailer like **Amazon or DMart** operate with a **Negative Cash Conversion Cycle (`CCC = -20 days`)**?', opts: ['Collects cash from shoppers immediately (`DSO ≈ 2 days`), turns inventory fast (`DIO ≈ 18 days`), and pays suppliers later (`DPO = 40 days`)—using supplier credit to finance growth!', 'Sells at a loss permanently', 'Pays taxes late', 'Holds zero inventory'], ans: 'A', exp: 'Negative CCC turns growth itself into a self-funding working capital engine.', hint: 'Collect cash 20 days BEFORE paying suppliers.', lvl: 'Beginner' },
          { q: 'Under accrual accounting (`Ind AS 115 / ASC 606`), when an enterprise SaaS startup collects `₹12 Lakhs` cash upfront on Jan 1 for a 12-month subscription, how much **Revenue** can it book in **January**?', opts: ['**`₹1 Lakh` Revenue** in January, recording the remaining `₹11 Lakhs` as **Deferred Revenue (Contract Liability)** earned over Feb–Dec!', 'All ₹12 Lakhs in January', 'Zero until December', '₹6 Lakhs'], ans: 'A', exp: 'Cash collection is not Revenue—revenue is recognized strictly as performance obligations deliver over time.', hint: 'Earn 1/12th monthly; hold rest as Deferred Rev.', lvl: 'Beginner' },
          { q: 'Why does **Zero-Based Budgeting (ZBB)** beat naive `"Last Year Spend + 8%"` incremental budgeting for overhead costs?', opts: ['Forces departments to justify ongoing value of every software tool, agency retainer, and travel line from scratch instead of perpetuating zombie budgets!', 'Sets salaries to zero', 'Skips finance approvals', 'Removes revenue forecasts'], ans: 'A', exp: 'ZBB strips legacy cost bloat cleanly while reallocating cash toward high-ROI priorities.', hint: 'Kill legacy zombie budget creep.', lvl: 'Beginner' },
          { q: 'Why separate **Sales Price Variance** from **Sales Volume Variance** when judging a Manufacturing Plant vs Sales VP?', opts: ['Pinpoints cleanly whether profit missed because factories wasted raw material/hours vs Sales giving heavy unapproved discounts!', 'Hides lost cash', 'Required by banks', 'Combines all errors'], ans: 'A', exp: 'Responsibility accounting ties feedback directly to managers controlling each specific lever.', hint: 'Fair responsibility attribution.', lvl: 'Intermediate' },
          { q: 'What classic corporate accounting manipulation is **"Channel Stuffing"** right before March 31 fiscal year-end?', opts: ['Pressuring distributors to accept huge excess shipments on March 30 (often with secret April return/rebate promises) solely to inflate Q4 revenue artificially!', 'Opening new retail stores', 'Running TV ads', 'Clearing slow inventory honestly'], ans: 'A', exp: 'Aggressive quarter-end stuffing collapses in Q1 returns and destroys distributor trust.', hint: 'Fake quarter-end shipments to inflate rev.', lvl: 'Intermediate' },
          { q: 'In corporate procurement **3-Way Matching**, what three independent documents MUST reconcile before releasing Accounts Payable wire payment?', opts: ['Approved **Purchase Order (`PO`)** + Warehouse **Goods Receipt Note (`GRN`)** + **Vendor Invoice**!', 'CEO Email + Logo + Check', 'Resume + Contract + Quote', 'Receipt + Tax + Calendar'], ans: 'A', exp: 'Three-way matching blocks paying phantom goods, duplicate invoices, and unapproved price hikes.', hint: 'Ordered (PO) = Received (GRN) = Billed (Invoice).', lvl: 'Intermediate' },
          { q: 'What critical **Segregation of Duties (SoD)** control prevents an employee from creating a fake vendor and wiring ₹40 Lakhs to their own account?', opts: ['Split **Vendor Master Creation/Approval**, **Goods Receipt**, and **Bank Payment Authorization** cleanly across different independent roles!', 'Use complex passwords only', 'Print checks on blue paper', 'Disable audit logs'], ans: 'A', exp: 'Independent checks ensure no single employee can initiate, approve, and conceal fraud alone.', hint: 'Separate creation, receipt & payment release.', lvl: 'Advanced' },
          { q: 'When a factory drops output cleanly by 30%, why can **Unit Cost per Widget** jump sharply unexpectedly (**Overhead Absorption Variance**)?', opts: ['Fixed factory rent/salaries/depreciation spread across fewer units—conversely, over-producing into dead warehouse inventory artificially makes P&L look richer temporarily!', 'Workers double wages', 'Raw steel triples', 'Tax rises'], ans: 'A', exp: 'Fixed overhead allocation creates perverse over-production incentives unless inventory metrics guard against it.', hint: 'Fixed overhead spread over volume.', lvl: 'Advanced' },
          { q: 'Why treat **Working Capital Improvement (`Cutting DSO 60 -> 40 days`)** as an immediate **Self-Funding Cash Release** rather than looking strictly at P&L Net Income?', opts: ['Collecting cash 20 days sooner unlocks permanent non-dilutive liquidity directly into the bank without borrowing expensive debt!', 'Raises P&L margin 20%', 'Deletes taxes', 'Shrinks revenue'], ans: 'A', exp: 'Accelerating collections and turning inventory unlocks trapped balance-sheet cash immediately.', hint: 'Balance-sheet cash release without debt.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s2_org_talent',
        title: 'Organizational Behavior, Talent & Incentive Design',
        category: 'Leadership & People',
        description: 'Design fair non-toxic KPIs/OKRs, run structured behavioral interviews, deliver radical candor feedback & manage change.',
        iconName: 'Users',
        tools: ['OKR Design Template', 'Structured Interview Scorecard'],
        whereUsed: ['General Management', 'People & HR Leadership', 'Startup Scaling'],
        englishChannel: 'Harvard Business Review / Radical Candor',
        hindiChannel: 'Ankur Warikoo / Think School',
        searchTopic: 'OKRs Performance Feedback Radical Candor Structured Hiring MBA',
        lessonIds: ['mba_s2_hr1', 'mba_s2_hr2', 'mba_s2_hr3'],
        lessonTitles: [
          'Incentives Shape Behavior: Designing OKRs Without Cobra-Effect Backfire',
          'Structured Hiring Scorecards vs Gut-Feel "Vibe" Biases',
          'Psychological Safety + High Standards ("Radical Candor") & Leading Change'
        ],
        summaries: [
          'Pair output metrics (`Revenue / Velocity`) cleanly with quality counter-metrics (`Retention / Bugs`) so incentives don’t breed toxic shortcuts!',
          'Eliminate halo/affinity hiring biases using pre-defined rubrics, identical core questions, and work-sample simulations.',
          'Hold teams to uncompromising high standards while caring deeply personally—clarity is kindness!'
        ],
        concepts: [
          'The **Cobra Effect**: British Delhi offered bounties per dead cobra—locals started breeding cobras for cash, then released them when bounties ended, multiplying cobras! Bad corporate bonus targets work identically (`Reward Lines of Code` -> bloated garbage code; `Reward Ticket Closures` -> rude quick hangs)!',
          'Unstructured `"Let’s chat over coffee and see if I like them"` interviews predict future job performance **barely better than a coin flip**—use **Structured Behavioral + Work Sample Rubrics** scored independently BEFORE group debriefs!',
          '**Psychological Safety** does NOT mean lowering standards ("no accountability hugs")—it means people feel safe flagging bad news/risks early BEFORE small problems turn into billion-dollar disasters!'
        ],
        whyImportant: 'Managers scale results exclusively through aligned, motivated, and high-trust teams.',
        codeOrFormula: [
          'OKR Structure:\nObjective (Inspiring Qualitative Goal) -> 3 Key Results (Measurable Outcome + Counter-Balance Quality Guard!)',
          'Radical Candor Quadrant:\nCare Personally + Challenge Directly = Radical Candor (vs Ruinous Empathy = Too Nice, Never Corrects!)',
          'Structured Hiring Guard: Rubric Criteria First -> Work Sample Task -> Independent Written Scores BEFORE Debrief!'
        ],
        keyTerms: [
          ['Cobra Effect (Perverse Incentive)', 'Reward metric motivating employees cleanly to game the number while harming real company health.'],
          ['OKRs vs Tasks', 'Outcome-focused Key Results (`Cut onboarding drop 40% -> 20%`) vs mere task checklists (`Ship 3 emails`).'],
          ['Radical Candor', 'Delivering clear, direct, kind performance feedback quickly rather than bottling silent frustration until firing.'],
          ['Structured Interview Debrief', 'Preventing loud senior HIPPOs from swaying group opinions by submitting independent written ratings first.']
        ],
        branches: [
          ['Smart OKRs', ['Outcomes Not Tasks', 'Counter-Metric Guard', 'Kill Cobra Bonuses']],
          ['Bias-Free Hiring', ['Defined Role Rubric', 'Work Sample Exercise', 'Score Before Debrief']],
          ['Candid Feedback', ['SBI: Sit-Behav-Impact', 'Praise Public / Crit Priv', 'Clarity Is Kindness']],
          ['Change Mgmt', ['Explain "Why" Visibly', 'Win Early Champions', 'Fix Real Friction']]
        ],
        realLife: [
          'Pairing Sales Quota (`₹`) with `6-Month Net Retention` clawback/bonus weight so reps stop dumping awful mis-sold customers onto Customer Success!',
          'Slashing 6-month bad-hire missteps dramatically after switching unstructured "coffee vibes" to standardized case + work-sample scorecards.',
          'Giving a rising analyst immediate kind specific **SBI Feedback** after a chaotic client call rather than vague annual surprises.'
        ],
        mistakes: [
          'Waiting until the once-a-year December appraisal to blindside a teammate with feedback from February (**Ruinous Empathy / Surprise Review**).',
          'Making OKR Key Results mere activity tasks (`"Publish 10 blog posts"`) with zero business outcome (`"Drive 2,000 qualified signups"`).'
        ],
        practicalGoals: [
          'Rewrite 3 activity-checklist OKRs into crisp Outcome Key Results paired with Quality Counter-Metrics.',
          'Design a 4-competency Structured Hiring Scorecard + realistic 30-min work-sample prompt.',
          'Convert 2 vague personality criticisms into clean **SBI (Situation-Behavior-Impact)** feedback scripts.'
        ],
        expectedOutputs: [
          'Balanced Outcome + Counter-Metric OKRs',
          'Structured Role Interview Scorecard',
          'Kind & Direct SBI Feedback Scripts'
        ],
        quizzes: [
          { q: 'What classic mistake turns an OKR Key Result from a strong business outcome into a weak checkbox (`Output != Outcome`)?', opts: ['Writing `"Launch 5 webinars and send 1,000 emails"` instead of `"Generate 120 qualified demo bookings at <₹1,500 CAC"`!', 'Using measurable percentages', 'Adding a quality guardrail', 'Reviewing quarterly'], ans: 'A', exp: 'Key Results measure real customer/business behavior change—not busywork activity.', hint: 'Measure business impact, not busywork.', lvl: 'Beginner' },
          { q: 'How does **The Cobra Effect** manifest in a corporate sales bonus paying solely on `"Gross New Logos Signed Day 1"` with ZERO retention check?', opts: ['Reps aggressively over-promise impossible features to terrible-fit customers who churn angrily in Month 2 (**Destroying LTV**)!', 'Reps double support quality', 'Churn drops to 0%', 'Engineers code faster'], ans: 'A', exp: 'Always pair volume incentives with quality/retention counter-metrics.', hint: 'Unbalanced targets reward destructive shortcuts.', lvl: 'Beginner' },
          { q: 'Why require every interviewer to submit **Written Scores Independently BEFORE** joining the hiring debrief room?', opts: ['Prevents **"Groupthink / HIPPO Bias"** where junior panelists silently copy the loudest senior VP’s opinion!', 'Saves paper', 'Skips resumes', 'Faster coffee breaks'], ans: 'A', exp: 'Independent pre-meeting scorecards preserve diverse objective signal.', hint: 'Stop senior voice anchoring debriefs.', lvl: 'Beginner' },
          { q: 'In Kim Scott’s **Radical Candor**, what mistake does **"Ruinous Empathy"** describe?', opts: ['Holding back honest difficult feedback out of misplaced politeness—leaving a teammate failing silently until sudden termination!', 'Screaming aggressively', 'Ignoring team wins', 'Giving clear praise'], ans: 'A', exp: 'Withholding specific developmental feedback hurts both the individual and the team.', hint: 'Nice silence that blocks growth.', lvl: 'Intermediate' },
          { q: 'Which structured assessment predicts actual day-to-day job performance FAR stronger than trick brainteasers (`"How many ping pong balls fit in a 747?"`)?', opts: ['Standardized **Work-Sample Exercises** + behavioral past-action questions scored against an explicit rubric!', 'Astrology checks', 'Brainteaser riddles', 'Handshake strength'], ans: 'A', exp: 'Google and decades of I/O psychology proved brainteasers add zero predictive validity compared to structured work samples.', hint: 'Real job samples beat riddles.', lvl: 'Intermediate' },
          { q: 'How does **SBI (Situation -> Behavior -> Impact)** keep tough performance feedback fair and defensive-free?', opts: ['Grounds feedback strictly in observable factual events and clear business impact instead of attacking vague personality traits!', 'Uses generic adjectives like `"Lazy"`', 'Emails whole company publicly', 'Delays 6 months'], ans: 'A', exp: 'Fact-based observable behavior is actionable and easy to receive constructively.', hint: 'Observable facts & impact, never personality labels.', lvl: 'Intermediate' },
          { q: 'Why does high **Psychological Safety** coexist strictly with **High Performance Standards** inside elite teams (e.g., Google Project Aristotle)?', opts: ['Teams feel safe admitting early mistakes/dissenting risks immediately WITHOUT hiding bad news, allowing fast ruthless problem-solving!', 'Zero deadlines exist', 'Nobody gets reviewed', 'Mistakes earn bonuses'], ans: 'A', exp: 'Safety enables candor, fast error detection, and learning—not low standards.', hint: 'Speak risks early + hold high bar.', lvl: 'Advanced' },
          { q: 'Why do **60–70% of Corporate Change Initiatives** stall despite smart slide decks from leadership?', opts: ['Leaders overlook local operational friction, mismatched middle-manager incentives, and two-way listening ("Change WITH people, not TO people")!', 'Employees dislike money', 'Emails get lost', 'Slides lack fonts'], ans: 'A', exp: 'Align middle-management incentives, address friction pilots, and communicate candidly.', hint: 'Align incentives & fix workflow friction.', lvl: 'Advanced' },
          { q: 'When scaling a team from 10 to 80 employees, why move away from `"Hire People Exactly Like Me"` ("Culture Fit") toward **"Culture Add"**?', opts: ['Cloned thinking creates fatal strategic blind spots—diverse complementary strengths within shared core values sharpen decisions!', 'Saves salary', 'Skips onboarding', 'Avoids structure'], ans: 'A', exp: 'Evaluate shared ethical values cleanly while welcoming complementary cognitive styles.', hint: 'Shared values + diverse cognitive strengths.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'mba_s2_negotiation_b2b',
        title: 'B2B Negotiation, Deal Structuring & Stakeholder Influence',
        category: 'Deals & Influence',
        description: 'Master BATNA, ZOPA, value-expanding multi-issue trades & executive stakeholder alignment without burning relationships.',
        iconName: 'Handshake',
        tools: ['BATNA / ZOPA Prep Sheet', 'Multi-Issue Deal Matrix'],
        whereUsed: ['Enterprise Sales & BD', 'Procurement & Vendor Contracts', 'Consulting & PE Deals'],
        englishChannel: 'Harvard Program on Negotiation / Chris Voss Insights',
        hindiChannel: 'Think School / Raj Shamani Clips',
        searchTopic: 'BATNA ZOPA Integrative Business Negotiation Multi Issue Deal MBA',
        lessonIds: ['mba_s2_ng1', 'mba_s2_ng2', 'mba_s2_ng3'],
        lessonTitles: [
          'BATNA & ZOPA Preparation: Never Negotiate Blindly Without Your Walk-Away Plan',
          'Expanding the Pie: Multi-Issue Tradeoffs (`Price vs Payment Terms vs Term Length`)',
          'Uncovering Hidden Interests Behind Stated Positions & Managing Deadlocks'
        ],
        summaries: [
          'Strengthen your **BATNA (Best Alternative to Negotiated Agreement)** BEFORE sitting down—true leverage comes from viable walk-away options!',
          'Stop fighting zero-sum solely over Price—trade across asymmetrically valued issues (`Net-15 Cash vs Volume Guarantee vs Multi-Year Lock`)!',
          'Ask calm open `"What / How"` calibrated questions uncovering underlying anxieties instead of countering rigidly with angry ultimatums.'
        ],
        concepts: [
          'Inexperienced managers treat B2B vendor/client deals as a 1-dimensional tug-of-war on **Unit Price**—smart MBA dealmakers add **6–8 asymmetric variables** (`Upfront Payment Discount`, `Exclusivity`, `Minimum Volume`, `SLAs`, `Co-Marketing`) creating win-win **Integrative Value**!',
          'Your true power in ANY negotiation equals how attractive your **BATNA** is! Building 2–3 strong competing backup vendor bids or client pipelines BEFORE negotiating multiplies confidence automatically!',
          'Never make silent un-reciprocated concessions (`Drop price 15% immediately for zero return!`)—ALWAYS trade conditionally: **`"If you commit to 24-month annual pre-pay, we can unlock 12% preferred tier pricing."`**'
        ],
        whyImportant: 'Directly boosts gross margins, contract velocity, and executive coalition building.',
        codeOrFormula: [
          'ZOPA Check: Only exists cleanly when Buyer Max Willingness-to-Pay >= Seller Minimum Reservation Price!',
          'Conditional Trade Rule: NEVER give a bare concession free -> ALWAYS tie `"IF [you give X I value cheaply], THEN [I give Y you value deeply]"`!',
          'Deal Prep Checklist: My BATNA | Their Estimated BATNA | Reservation Walk-Away | 5 Tradeable Non-Price Issues!'
        ],
        keyTerms: [
          ['BATNA', 'Best Alternative to a Negotiated Agreement—your real walk-away fallback determining true bargaining leverage.'],
          ['ZOPA (Zone of Possible Agreement)', 'Overlap range between Seller’s walk-away floor and Buyer’s walk-away ceiling where mutual deal creates surplus.'],
          ['Integrative Value Creation', 'Discovering asymmetric non-price variables valued differently by each side to expand total deal value before dividing it.'],
          ['Conditional Concession', 'Offering flexibility on one issue strictly paired with receiving valued commitment on another (`If X -> Then Y`).']
        ],
        branches: [
          ['Prep Leverage', ['Build Strong BATNA', 'Know Walk-Away Floor', 'Map Their Constraints']],
          ['Expand Pie', ['Multi-Issue Trades', 'Payment Terms/Volume', 'Contingent Earn-Outs']],
          ['Tactics', ['Conditional "If/Then"', 'Label & Listen Deep', 'Avoid Ultimatum Ego']],
          ['After Sign', ['Aligned Implementation', 'Joint Success KPIs', 'Long-Term Trust']]
        ],
        realLife: [
          'Closing a major SaaS annual deal at full list price simply by offering 60-day onboarding support + quarterly opt-out safety instead of slashing license price 25%!',
          'Cutting raw supplier procurement costs 9% without squeezing vendor margin simply by shifting Net-90 invoice pain to Net-15 fast automated cash.',
          'Resolving an engineering-vs-sales launch conflict cleanly by unpacking Sales’ underlying quarterly commit fear vs Engineering’s outage fear.'
        ],
        mistakes: [
          'Caving with unilateral price discounts on the first email without asking for Volume, Term, or Prepay in exchange!',
          'Negotiating aggressively to `"crush the supplier"` leaving them secretly cutting quality corners post-signing.'
        ],
        practicalGoals: [
          'Complete a 1-Page BATNA, Reservation Point & ZOPA Pre-Negotiation Brief for a vendor/enterprise SaaS deal.',
          'Construct a 5-Issue Asymmetric Trade Matrix identifying `"Low Cost to Give / High Value to Receive"` levers.',
          'Rewrite 3 rigid zero-sum demands into calm Conditional Trade & Diagnostic Question scripts.'
        ],
        expectedOutputs: [
          'BATNA & ZOPA Deal Prep Sheet',
          '5-Issue Integrative Trade Matrix',
          'Conditional Negotiation Scripts'
        ],
        quizzes: [
          { q: 'What gives a manager the strongest quiet bargaining leverage BEFORE walking into any high-stakes contract negotiation?', opts: ['A strong, well-developed **BATNA (Best Alternative)**—knowing clearly you have attractive competing options if terms turn bad!', 'Talking louder first', 'Zero sleep', 'Memorizing jokes'], ans: 'A', exp: 'Viable walk-away alternatives prevent panicked desperate concessions.', hint: 'Viable walk-away alternative power.', lvl: 'Beginner' },
          { q: 'Why NEVER negotiate strictly on **Price alone** when structuring B2B supplier or enterprise customer contracts?', opts: ['Single-issue haggling turns hostile zero-sum, whereas trading **Payment Terms, Contract Length, Volume, SLAs, and Scope** creates win-win value!', 'Contracts forbid prices', 'Lawyers hate single pages', 'Taxes double'], ans: 'A', exp: 'Multi-issue integrative deals unlock mutually beneficial gains across different cost/cash priorities.', hint: 'Expand the pie via asymmetric multi-issues.', lvl: 'Beginner' },
          { q: 'What is the golden rule whenever a client asks `"Can you knock 15% off your fee?"`?', opts: ['Make strictly a **Conditional Trade** (`"If you move to annual upfront billing or 24-month commitment, we can offer X..."`)—NEVER drop price for free!', 'Say `"Yes, 20% off!"` immediately', 'Hang up angrily', 'Ignore the question'], ans: 'A', exp: 'Unilateral free concessions invite endless follow-up price chipping ("salami tactics").', hint: 'Every give requires a balanced get.', lvl: 'Beginner' },
          { q: 'When Seller’s strict walk-away floor is `₹50 Lakhs` and Buyer’s absolute max ceiling is `₹44 Lakhs`, what exists in this deal?', opts: ['**Negative ZOPA** (Zero Zone of Possible Agreement on pure price)—either reframe scope/value or walk away gracefully to your BATNA!', 'Guaranteed ₹47L deal', 'Need faster emails', 'Double discounts'], ans: 'A', exp: 'Knowing when NO price overlap exists saves months of wasted deal chasing.', hint: 'Floor exceeds buyer ceiling -> no overlap.', lvl: 'Intermediate' },
          { q: 'How can **Contingent Contracts / Earn-Outs** cleanly bridge two sides holding opposite predictions (`"Our software will lift your sales 25%!"` vs `"I doubt it"`)?', opts: ['Tie bonus fee/valuation payout objectively to actual measured post-launch results rather than arguing endlessly upfront!', 'Cancel the meeting', 'Split difference 50% blindly', 'Hide metrics'], ans: 'A', exp: 'Contingent milestones turn stubborn disagreement into aligned performance skin-in-the-game.', hint: 'Pay upon verified real-world results.', lvl: 'Intermediate' },
          { q: 'Why focus on the counterparty’s underlying **Interests** (`"Why do they insist on March 1 delivery?"`) instead of arguing blindly over rigid **Positions** (`"March 1 vs April 15"`)?', opts: ['Discovering they only need a partial demo module for a March 5 board review lets you ship Phase 1 early & full build April cleanly!', 'Positions change faster', 'Interests skip contracts', 'Emails get shorter'], ans: 'A', exp: 'Separating people/positions from root interests unlocks creative win-win solutions.', hint: 'Uncover hidden root need behind demand.', lvl: 'Intermediate' },
          { q: 'Why avoid `"Splitting the Difference"` blindly (`₹100 vs ₹60 -> settle ₹80`) early in complex deals?', opts: ['Rewards extreme fake anchoring without exploring creative multi-issue value trades first!', 'Math fails division', 'Buyers lose always', 'Takes 2 days'], ans: 'A', exp: 'Arbitrary splits ignore asymmetric value trades and encourage exaggerated opening anchors.', hint: 'Avoid rewarding extreme fake anchors.', lvl: 'Advanced' },
          { q: 'Why can crushing an essential long-term vendor down below break-even survival margin backfire badly 6 months later?', opts: ['Squeezed suppliers quietly cut material quality, deprioritize your urgent rush orders, or go bankrupt mid-peak season (**Winner’s Curse / Ops Fragility**)!', 'Suppliers lower prices further', 'Shipping speeds up', 'Audits stop'], ans: 'A', exp: 'Healthy sustainable partner economics protect long-term supply reliability and quality.', hint: 'Squeezed partners cut corners or collapse.', lvl: 'Advanced' },
          { q: 'During internal cross-functional conflict (`Sales wants custom rush feature vs Engineering warns tech debt`), how can an MBA PM negotiate alignment?', opts: ['Map both sides to shared **Customer & P&L ROI**, quantify engineering delay cost cleanly, and propose scoped Pilot + Debt Paydown window!', 'Escalate to CEO immediately every time', 'Pick randomly', 'Mute Slack'], ans: 'A', exp: 'Translating competing functional priorities onto transparent shared company metrics builds durable trust.', hint: 'Align conflicting teams via shared P&L metrics.', lvl: 'Advanced' }
        ]
      })
    ]
  }
];
