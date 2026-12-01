import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BBA_SEMESTERS_4_TO_6: DegreeSemesterEntry[] = [
  {
    semesterNumber: 4,
    semesterLabel: 'Semester 4',
    subtitle: 'Applied Business AI, Tableau BI, Financial Analysis, CRM, Budgeting & Python Pandas',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y2_ai_bus',
        title: 'AI for Business & Machine Learning Basics',
        category: 'AI Literacy',
        description: 'Restored Year 2 course expanded: regression forecasting, customer churn prediction, segmentation & ROI of business AI.',
        iconName: 'Cpu',
        tools: ['Excel Regression / Orange Data Mining / Python Colab'],
        whereUsed: ['Demand Forecasting', 'Customer Retention', 'Dynamic Pricing', 'Risk Scoring'],
        englishChannel: 'Krish Naik / StatQuest',
        hindiChannel: 'Codebasics / Krish Naik Hindi',
        searchTopic: 'Machine Learning for Business Students Regression Churn Segmentation',
        lessonIds: ['deg_bbacom_y2_aibus1', 'deg_bbacom_y2_aibus2', 'deg_bbacom_y2_aibus3'],
        lessonTitles: [
          'Predictive Analytics: Linear Regression & Sales Forecasting',
          'Classification Use Cases: Churn Prediction & Credit Risk Scoring',
          'Clustering Customer Segments & Evaluating Business AI ROI'
        ],
        summaries: [
          'Understand supervised vs unsupervised ML and forecast store sales from ad spend & seasonality via regression.',
          'Evaluate churn/fraud classification models using Precision, Recall, and Confusion Matrices—not accuracy alone.',
          'Group shoppers with K-Means RFM segments and measure realistic business ROI of AI pilots.'
        ],
        concepts: [
          'Supervised learning predicts known targets (Sales ₹ with Regression; Will-Churn Yes/No with Classification), while Unsupervised clustering discovers natural shopper groups.',
          'Accuracy misleads on imbalanced business data: if only 2% of transactions are fraud, predicting "Not Fraud" blindly gets 98% accuracy while missing 100% of fraud!',
          'Business AI succeeds only when model predictions tie cleanly to an action—like triggering retention coupons for top-20% churn-risk subscribers.'
        ],
        whyImportant: 'BBA managers commission, evaluate, and govern AI projects—understanding business metrics vs model traps prevents costly failed pilots.',
        codeOrFormula: [
          'Linear Regression Forecast:\nPredicted_Sales = Intercept + (Slope_AdSpend * Ad_Budget) + (Slope_Discount * Promo)',
          'Precision = True_Positives / (True_Positives + False_Positives)\nRecall = True_Positives / (True_Positives + False_Negatives)',
          'AI Pilot ROI % = (Incremental_Profit_From_AI - Total_AI_Cost) / Total_AI_Cost * 100'
        ],
        keyTerms: [
          ['Supervised vs Unsupervised', 'Labeled historical targets (forecasting/churn) vs unlabeled grouping (customer clusters).'],
          ['Precision vs Recall', 'Precision = quality of positive alerts; Recall = share of actual churn/fraud cases caught.'],
          ['Overfitting', 'Model memorizes noise in training history and fails on next month’s unseen customers.'],
          ['Data Leakage', 'Accidentally feeding post-outcome clues (like cancellation date) into training features.']
        ],
        branches: [
          ['ML Foundations', ['Regression vs Classification', 'Train / Test Split', 'Avoiding Overfitting']],
          ['Business Models', ['Demand Forecasting', 'Customer Churn', 'Credit Scoring']],
          ['Evaluation Metrics', ['RMSE & R-Squared', 'Confusion Matrix', 'Precision vs Recall']],
          ['AI Governance', ['Bias & Fairness Audits', 'Pilot ROI Math', 'Human Escalation']]
        ],
        realLife: [
          'Forecasting Diwali quarter inventory demand using historical store sales, discount %, and footfall.',
          'Prioritizing Recall on banking fraud alerts so high-value fraudulent transfers aren’t missed.',
          'Segmenting 5,000 telecom customers into "High-Value Loyal", "At-Risk", and "Discount Hunters".'
        ],
        mistakes: [
          'Evaluating a 1% fraud-detection model purely on overall Accuracy.',
          'Deploying an AI pricing model without holding out unseen test-month validation data.'
        ],
        practicalGoals: [
          'Run a simple Excel/Sheets TREND or LINEST forecast predicting revenue from monthly ad spend.',
          'Compute Accuracy, Precision, and Recall from a 100-customer Churn Confusion Matrix.',
          'Draft a 1-page AI Business Case estimating cost vs annual savings for a retail support chatbot.'
        ],
        expectedOutputs: [
          'Linear trend equation + next-quarter forecasted revenue table.',
          'Evaluated Confusion Matrix explaining why Recall matters for churn saves.',
          'One-page AI ROI feasibility brief with payback period.'
        ],
        quizzes: [
          {
            q: 'Which ML task predicts a continuous number like next month’s store revenue in rupees?',
            opts: ['Clustering', 'Regression', 'Classification', 'Association'],
            ans: 'B',
            exp: 'Regression models predict continuous numeric outputs.',
            hint: 'Continuous numeric output.'
          },
          {
            q: 'Only 2% of customers default on loans. Why is 98% accuracy a terrible evaluation metric?',
            opts: ['Python forbids percentages', 'A useless model predicting "Zero Defaults" gets 98% accuracy while catching zero defaulters', 'Accuracy ignores dates', 'Defaults are categorical'],
            ans: 'B',
            exp: 'Imbalanced datasets require Precision, Recall, and F1-Score to verify minority-class detection.',
            hint: 'Class imbalance trap.'
          },
          {
            q: 'Grouping customers without pre-assigned labels based on purchase habits is called:',
            opts: ['Unsupervised Clustering', 'Linear Regression', 'Binary Classification', 'Data Validation'],
            ans: 'A',
            exp: 'Clustering discovers natural segments without labeled target answers.',
            hint: 'No pre-existing labels.'
          },
          {
            q: 'What is "Overfitting" in business forecasting?',
            opts: ['Too few columns', 'Model memorizes past quirks/noise so accurately that future predictions fail', 'Clean train/test split', 'High customer retention'],
            ans: 'B',
            exp: 'Overfit models look great on past training data but generalize poorly to new months.',
            hint: 'Memorizing noise instead of signal.'
          },
          {
            q: 'In churn retention campaigns, high Recall means:',
            opts: ['Every email has zero typos', 'The model successfully flags most customers who are genuinely about to leave', 'No customers ever get discounts', 'Server costs drop'],
            ans: 'B',
            exp: 'Recall = True Positives / All Actual Churners.',
            hint: 'Capturing real positive cases.'
          },
          {
            q: 'Why split historical data into Training and Test sets BEFORE building a model?',
            opts: ['Double storage use', 'Measure realistic accuracy on unseen future-like records', 'Hide missing values', 'Avoid writing formulas'],
            ans: 'B',
            exp: 'Testing on held-out records simulates real-world deployment performance.',
            hint: 'Test on unseen data.'
          },
          {
            q: 'What is "Data Leakage"?',
            opts: ['Broken USB cable', 'Training features accidentally include future clues unavailable at prediction time', 'High R-squared', 'Removing outliers'],
            ans: 'B',
            exp: 'Using "Account_Closed_Reason" to predict future churn gives fake 99% test scores that fail live.',
            hint: 'Future info leaking into training.'
          },
          {
            q: 'Which algorithm finds distinct buyer personas like "Weekend Bargain Hunters"?',
            opts: ['K-Means Clustering', 'VLOOKUP', 'T-Test', 'DCF Valuation'],
            ans: 'A',
            exp: 'K-Means clusters customers by similarity across behavioral metrics.',
            hint: 'Popular clustering algorithm.'
          },
          {
            q: 'When should a business deploy a simple Excel rule instead of complex Machine Learning?',
            opts: ['Never', 'When clean deterministic rules already solve the issue cheaper, faster, and transparently', 'Only when data exceeds 10M rows', 'When formulas don’t exist'],
            ans: 'B',
            exp: 'Good managers pick the simplest tool delivering reliable business ROI.',
            hint: 'Simplicity and ROI first.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y3_tableau',
        title: 'Tableau',
        category: 'Business Intelligence',
        description: 'Restored Year 3 course placed cleanly in Semester 4: Marks cards, Calculated Fields, Maps & Interactive Tableau Stories.',
        iconName: 'BarChart3',
        tools: ['Tableau Public (Free)'],
        whereUsed: ['Marketing Agencies', 'Consulting Analytics', 'Executive BI'],
        englishChannel: 'Luke Barousse / Tableau Tim',
        hindiChannel: 'Codebasics / WsCube Tech',
        searchTopic: 'Tableau Public Full Tutorial Calculated Fields Dashboards',
        lessonIds: ['deg_bbacom_y3_tab1', 'deg_bbacom_y3_tab2', 'deg_bbacom_y3_tab3'],
        lessonTitles: [
          'Dimensions vs Measures, Marks Card & Visual Shelves',
          'Calculated Fields, Dual-Axis Charts & Geographic Maps',
          'Dashboard Actions, Filters & Executive Tableau Stories'
        ],
        summaries: [
          'Connect CSVs in Tableau Public, separate blue Dimensions from green Measures, and build clean multi-dimension views.',
          'Write IF/Profit Ratio Calculated Fields, combine Bar+Line Dual-Axis visuals, and plot state-wise sales maps.',
          'Wire clickable Dashboard Filter Actions and sequence insights into a guided Tableau Story.'
        ],
        concepts: [
          'Tableau distinguishes discrete Blue pills (Categories/Headers) from continuous Green pills (Aggregated Axis Metrics).',
          'Calculated Fields let you compute dynamic KPIs like Profit Ratio = SUM([Profit]) / SUM([Sales]) cleanly across any zoom level.',
          'Dashboard Actions turn static charts into interactive analytical tools where clicking "West Region" filters every chart on the canvas.'
        ],
        whyImportant: 'Knowing both Power BI and Tableau makes BBA analysts adaptable across consulting, product, and multinational BI stacks.',
        codeOrFormula: [
          'Profit Ratio:\nSUM([Profit]) / SUM([Sales])',
          'Order Tier Calculation:\nIF [Sales] >= 10000 THEN "Enterprise" ELSE "Standard" END',
          'Percent of Total Table Calc:\nSUM([Sales]) / TOTAL(SUM([Sales]))'
        ],
        keyTerms: [
          ['Dimensions (Blue) vs Measures (Green)', 'Categorical grouping fields vs aggregatable quantitative numbers.'],
          ['Marks Card', 'Controls Color, Size, Text Labels, Detail, and Tooltips on any Tableau visual.'],
          ['Calculated Field', 'Custom formula adding derived KPIs or segment tiers dynamically.'],
          ['Dashboard Action', 'Click/hover interactivity linking multiple worksheets into one exploratory app.']
        ],
        branches: [
          ['Tableau Canvas', ['Blue vs Green Pills', 'Rows & Columns Shelves', 'Marks Card Encoding']],
          ['Calculations', ['Aggregate Ratios', 'IF / CASE Tiers', 'Quick Table Calcs']],
          ['Rich Visuals', ['Geo Choropleth Maps', 'Dual-Axis Combo', 'Scatter Plots']],
          ['Interactive Stories', ['Filter Actions', 'Parameter Controls', 'Story Points']]
        ],
        realLife: [
          'Mapping state-level store profitability across India to spot low-margin shipping zones.',
          'Building a Dual-Axis chart plotting Monthly Revenue bars overlaid with Profit Margin % line.',
          'Publishing a public Tableau portfolio link directly onto a BBA internship resume.'
        ],
        mistakes: [
          'Using row-level [Profit]/[Sales] instead of SUM([Profit])/SUM([Sales]), skewing category averages.',
          'Cramming 8 dense worksheets onto one small Tableau dashboard without whitespace.'
        ],
        practicalGoals: [
          'Build 3 core worksheets in Tableau Public (Category Bar, Monthly Trend Line, India State Map).',
          'Create 2 Calculated Fields (Profit Margin % and High/Low Margin Flag) and color-encode bars.',
          'Assemble an interactive 1-screen Dashboard with "Use as Filter" cross-filtering enabled.'
        ],
        expectedOutputs: [
          '3 clean Tableau worksheets using proper Blue/Green shelves.',
          'Correct aggregated Profit Margin % verified against raw totals.',
          'Shareable interactive Tableau Dashboard responding to region clicks.'
        ],
        quizzes: [
          {
            q: 'In Tableau, what do Blue pills (Dimensions) typically create on a view?',
            opts: ['Continuous quantitative axes', 'Discrete headers/labels used to slice data', 'SQL joins only', 'Hidden calculations'],
            ans: 'B',
            exp: 'Blue pills represent discrete categories creating distinct headers or panes.',
            hint: 'Blue = discrete categories.'
          },
          {
            q: 'Why must Profit Ratio be written as SUM([Profit]) / SUM([Sales]) instead of [Profit] / [Sales]?',
            opts: ['Syntactically required', 'Aggregating before dividing avoids summing individual transaction ratios incorrectly', 'Green pills forbid division', 'Tableau ignores decimals'],
            ans: 'B',
            exp: 'Row-level division sums up percentages across orders instead of dividing total profit by total sales.',
            hint: 'Ratio of sums vs sum of ratios.'
          },
          {
            q: 'Which Tableau panel controls Color, Size, Label, and Tooltip details?',
            opts: ['Data Interpreter', 'Marks Card', 'Status Bar', 'Caption Box'],
            ans: 'B',
            exp: 'The Marks Card encodes visual properties like Color, Size, Text, and Tooltip.',
            hint: 'Located beside Rows/Columns.'
          },
          {
            q: 'What does a Dual-Axis chart allow in Tableau?',
            opts: ['2 dashboards open at once', 'Overlaying two measures (e.g., Sales Bars + Margin % Line) on a shared X-axis', 'Connecting 2 databases', 'Exporting PDF'],
            ans: 'B',
            exp: 'Dual-Axis lets two metrics share one timeline/category axis with independent or synchronized Y-axes.',
            hint: 'Two Y-axes on one chart.'
          },
          {
            q: 'Which feature lets clicking a state on a Map filter all other charts on a Tableau dashboard?',
            opts: ['Data Extract', 'Use as Filter / Dashboard Filter Action', 'Show Me Menu', 'Trend Line'],
            ans: 'B',
            exp: 'Enabling "Use as Filter" wires interactive cross-filtering across worksheets.',
            hint: 'Dashboard interactivity.'
          },
          {
            q: 'What is Tableau Story used for?',
            opts: ['Writing fiction', 'Sequencing interactive sheets step-by-step like an executive narrative deck', 'Compressing CSVs', 'Formatting fonts'],
            ans: 'B',
            exp: 'Stories walk leadership through sequential findings across annotated tabs.',
            hint: 'Guided narrative sequence.'
          },
          {
            q: 'When dragging a Geographic State field onto Detail, what visual can Tableau generate automatically?',
            opts: ['Gantt chart', 'Filled Choropleth or Symbol Map using built-in latitude/longitude', 'Box plot', 'Histogram'],
            ans: 'B',
            exp: 'Tableau automatically geocodes recognized countries, states, and cities.',
            hint: 'Geographic visualization.'
          },
          {
            q: 'What is a Tableau Parameter?',
            opts: ['Database password', 'Dynamic user-controlled input (like Target Margin % slider) referenced inside calculations', 'Fixed column header', 'Error code'],
            ans: 'B',
            exp: 'Parameters allow dashboard viewers to test dynamic thresholds interactively.',
            hint: 'Dynamic user variable.'
          },
          {
            q: 'Why publish polished practice dashboards on Tableau Public?',
            opts: ['Earns ad revenue', 'Creates a live verifiable portfolio URL recruiters can click on your resume', 'Compresses Excel', 'Replaces GitHub code'],
            ans: 'B',
            exp: 'Recruiters love clicking live Tableau Public portfolio links during BBA interviews.',
            hint: 'Visual portfolio proof.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s4_fin_analysis',
        title: 'Financial Statement & Credit Analysis',
        category: 'Finance & Accounting',
        description: 'Analyze Balance Sheets, Cash Flow Statements (Operating/Investing/Financing), Common-Size statements & credit risk.',
        iconName: 'TrendingUp',
        tools: ['Excel', 'Annual Report PDFs'],
        whereUsed: ['Corporate Banking', 'Credit Rating', 'Equity Research', 'Corporate Treasury'],
        englishChannel: 'Corporate Finance Institute / Aswath Damodaran',
        hindiChannel: 'CA Rachana Ranade / Accounting Masterclass',
        searchTopic: 'Cash Flow Statement Common Size Analysis Credit Risk Finance',
        lessonIds: ['bba_s4_fa1', 'bba_s4_fa2', 'bba_s4_fa3'],
        lessonTitles: [
          'Common-Size & Trend Analysis of Listed Company Statements',
          'Cash Flow Statement Mastery: Operating vs Investing vs Financing',
          'Creditworthiness, Interest Coverage & Working Capital Stress Checks'
        ],
        summaries: [
          'Normalize Balance Sheets and P&L statements as % of Sales / Assets to compare large and small firms fairly.',
          'Distinguish real Operating Cash Flow (CFO) from paper Net Profit to spot earnings quality red flags.',
          'Assess Interest Coverage Ratio, DSCR, and Negative Working Capital risk for corporate lending.'
        ],
        concepts: [
          'Paper profit can look rosy while cash drains out through unpaid receivables or bloated stock. Healthy firms generate Operating Cash Flow ≥ Net Profit consistently.',
          'Common-Size P&L divides every expense line by Revenue—revealing instantly if Employee Cost jumped from 14% to 21% of sales.',
          'Credit analysts prioritize safety cushions: Interest Coverage (EBIT / Interest) < 1.5x signals acute debt distress.'
        ],
        whyImportant: 'Essential for banking, credit analyst, equity research, and corporate finance BBA roles.',
        codeOrFormula: [
          'Common_Size_Item % = (Line_Item / Total_Revenue) * 100',
          'Free_Cash_Flow (FCF) = Operating_Cash_Flow - Capital_Expenditures (CapEx)',
          'Interest_Coverage = EBIT / Interest_Expense\nDSCR = Net_Operating_Income / Total_Debt_Service'
        ],
        keyTerms: [
          ['Operating Cash Flow (CFO)', 'Cash generated purely by core day-to-day business operations.'],
          ['Free Cash Flow (FCF)', 'Cash left after CapEx reinvestment—available to repay debt or pay dividends.'],
          ['Common-Size Analysis', 'Expressing financial lines as % of revenue or total assets for scale-free comparison.'],
          ['Interest Coverage Ratio', 'Times EBIT covers annual interest obligations (higher = safer borrower).']
        ],
        branches: [
          ['Statement Normalization', ['Common-Size P&L', 'Common-Size BS', 'Multi-Year YoY Index']],
          ['Cash Flow Deep Dive', ['CFO vs Net Profit', 'CapEx (Investing)', 'Debt/Equity (Financing)']],
          ['Earnings Quality', ['Receivables Spike Flag', 'Inventory Buildup', 'One-Time Gains']],
          ['Credit Evaluation', ['Interest Coverage', 'DSCR Benchmarks', 'Debt Maturity Risk']]
        ],
        realLife: [
          'Spotting a company reporting ₹50 Cr Net Profit but −₹20 Cr Operating Cash Flow due to uncollected sales.',
          'Comparing Tata Consumer vs a smaller peer fairly via Common-Size P&L % margins.',
          'Evaluating a mid-size manufacturer’s loan request using Interest Coverage and DSCR.'
        ],
        mistakes: [
          'Confusing Financing Cash inflows (raising a new bank loan) with healthy business profitability.',
          'Evaluating Net Profit without reading the Cash Flow Statement.'
        ],
        practicalGoals: [
          'Build a 2-year Common-Size Income Statement in Excel comparing two competing retail firms.',
          'Compute Operating Cash Flow, CapEx, and Free Cash Flow from a company extract.',
          'Score a mock corporate borrower on Liquidity, Leverage, Interest Coverage, and CFO/Net Profit ratio.'
        ],
        expectedOutputs: [
          'Common-Size % P&L comparison highlighting biggest cost drivers.',
          'FCF calculation table with 2-line earnings-quality comment.',
          'Credit Risk Memo recommending Approve / Conditional / Reject with ratio proof.'
        ],
        quizzes: [
          {
            q: 'Which Cash Flow section reflects buying new factory machinery?',
            opts: ['Operating Activities', 'Investing Activities', 'Financing Activities', 'Working Capital Reserve'],
            ans: 'B',
            exp: 'Purchases and sales of long-term fixed assets/CapEx sit under Investing Activities.',
            hint: 'Long-term asset investment.'
          },
          {
            q: 'If a firm reports ₹40 Cr Net Profit but −₹15 Cr Operating Cash Flow for 3 straight years, what is the biggest concern?',
            opts: ['Too much cash in bank', 'Poor earnings quality—profits are stuck in unpaid receivables or unsold stock', 'Zero depreciation', 'Low tax rate'],
            ans: 'B',
            exp: 'Persistent divergence between Profit and CFO signals aggressive revenue booking or working capital bloat.',
            hint: 'Cash is not actually collecting.'
          },
          {
            q: 'How is Free Cash Flow (FCF) calculated?',
            opts: ['Net Profit + Debt', 'Operating Cash Flow − Capital Expenditures (CapEx)', 'Revenue − COGS', 'Cash + Inventory'],
            ans: 'B',
            exp: 'FCF represents surplus cash after funding operating costs and maintaining/expanding fixed assets.',
            hint: 'CFO minus CapEx.'
          },
          {
            q: 'In a Common-Size Income Statement, every expense row is divided by:',
            opts: ['Total Assets', 'Net Revenue (Sales)', 'Share Capital', 'Cash Balance'],
            ans: 'B',
            exp: 'Dividing by Net Revenue shows each cost’s percentage share of every rupee sold.',
            hint: 'Top line of the Income Statement.'
          },
          {
            q: 'Company EBIT = ₹12,00,000 and Interest Expense = ₹6,00,000. What is Interest Coverage Ratio?',
            opts: ['0.5x', '2.0x', '6.0x', '1.0x'],
            ans: 'B',
            exp: '12,00,000 / 6,00,000 = 2.0x.',
            hint: 'EBIT ÷ Interest.'
          },
          {
            q: 'Raising ₹10 Cr through issuing new equity shares or a term loan appears under:',
            opts: ['Operating Cash Flow', 'Investing Cash Flow', 'Financing Cash Flow', 'Gross Profit'],
            ans: 'C',
            exp: 'Capital raising, debt repayments, and dividends appear in Financing Activities.',
            hint: 'Funding the business.'
          },
          {
            q: 'Why do credit analysts calculate DSCR (Debt Service Coverage Ratio)?',
            opts: ['To pick ad slogans', 'To check if operating income comfortably covers both principal AND interest debt payments', 'To price inventory', 'To calculate GST'],
            ans: 'B',
            exp: 'DSCR ensures operating cash covers scheduled loan principal + interest.',
            hint: 'Debt Service Coverage.'
          },
          {
            q: 'In a Common-Size Balance Sheet, every item is expressed as a % of:',
            opts: ['Net Sales', 'Total Assets', 'Net Profit', 'Gross Margin'],
            ans: 'B',
            exp: 'Balance sheet common-sizing divides every asset, liability, and equity row by Total Assets.',
            hint: 'Total of either side of the Balance Sheet.'
          },
          {
            q: 'What does paying off suppliers slower (raising Accounts Payable) temporarily do to Operating Cash Flow?',
            opts: ['Reduces CFO', 'Increases short-term CFO by keeping cash in the bank longer', 'Has zero effect', 'Eliminates revenue'],
            ans: 'B',
            exp: 'Delaying cash outflow preserves cash on hand during the period.',
            hint: 'Working capital cash inflow/retention.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s4_crm_analytics',
        title: 'CRM & Customer Lifecycle Analytics',
        category: 'Data Analytics',
        description: 'Master RFM segmentation (Recency, Frequency, Monetary), Cohort Retention tables & Customer Lifetime Value (LTV).',
        iconName: 'Users',
        tools: ['Excel / Google Sheets', 'CRM Export CSVs'],
        whereUsed: ['SaaS Growth', 'E-Commerce Retention', 'Banking CRM', 'Retail Loyalty'],
        englishChannel: 'Alex The Analyst / Lenny Rachitsky',
        hindiChannel: 'Codebasics / WsCube Tech',
        searchTopic: 'RFM Customer Segmentation Cohort Analysis LTV Excel',
        lessonIds: ['bba_s4_crm1', 'bba_s4_crm2', 'bba_s4_crm3'],
        lessonTitles: [
          'RFM Segmentation: Identifying Champions vs At-Risk Buyers',
          'Cohort Retention Tables & Churn Curve Diagnostics',
          'Customer Lifetime Value (LTV) & Targeted Retention Campaigns'
        ],
        summaries: [
          'Score customers on Recency, Frequency, and Monetary spend to design targeted CRM offers without blanket discounting.',
          'Build Month-0 to Month-6 Cohort Retention heatmaps revealing when new users drop off.',
          'Calculate realistic LTV incorporating gross margin % and retention rate to cap acquisition spending smartly.'
        ],
        concepts: [
          'Not all customers deserve the same coupon: Champions (Recent, Frequent, High Spend) want VIP early access, whereas At-Risk past regulars need win-back nudges.',
          'A Cohort heatmap tracks buyers who joined in the same month across subsequent months—exposing if product/service retention improved over time.',
          'LTV ties acquisition and finance together: knowing a cohort yields ₹4,200 gross margin over its lifetime tells marketing never to spend ₹5,000 acquiring them.'
        ],
        whyImportant: 'Winning new customers costs 5x more than retaining existing ones—CRM analytics drives profitable growth across D2C and B2B.',
        codeOrFormula: [
          'RFM Score:\nRecency = Days since last order (lower = better score 5)\nFrequency = Count of orders | Monetary = Total ₹ spent',
          'Cohort Retention % (Month N) = Active_Users_in_Month_N / Cohort_Start_Users_Month_0',
          'Simple LTV = Avg_Order_Value * Orders_Per_Year * Avg_Retention_Years * Gross_Margin_%'
        ],
        keyTerms: [
          ['RFM Segmentation', 'Grouping customers by Recency (how recently), Frequency (how often), and Monetary (how much).'],
          ['Cohort Analysis', 'Tracking users grouped by signup/first-purchase month over subsequent time periods.'],
          ['Churn Rate', 'Percentage of active customers stopping purchases/subscriptions within a period.'],
          ['LTV (Lifetime Value)', 'Total gross profit expected from a customer across their entire relationship.']
        ],
        branches: [
          ['RFM Modeling', ['Recency Scoring', 'Frequency Tiers', 'Monetary Spend']],
          ['Cohort Retention', ['Signup Month Buckets', 'Heatmap Formatting', 'Drop-Off Diagnosis']],
          ['LTV & Churn Math', ['Monthly Churn %', 'Gross Margin LTV', 'Payback Period']],
          ['CRM Playbooks', ['VIP Loyalty Perks', 'Win-Back Flows', 'Onboarding Fixes']]
        ],
        realLife: [
          'Cutting blanket 20% discount burn by shifting loyalty rewards only to "Need Attention" & "Potential Loyalists".',
          'Noticing Month-1 to Month-2 retention dropped from 45% to 22% after a packaging change.',
          'Calculating LTV payback months on an annual ed-tech or fitness subscription.'
        ],
        mistakes: [
          'Calculating LTV using top-line Revenue instead of Gross Profit Margin (overstating budget capacity).',
          'Sending aggressive discount codes to Champions who already buy at full price.'
        ],
        practicalGoals: [
          'Score 15 sample customers on Recency, Frequency, and Monetary in Excel and assign 4 RFM tiers.',
          'Assemble and color-scale a 4-month Cohort Retention triangle in Sheets/Excel.',
          'Compute LTV and Payback Period for two customer tiers and propose one retention play.'
        ],
        expectedOutputs: [
          'Customer RFM action table mapping each segment to tailored offer strategy.',
          'Conditional color-graded Cohort Retention heatmap.',
          'Margin-adjusted LTV vs CAC comparison scorecard.'
        ],
        quizzes: [
          {
            q: 'In RFM analysis, what does "R" (Recency) measure?',
            opts: ['Total refund count', 'How recently the customer made their latest purchase', 'Customer age', 'Revenue growth'],
            ans: 'B',
            exp: 'Recency tracks days since last purchase—recent buyers respond best to engagement.',
            hint: 'Time since last order.'
          },
          {
            q: 'Why multiply by Gross Margin % when computing Customer Lifetime Value (LTV)?',
            opts: ['Makes LTV larger', 'Marketing budgets must be covered by actual gross profit, not raw top-line sales', 'Excel requires %', 'Reduces churn'],
            ans: 'B',
            exp: 'A ₹1,000 order with 40% margin contributes ₹400 profit toward paying back CAC, not ₹1,000.',
            hint: 'Profit pays for acquisition, not revenue.'
          },
          {
            q: 'In a Cohort Retention table, all users who joined in January 2025 stay in the same row to:',
            opts: ['Hide churn', 'Track what percentage remain active in Feb, Mar, Apr, and May cleanly', 'Sort alphabetically', 'Calculate tax'],
            ans: 'B',
            exp: 'Cohorts isolate retention trends over tenure without mixing new signups with old ones.',
            hint: 'Same start group tracked over time.'
          },
          {
            q: 'Which RFM segment represents customers who used to order frequently but haven’t purchased in 120+ days?',
            opts: ['New Signups', 'At-Risk / Can’t Lose Them', 'Champions', 'Prospects'],
            ans: 'B',
            exp: 'High historical F & M paired with poor Recency flags At-Risk high-value buyers.',
            hint: 'Used to love you, gone quiet.'
          },
          {
            q: 'If 200 users joined in Month 0 and 70 ordered again in Month 1, Month-1 Retention is:',
            opts: ['28.5%', '35%', '65%', '70%'],
            ans: 'B',
            exp: '70 / 200 = 35%.',
            hint: 'Divide Month 1 active by Month 0 cohort size.'
          },
          {
            q: 'If monthly subscription churn is 5%, roughly what is average customer lifespan (1 / Churn)?',
            opts: ['5 months', '20 months', '50 months', '2 months'],
            ans: 'B',
            exp: '1 / 0.05 = 20 months average tenure.',
            hint: 'Reciprocal of churn rate.'
          },
          {
            q: 'Why avoid sending a 30% discount code to existing "Champion" buyers?',
            opts: ['They hate discounts', 'Erodes profit margin on buyers who would gladly purchase at full price', 'Breaks CRM software', 'Violates GST'],
            ans: 'B',
            exp: 'Reserve heavy discounts for win-back/price-sensitive cohorts; reward Champions with early access or VIP perks.',
            hint: 'Protect margin on loyal buyers.'
          },
          {
            q: 'If Cohort Retention drops sharply between Day 1 and Day 7 across every cohort, what is most likely broken?',
            opts: ['Annual audit', 'First-week onboarding experience or initial product expectation fit', 'Corporate tax rate', 'Office rent'],
            ans: 'B',
            exp: 'Steep Week-1 drop points directly to onboarding/first-impression friction.',
            hint: 'Early user experience issue.'
          },
          {
            q: 'How do you compute CAC Payback Period?',
            opts: ['CAC / Monthly Gross Margin per Customer', 'LTV × CAC', 'Orders / Customers', 'Churn × Price'],
            ans: 'A',
            exp: 'Dividing acquisition cost by monthly gross margin contribution yields months to break even.',
            hint: 'Months needed to recover CAC.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s4_budgeting',
        title: 'Budgeting, Forecasting & Variance Control',
        category: 'Finance & Accounting',
        description: 'Build department operating budgets, rolling forecasts, and Price vs Volume Variance analysis reports.',
        iconName: 'Target',
        tools: ['Excel Budgeting Model'],
        whereUsed: ['FP&A (Financial Planning & Analysis)', 'Brand Management', 'Operations Control'],
        englishChannel: 'Corporate Finance Institute / FP&A Prep',
        hindiChannel: 'Accounting Masterclass / CA Rachana Ranade',
        searchTopic: 'Budgeting Variance Analysis Favorable Unfavorable FP&A Excel',
        lessonIds: ['bba_s4_bg1', 'bba_s4_bg2', 'bba_s4_bg3'],
        lessonTitles: [
          'Zero-Based vs Incremental Operating Budgets & Assumptions',
          'Budget vs Actual (BvA) & Favorable/Unfavorable Variance Logic',
          'Price vs Volume Variance Deconstruction & Rolling Forecasts'
        ],
        summaries: [
          'Structure driver-based revenue & expense budgets separating Fixed vs Variable cost behavior.',
          'Label Budget vs Actual variances accurately as Favorable (F) or Unfavorable (U) based on profit impact.',
          'Split revenue misses into Price Variance vs Volume Variance and update rolling 6-month forecasts.'
        ],
        concepts: [
          'A Variance isn’t just "Actual − Budget": Higher-than-budgeted Sales is Favorable (F), whereas Higher-than-budgeted Costs is Unfavorable (U)!',
          'Driver-based budgeting links expenses to real business drivers (Shipping Budget = Orders × ₹65) instead of blindly adding "+10% over last year".',
          'Decomposing revenue shortfall into Price vs Volume tells management whether sales reps discounted too heavily or sold fewer units.'
        ],
        whyImportant: 'FP&A and Category Management roles revolve around monthly Budget vs Actual reviews and corrective action plans.',
        codeOrFormula: [
          'Revenue Variance = Actual_Rev - Budget_Rev (>0 Favorable)\nCost Variance = Budget_Cost - Actual_Cost (>0 Favorable)',
          'Volume_Variance = (Actual_Qty - Budget_Qty) * Budget_Price\nPrice_Variance = (Actual_Price - Budget_Price) * Actual_Qty',
          'Variable_Cost = Units * Cost_Per_Unit | Fixed_Cost = Constant_Rent_Salaries'
        ],
        keyTerms: [
          ['Driver-Based Budget', 'Forecast built from operational drivers (headcount, traffic, units) rather than arbitrary % bumps.'],
          ['Favorable (F) vs Unfavorable (U)', 'Whether a variance improves or hurts operating profit relative to plan.'],
          ['Flexible Budget', 'Adjusting budgeted variable costs to actual unit volume before judging factory efficiency.'],
          ['Zero-Based Budgeting', 'Justifying every expense fresh from zero each cycle rather than assuming last year’s spend.']
        ],
        branches: [
          ['Budget Design', ['Driver Assumptions', 'Fixed vs Variable', 'Zero-Based Review']],
          ['BvA Tracking', ['Revenue Variance', 'Cost Variance', 'F / U Flag Formulas']],
          ['Deep Deconstruction', ['Price Variance', 'Volume Variance', 'Mix Effect']],
          ['Rolling Forecasts', ['Monthly Re-Forecast', 'Cash Runway Check', 'Corrective Levers']]
        ],
        realLife: [
          'Explaining why Marketing Spend came in ₹40,000 over budget (U) yet delivered ₹2,80,000 extra gross profit (F).',
          'Discovering Q2 revenue fell ₹1.2L short purely due to aggressive 8% discounting (Price Variance) while unit volume beat target.',
          'Updating Q3–Q4 rolling cash forecast after Q1 raw material costs rose 6%.'
        ],
        mistakes: [
          'Treating "Actual Cost > Budget Cost" as positive/good just because Actual minus Budget is a positive number.',
          'Comparing raw variable costs against a static budget when unit sales surged 30% (need Flexible Budget).'
        ],
        practicalGoals: [
          'Build a Driver-Based 6-Month Store Operating Budget (Units × Price, Variable COGS, Fixed Rent/Staff).',
          'Create an automated Budget vs Actual (BvA) Excel variance sheet with F / U flags.',
          'Decompose a sample product revenue miss into exact Price Variance and Volume Variance rupees.'
        ],
        expectedOutputs: [
          'Driver-linked 6-month P&L budget workbook.',
          'BvA Variance table highlighting top 2 Unfavorable drivers.',
          'Exact Price + Volume Variance reconciliation equaling Total Revenue Variance.'
        ],
        quizzes: [
          {
            q: 'Budgeted Office Rent was ₹50,000 and Actual Rent was ₹56,000. How is this variance classified?',
            opts: ['₹6,000 Favorable (F)', '₹6,000 Unfavorable (U)', 'Zero variance', 'Revenue gain'],
            ans: 'B',
            exp: 'Higher actual cost than budgeted reduces profit, so it is Unfavorable (U).',
            hint: 'Costs higher than budget hurt profit.'
          },
          {
            q: 'What does a "Driver-Based Budget" tie expenses to?',
            opts: ['Random guesses', 'Operational volume drivers like headcount, orders, or square footage', 'Last year + 10% blindly', 'Competitor stock price'],
            ans: 'B',
            exp: 'Linking budgets to activity drivers creates realistic, auditable forecasts.',
            hint: 'Operational activity drivers.'
          },
          {
            q: 'Budgeted selling price = ₹500 (1,000 units). Actual = ₹460 (1,100 units). What is Price Variance?',
            opts: ['₹50,000 (F)', '−₹44,000 (U)', '+₹40,000 (F)', '−₹50,000 (U)'],
            ans: 'B',
            exp: 'Price Variance = (460 − 500) × 1,100 = −40 × 1,100 = −₹44,000 (U).',
            hint: '(Actual Price − Budget Price) × Actual Units.'
          },
          {
            q: 'Using the same data (Budget ₹500 × 1,000; Actual ₹460 × 1,100), what is Volume Variance?',
            opts: ['+₹50,000 (F)', '−₹44,000 (U)', '+₹6,000 (F)', '₹0'],
            ans: 'A',
            exp: 'Volume Variance = (1,100 − 1,000) × 500 = +₹50,000 (F). Net Revenue Variance = +₹6,000 (F).',
            hint: '(Actual Units − Budget Units) × Budget Price.'
          },
          {
            q: 'Why use a Flexible Budget when judging a factory manager whose output rose 25% above plan?',
            opts: ['Variable material costs naturally rise with 25% more units produced', 'To ignore overtime completely', 'To freeze rent', 'To hide losses'],
            ans: 'A',
            exp: 'Flexible budgeting scales allowed variable costs to actual volume before measuring efficiency.',
            hint: 'Fair comparison for variable costs.'
          },
          {
            q: 'What distinguishes Zero-Based Budgeting (ZBB) from Incremental Budgeting?',
            opts: ['ZBB adds 5% automatically', 'ZBB requires justifying every expense from zero each cycle instead of rolling over legacy spend', 'ZBB uses zero currencies', 'ZBB eliminates revenue'],
            ans: 'B',
            exp: 'ZBB cuts stale recurring subscriptions and legacy waste.',
            hint: 'Start from zero justification.'
          },
          {
            q: 'What is a "Rolling Forecast"?',
            opts: ['A fixed annual sheet locked in April', 'Continuous forecast updated monthly/quarterly extending 6–12 months ahead', 'Only historical P&L', 'Tax filing'],
            ans: 'B',
            exp: 'Rolling forecasts keep management agile when market demand shifts mid-year.',
            hint: 'Continuously updated horizon.'
          },
          {
            q: 'Actual Sales Revenue = ₹4,80,000 vs Budgeted ₹4,50,000. Variance is:',
            opts: ['₹30,000 (U)', '₹30,000 (F)', '₹4,80,000 (F)', 'Zero'],
            ans: 'B',
            exp: 'Higher revenue than plan increases profit -> Favorable (F).',
            hint: 'Exceeding sales plan is positive.'
          },
          {
            q: 'Which cost stays mostly unchanged whether a retail store serves 400 or 600 shoppers this month?',
            opts: ['Packaging bags', 'Monthly store lease rent', 'Courier charges', 'Payment gateway % fee'],
            ans: 'B',
            exp: 'Lease rent is a Fixed Cost within the store’s capacity range.',
            hint: 'Independent of order count.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s4_python_pandas',
        title: 'Python Pandas for Business Reporting',
        category: 'Data Analytics',
        description: 'Move beyond Excel row limits: Pandas DataFrames, cleaning nulls, groupby pivots, merging & automated Excel export.',
        iconName: 'Terminal',
        tools: ['Python Pandas', 'Google Colab / Jupyter'],
        whereUsed: ['Business Analytics', 'Data Operations', 'E-Commerce Reporting'],
        englishChannel: 'Keith Galli / Alex The Analyst',
        hindiChannel: 'CodeWithHarry / Codebasics',
        searchTopic: 'Python Pandas Data Analysis Business Reporting Tutorial',
        lessonIds: ['bba_s4_pp1', 'bba_s4_pp2', 'bba_s4_pp3'],
        lessonTitles: [
          'Loading CSV/Excel in Pandas, Filtering & Cleaning Columns',
          'Pandas GroupBy Aggregations & Multi-Table Merges (VLOOKUP in Code)',
          'Automated Multi-Sheet Excel Report Generation with Pandas'
        ],
        summaries: [
          'Load multi-megabyte CSVs with pd.read_csv(), inspect .info(), drop duplicates, and filter boolean masks cleanly.',
          'Compute Excel-style Pivot summaries via .groupby().agg() and join lookup tables with pd.merge().',
          'Export polished regional/category summary tabs back into .xlsx workbooks automatically.'
        ],
        concepts: [
          'Where Excel freezes on 500,000+ POS rows, Python Pandas reads, cleans, and summarizes datasets in under 2 seconds.',
          'pd.merge(orders, products, on="sku", how="left") performs an instant VLOOKUP/SQL LEFT JOIN across hundreds of thousands of rows.',
          'Writing one clean Python script lets a business analyst consolidate 12 store CSVs into an Excel leadership pack every morning with one click.'
        ],
        whyImportant: 'Automates massive repetitive spreadsheet merges and prepares BBA students for high-paying Business Analyst roles.',
        codeOrFormula: [
          'import pandas as pd\ndf = pd.read_csv("orders.csv").drop_duplicates()\nclean = df[df["status"] == "Delivered"]',
          'summary = clean.groupby("city")["revenue"].agg(["count", "sum", "mean"])\nmerged = pd.merge(clean, products, on="sku", how="left")',
          'with pd.ExcelWriter("weekly_report.xlsx") as w:\n    summary.to_excel(w, sheet_name="City_KPIs")'
        ],
        keyTerms: [
          ['DataFrame', 'Pandas 2D labeled data table similar to a programmable Excel sheet.'],
          ['Boolean Indexing', 'Filtering rows with conditions like df[df["amount"] > 1000].'],
          ['groupby().agg()', 'Splits table into category buckets and computes sum/mean/count together.'],
          ['pd.merge()', 'Combines two DataFrames on a shared key column (like SQL JOIN / XLOOKUP).']
        ],
        branches: [
          ['DataFrame Basics', ['read_csv & read_excel', '.head() & .info()', 'Boolean Filters']],
          ['Data Cleaning', ['fillna / dropna', 'drop_duplicates', 'str.strip()']],
          ['Transform & Join', ['groupby().agg()', 'pd.merge(how="left")', 'pivot_table()']],
          ['Auto Reporting', ['Derived Columns', 'Sort Top N', 'ExcelWriter Export']]
        ],
        realLife: [
          'Merging 30 daily branch POS CSVs into one clean monthly revenue workbook in seconds.',
          'Replacing fragile 200,000-row Excel VLOOKUP formulas with fast pd.merge().',
          'Generating an automated Top-10 SKU Excel report every Monday morning.'
        ],
        mistakes: [
          'Forgetting how="left" in pd.merge() (default is inner join, silently dropping unmatched orders).',
          'Using single = or "and" instead of & with parentheses when combining filter conditions in Pandas.'
        ],
        practicalGoals: [
          'Load a sample sales CSV in Google Colab, inspect missing values, and filter Delivered orders.',
          'Merge Orders with a Product Master table and compute Revenue & Order Count per Category.',
          'Export the grouped KPI summary to a downloadable .xlsx file via pd.ExcelWriter().'
        ],
        expectedOutputs: [
          'Clean filtered DataFrame with zero duplicate Order IDs.',
          'Merged DataFrame displaying Category revenue and average order value.',
          'Downloadable multi-tab Excel summary generated by Python.'
        ],
        quizzes: [
          {
            q: 'Which Pandas method replaces Excel Pivot Tables for computing sum & count by City?',
            opts: ['df.split()', 'df.groupby("city")["revenue"].agg(["sum", "count"])', 'df.drop()', 'df.copy()'],
            ans: 'B',
            exp: 'groupby().agg() computes multi-metric summaries across categories cleanly.',
            hint: 'Group + Aggregate.'
          },
          {
            q: 'Which Pandas function joins an Orders DataFrame with a Customers lookup DataFrame on customer_id?',
            opts: ['pd.merge(orders, customers, on="customer_id", how="left")', 'pd.add()', 'df.sort_values()', 'df.describe()'],
            ans: 'A',
            exp: 'pd.merge performs relational joins equivalent to SQL JOIN and Excel XLOOKUP.',
            hint: 'Merge two DataFrames.'
          },
          {
            q: 'In Pandas, how do you filter rows where City is "Pune" AND Revenue > 1000?',
            opts: ['df[df["City"]=="Pune" and df["Revenue"]>1000]', 'df[(df["City"]=="Pune") & (df["Revenue"]>1000)]', 'df.where("Pune")', 'df.select("Pune")'],
            ans: 'B',
            exp: 'Pandas requires bitwise & with parentheses around each boolean condition.',
            hint: 'Parentheses + & operator.'
          },
          {
            q: 'What does df.isna().sum() reveal immediately?',
            opts: ['Total file size', 'Count of missing/null values in each column', 'Duplicate rows', 'Column data types only'],
            ans: 'B',
            exp: 'isna().sum() totals missing entries per column for quick hygiene inspection.',
            hint: 'Counts nulls per column.'
          },
          {
            q: 'What is the default join behavior of pd.merge(a, b, on="id") if "how" is omitted?',
            opts: ['outer', 'left', 'inner', 'right'],
            ans: 'C',
            exp: 'Default is inner join, which drops rows missing a match unless how="left" is specified.',
            hint: 'Only matching keys kept by default.'
          },
          {
            q: 'Which method exports a summarized Pandas DataFrame cleanly to an Excel workbook?',
            opts: ['df.save_word()', 'df.to_excel("report.xlsx", index=False)', 'df.print_xls()', 'pd.open_excel()'],
            ans: 'B',
            exp: 'to_excel writes clean spreadsheets; index=False omits raw row indices.',
            hint: 'Starts with to_...'
          },
          {
            q: 'Why pass index=False when saving DataFrames to CSV or Excel?',
            opts: ['Deletes headers', 'Prevents an unnecessary 0,1,2,3... Pandas row-index column in business files', 'Sorts descending', 'Encrypts data'],
            ans: 'B',
            exp: 'Clean business exports omit internal Pandas integer row numbers.',
            hint: 'Avoids extra 0,1,2 column.'
          },
          {
            q: 'Which method inspects the first 5 rows and column names of a loaded DataFrame?',
            opts: ['df.head()', 'df.tail(0)', 'df.drop()', 'df.merge()'],
            ans: 'A',
            exp: 'df.head() previews the top 5 rows quickly.',
            hint: 'Top of the table.'
          },
          {
            q: 'Why choose Python Pandas over Excel when cleaning 800,000 monthly POS rows?',
            opts: ['Excel cannot do addition', 'Pandas handles large datasets swiftly in reproducible code without crashing Excel', 'Pandas creates fonts automatically', 'Excel doesn’t support CSV'],
            ans: 'B',
            exp: 'Reproducible speed at scale is Pandas’ signature advantage.',
            hint: 'Scale and reproducibility.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 5,
    semesterLabel: 'Semester 5',
    subtitle: 'Restored Strategy & Analytics (Financial Data, MIS, AI Analysis) + Valuation, Supply Chain & HR Analytics',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y3_analytics',
        title: 'Data Analytics & Financial Data Analysis',
        category: 'Data Analytics',
        description: 'Restored Year 3 course expanded: profitability drivers, variance investigation, DCF & financial performance diagnostics.',
        iconName: 'TrendingUp',
        tools: ['Excel Analytics', 'Financial Statements'],
        whereUsed: ['Corporate FP&A', 'Equity & Business Analysis', 'Management Consulting'],
        englishChannel: 'Corporate Finance Institute / Alex The Analyst',
        hindiChannel: 'Codebasics / CA Rachana Ranade',
        searchTopic: 'Financial Data Analysis DuPont ROE Profitability Excel',
        lessonIds: ['deg_bbacom_y3_an1', 'deg_bbacom_y3_an2', 'deg_bbacom_y3_an3'],
        lessonTitles: [
          'Profitability Bridge, Margin Drivers & Unit Economics',
          'DuPont ROE Decomposition & Capital Efficiency Analysis',
          'Investment Appraisal: NPV, IRR & Payback Period in Excel'
        ],
        summaries: [
          'Diagnose revenue, gross margin, and EBITDA changes across products and regions with waterfall bridges.',
          'Break Return on Equity (ROE) into Net Margin × Asset Turnover × Financial Leverage via DuPont analysis.',
          'Evaluate expansion projects using Time Value of Money: =NPV(), =IRR(), and Discounted Payback.'
        ],
        concepts: [
          'DuPont Analysis proves ROE isn’t magic—two firms with 18% ROE may get there totally differently (supermarkets via high volume turnover vs luxury brands via high margin).',
          'Net Present Value (NPV) discounts future rupee cash flows back to today; positive NPV means the project earns more than the firm’s cost of capital.',
          'In Excel, =NPV(rate, C2:C6) covers Year 1–5 ONLY—always add Year-0 initial outflow (+C1 negative) OUTSIDE the NPV() function!'
        ],
        whyImportant: 'Equips senior BBA students to evaluate real capital projects and corporate performance like trained analysts.',
        codeOrFormula: [
          'DuPont ROE = (Net_Profit / Sales) * (Sales / Avg_Assets) * (Avg_Assets / Equity)',
          'Excel NPV Rule (CRITICAL):\n=NPV(discount_rate, CF_Year1:CF_Year5) + CF_Year0_Negative',
          'Excel IRR:\n=IRR(CF_Year0:CF_Year5)'
        ],
        keyTerms: [
          ['DuPont Framework', 'Splits ROE into Profitability, Efficiency (Asset Turnover), and Leverage components.'],
          ['NPV (Net Present Value)', 'Today’s value of future cash inflows minus initial investment cost.'],
          ['IRR (Internal Rate of Return)', 'Discount rate at which a project’s NPV equals exactly zero.'],
          ['EBITDA Margin', 'Operating cash-proxy earnings before interest, tax, and depreciation as % of sales.']
        ],
        branches: [
          ['Margin Bridges', ['Revenue Mix Shift', 'EBITDA Bridge', 'Cost Escalation']],
          ['DuPont ROE', ['Net Margin %', 'Asset Turnover', 'Financial Leverage']],
          ['Capital Budgeting', ['Time Value of Money', 'Excel =NPV() Trap', 'IRR Hurdle Rate']],
          ['Executive Verdict', ['Go / No-Go Criteria', 'Sensitivity Check', 'Risk Scenarios']]
        ],
        realLife: [
          'Evaluating whether opening a second cloud kitchen branch generates positive NPV at a 12% hurdle rate.',
          'Using DuPont ROE to prove a retailer’s rising ROE came dangerously from debt leverage rather than better margins.',
          'Explaining a ₹14L EBITDA drop via a clean Price/Volume/Cost waterfall bridge.'
        ],
        mistakes: [
          'Putting Year-0 initial investment INSIDE Excel’s =NPV(rate, Year0:Year5), which mistakenly discounts Year 0 by 1 year!',
          'Picking a small high-IRR project over a much larger value-creating positive-NPV project.'
        ],
        practicalGoals: [
          'Perform a 3-factor DuPont ROE comparison between two sample retail companies.',
          'Build a 5-year store expansion Cash Flow model computing =NPV() + Year0 and =IRR().',
          'Draft a 5-line Go/No-Go executive investment memo comparing Base vs Downside cases.'
        ],
        expectedOutputs: [
          'DuPont table identifying whether margin, turnover, or leverage drives ROE.',
          'Error-free Excel NPV + IRR capital budgeting calculator.',
          'Clear Go/No-Go decision note anchored to hurdle rate and downside NPV.'
        ],
        quizzes: [
          {
            q: 'Which 3 components multiply together in the DuPont ROE framework?',
            opts: ['Cash × Debt × Tax', 'Net Profit Margin × Asset Turnover × Equity Multiplier (Leverage)', 'Sales × Rent × Inventory', 'Current Ratio × Quick Ratio × EPS'],
            ans: 'B',
            exp: 'DuPont decomposes ROE into Margin, Asset Efficiency, and Financial Leverage.',
            hint: 'Profitability × Efficiency × Leverage.'
          },
          {
            q: 'In Excel, Year-0 initial CapEx (−₹5,00,000) sits in B2, and Years 1–4 inflows sit in C2:F2 at 12% WACC. Which formula is RIGHT?',
            opts: ['=NPV(0.12, B2:F2)', '=NPV(0.12, C2:F2) + B2', '=IRR(C2:F2)', '=SUM(B2:F2)'],
            ans: 'B',
            exp: 'Excel’s NPV assumes the first range argument occurs at End of Year 1, so Year 0 is added outside.',
            hint: 'Year 0 stays outside =NPV().'
          },
          {
            q: 'When should a company generally ACCEPT an independent project based on NPV?',
            opts: ['When NPV < 0', 'When NPV > 0 (earns above cost of capital)', 'When IRR = 0%', 'When CapEx = 0'],
            ans: 'B',
            exp: 'Positive NPV creates net shareholder value above the required hurdle rate.',
            hint: 'Positive value creation.'
          },
          {
            q: 'If Firm A’s ROE jumped from 15% to 24% purely because Debt/Equity tripled while Profit Margin fell, DuPont warns:',
            opts: ['Operations improved', 'ROE rose via risky financial leverage rather than operating strength', 'Assets vanished', 'Taxes hit zero'],
            ans: 'B',
            exp: 'High leverage inflates ROE in good times but magnifies bankruptcy risk in downturns.',
            hint: 'Leverage-driven vs operational ROE.'
          },
          {
            q: 'Why compare IRR against the company’s WACC (Cost of Capital)?',
            opts: ['Project only creates value if IRR exceeds financing hurdle rate WACC', 'WACC is always 100%', 'IRR is in rupees', 'Tax requires it'],
            ans: 'A',
            exp: 'Earning 14% IRR when borrowing/equity costs 15% destroys value.',
            hint: 'Return must beat financing cost.'
          },
          {
            q: 'What does Asset Turnover (Sales / Total Assets) measure?',
            opts: ['How much cash sits idle', 'How many rupees of sales each ₹1 of company assets generates', 'Debt level', 'Tax shield'],
            ans: 'B',
            exp: 'Asset Turnover measures capital efficiency—supermarkets rely heavily on high turnover.',
            hint: 'Sales per rupee of assets.'
          },
          {
            q: 'Which financial metric approximates core operating cash flow before financing & tax structure?',
            opts: ['Net Profit', 'EBITDA', 'Share Capital', 'Dividends'],
            ans: 'B',
            exp: 'Earnings Before Interest, Taxes, Depreciation, and Amortization isolates operational performance.',
            hint: 'Before interest, tax, depreciation, amortization.'
          },
          {
            q: 'What limitation does simple Payback Period have compared to NPV?',
            opts: ['Too complex', 'Ignores Time Value of Money and all cash flows occurring after payback year', 'Uses Python', 'Overcounts depreciation'],
            ans: 'B',
            exp: 'Simple payback neither discounts cash nor values long-tail profitability.',
            hint: 'Ignores TVM and post-payback cash.'
          },
          {
            q: 'If Discount Rate rises from 10% to 16%, what happens to a standard project’s NPV?',
            opts: ['Increases', 'Decreases (future rupees are worth less today)', 'Stays identical', 'Doubles'],
            ans: 'B',
            exp: 'Higher discount rates penalize distant future cash inflows more heavily.',
            hint: 'Inverse relationship between rate and present value.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y3_mis',
        title: 'MIS and Reporting & Business Intelligence',
        category: 'Management Information',
        description: 'Restored Year 3 course expanded: MIS architecture, KPI hierarchies, automated flash reports & data governance.',
        iconName: 'Layers',
        tools: ['Excel MIS Templates', 'Power BI / Google Sheets'],
        whereUsed: ['Corporate MIS Teams', 'Retail Chains', 'Operations Control', 'Shared Services'],
        englishChannel: 'Chandoo / Leila Gharani',
        hindiChannel: 'SkillCourse / The Coding Box',
        searchTopic: 'MIS Reporting Executive Daily Flash Report Excel Automation',
        lessonIds: ['deg_bbacom_y3_mis1', 'deg_bbacom_y3_mis2', 'deg_bbacom_y3_mis3'],
        lessonTitles: [
          'MIS Architecture & Designing Management KPI Hierarchies',
          'Building Automated Daily/Weekly Flash MIS Reports',
          'Data Governance, Single Source of Truth & Exception Alerting'
        ],
        summaries: [
          'Align Strategic (CXO), Tactical (Regional), and Operational (Daily Store) MIS reports without metric overload.',
          'Design standardized Raw -> Staging -> KPI Dashboard MIS workbooks eliminating copy-paste errors.',
          'Establish reconciliation tie-outs and automated Red/Amber exception tables for management action.'
        ],
        concepts: [
          'Good MIS delivers the right metric at the right cadence: store supervisors need daily stockouts, while CEOs need monthly margin & cash trends.',
          'Separating Raw Data tabs from Transformation formulas and Presentation MIS summary tabs prevents accidental broken totals.',
          'Single Source of Truth means Finance’s revenue figure matches Sales’ MIS revenue figure because both pull from the same verified definition.'
        ],
        whyImportant: 'MIS Executive & Reporting Analyst is one of the highest-volume hiring tracks for BBA & B.Com graduates across India.',
        codeOrFormula: [
          '3-Layer MIS Workbook:\nTab 1: Raw_Data (Never manually edit) -> Tab 2: Clean_Calc -> Tab 3: Exec_MIS_Summary',
          'Control Tie-Out Check:\n=IF(ABS(SUM(Raw_Data!D:D) - SUM(Exec_MIS!C5:C10)) < 1, "RECONCILED", "MISMATCH ERROR")',
          'Flash Report Cadence:\nDaily 9 AM Sales Flash | Weekly Monday Ops | Monthly 5th P&L MIS'
        ],
        keyTerms: [
          ['MIS (Management Information System)', 'Structured system turning operational transactions into timely decision-ready leadership reports.'],
          ['Control Tie-Out Check', 'Built-in reconciliation formula confirming summary totals equal raw source totals 100%.'],
          ['Single Source of Truth (SSOT)', 'Standardized shared metric definitions preventing conflicting departmental numbers.'],
          ['Exception Reporting', 'Highlighting only outliers/breaches (e.g., stores >5% below target) for rapid intervention.']
        ],
        branches: [
          ['MIS Levels', ['Strategic CXO KPIs', 'Tactical Branch Ops', 'Daily Flash Logs']],
          ['3-Layer Design', ['Raw Input Layer', 'Calculation Engine', 'Executive Summary']],
          ['Automation & Checks', ['Tie-Out Formulas', 'Exception Thresholds', 'Power Query Refresh']],
          ['Data Governance', ['Metric Definitions', 'Access Control', 'Audit Trails']]
        ],
        realLife: [
          'Building an automated 9 AM Daily Sales Flash emailed to regional retail directors across 15 branches.',
          'Adding an automatic "RECONCILED / MISMATCH" banner at the top of a monthly MIS report so no broken sum ever reaches leadership.',
          'Resolving why Marketing counted gross bookings while Finance reported net invoiced revenue.'
        ],
        mistakes: [
          'Typing manual numbers over formula cells inside summary MIS tables.',
          'Sending raw 1,500-row spreadsheets to managers without an Exception Summary at the top.'
        ],
        practicalGoals: [
          'Design a KPI Hierarchy table mapping 9 metrics across Executive, Manager, and Supervisor tiers.',
          'Build a 3-tab MIS Flash Report (Raw -> Calc -> Summary) with an automated tie-out check cell.',
          'Add an Exception Watchlist highlighting any branch with Margin < 15% or SLA < 90%.'
        ],
        expectedOutputs: [
          '3-tier KPI cadence and audience matrix.',
          'Clean 3-tab MIS workbook showing green "RECONCILED" status.',
          'Automated Red/Amber Exception Alert section at top of summary tab.'
        ],
        quizzes: [
          {
            q: 'Why separate Raw Data, Calculation, and Summary Presentation into 3 distinct tabs in an MIS workbook?',
            opts: ['Makes file heavier', 'Protects raw exports from accidental edits while keeping executive views clean and auditable', 'Hides errors', 'Prevents Pivot Tables'],
            ans: 'B',
            exp: 'Three-tier separation ensures data integrity and clean maintainability.',
            hint: 'Data architecture hygiene.'
          },
          {
            q: 'What does a "Control Tie-Out Check" formula verify in an MIS report?',
            opts: ['Font color', 'Summary table totals match raw source data totals with zero discrepancy', 'Internet speed', 'Email delivery'],
            ans: 'B',
            exp: 'Tie-outs catch dropped categories or broken filter ranges before reports go out.',
            hint: 'Reconciles summary vs raw totals.'
          },
          {
            q: 'What is "Exception Reporting"?',
            opts: ['Reporting zero data', 'Surfacing only branches/SKUs breaching thresholds so managers act fast', 'Deleting bad rows', 'Annual audit only'],
            ans: 'B',
            exp: 'Exception tables focus attention on underperforming targets or bottlenecks immediately.',
            hint: 'Spotlights breaches automatically.'
          },
          {
            q: 'What problem does "Single Source of Truth (SSOT)" eliminate in meetings?',
            opts: ['Power outages', 'Sales and Finance arguing over conflicting revenue totals due to different rules', 'Slow typing', 'Missing logos'],
            ans: 'B',
            exp: 'Shared governed definitions keep all departments aligned on one authoritative number.',
            hint: 'One agreed metric definition.'
          },
          {
            q: 'Who needs a daily 9 AM unit-level stockout MIS flash report?',
            opts: ['Board Audit Committee', 'Store / Warehouse Operations Supervisors', 'External shareholders', 'Annual tax auditor'],
            ans: 'B',
            exp: 'Operational supervisors act daily; executives monitor monthly/quarterly trends.',
            hint: 'Match report cadence to decision cycle.'
          },
          {
            q: 'Why should you NEVER hard-type a single manual override inside a formula column in MIS?',
            opts: ['Excel forbids numbers', 'Next month’s data refresh will silently keep stale manual overrides or break totals', 'Increases file size', 'Changes borders'],
            ans: 'B',
            exp: 'Hidden manual overwrites destroy formula auditability.',
            hint: 'Preserves automation integrity.'
          },
          {
            q: 'Which formula catches small rounding differences within ₹1 cleanly in a tie-out check?',
            opts: ['=IF(ABS(Total_MIS - Total_Raw) < 1, "OK", "ERROR")', '=LEN(Total)', '=PROPER(Total)', '=NOW()'],
            ans: 'A',
            exp: 'ABS(diff) < 1 handles tiny floating-point rounding while catching real discrepancies.',
            hint: 'Absolute difference check.'
          },
          {
            q: 'Before distributing a monthly MIS pack, what checklist step prevents embarrassing mistakes?',
            opts: ['Delete all charts', 'Verify refresh date, tie-out OK status, and top-3 takeaway bullets', 'Turn off formulas', 'Print in black & white'],
            ans: 'B',
            exp: 'Validating freshness, tie-outs, and headline commentary guarantees executive polish.',
            hint: 'Pre-send quality gate.'
          },
          {
            q: 'What is the biggest danger of an MIS dashboard with 35 KPIs crammed onto one screen?',
            opts: ['Too fast to read', 'Decision paralysis—managers cannot tell which 3–5 levers actually require action', 'Zero bugs', 'Higher margins'],
            ans: 'B',
            exp: 'Focused 5–8 KPI hierarchies drive action far better than noisy metric walls.',
            hint: 'Signal vs noise.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bbacom_y3_aibus',
        title: 'AI-Assisted Business Analysis',
        category: 'AI Literacy',
        description: 'Restored Year 3 course expanded: AI copilots for EDA, market sizing synthesis, competitive intelligence & strategy briefs.',
        iconName: 'Cpu',
        tools: ['Gemini / ChatGPT Advanced Data Analysis', 'Excel'],
        whereUsed: ['Management Consulting', 'Strategy Teams', 'Product Analytics', 'Venture Capital'],
        englishChannel: 'Jeff Su / Firm Learning',
        hindiChannel: 'Codebasics / WsCube Tech',
        searchTopic: 'AI Assisted Business Analysis Exploratory Data Strategy',
        lessonIds: ['deg_bbacom_y3_aib1', 'deg_bbacom_y3_aib2', 'deg_bbacom_y3_aib3'],
        lessonTitles: [
          'AI-Driven Exploratory Data Analysis (EDA) & Hypothesis Lists',
          'Market Sizing (TAM/SAM/SOM) & Competitive Intelligence Synthesis',
          'Executive Memo Drafting & Assumption Stress-Testing with AI'
        ],
        summaries: [
          'Use AI to suggest segmentation hypotheses, detect missing patterns, and explain anomaly correlations.',
          'Combine top-down and bottom-up TAM/SAM/SOM estimation while verifying industry inputs cleanly.',
          'Stress-test strategic recommendations via "Red-Team" AI prompts exposing competitive counter-moves.'
        ],
        concepts: [
          'AI speeds up the "blank page" phase of analysis—brainstorming 10 possible causes for a regional sales dip before you test each one in Excel/SQL.',
          'Never accept an AI-invented market size! Let AI structure the TAM/SAM/SOM formula tree while YOU plug in verified census/industry figures.',
          'Red-Teaming means prompting AI as a skeptical CFO or competitor to attack weak assumptions in your pitch before leadership sees it.'
        ],
        whyImportant: 'Transforms senior students into structured problem-solvers combining analytical rigor with AI speed.',
        codeOrFormula: [
          'Bottom-Up SOM Check:\nSOM = Target_Stores * Avg_Monthly_Orders_Per_Store * Avg_Order_Value * 12',
          'Red-Team Prompt:\n"Act as a skeptical CFO. List the 5 riskiest assumptions in this expansion plan and what data would disprove them."',
          'EDA Hypothesis Loop:\nQuestion -> AI Hypothesis Tree -> Verify in SQL/Excel -> Verified Insight'
        ],
        keyTerms: [
          ['EDA (Exploratory Data Analysis)', 'Inspecting distributions, correlations, and anomalies before formal modeling.'],
          ['TAM / SAM / SOM', 'Total Addressable Market, Serviceable Available Market, and Serviceable Obtainable Market.'],
          ['Red-Teaming', 'Using AI as an adversarial reviewer to uncover flaws and blind spots in a strategy.'],
          ['MECE Framing', 'Mutually Exclusive, Collectively Exhaustive breakdown leaving no gaps or overlaps.']
        ],
        branches: [
          ['Hypothesis Generation', ['MECE Issue Trees', 'Root Cause Prompts', 'SQL/Excel Validation']],
          ['Market Sizing', ['Top-Down vs Bottom-Up', 'Verified Inputs Only', 'TAM -> SAM -> SOM']],
          ['Competitor Intel', ['Feature Matrices', 'Pricing Position', 'Differentiation Gaps']],
          ['Red-Team Audits', ['CFO Pushback Test', 'Sensitivity Ranges', 'Bias Checks']]
        ],
        realLife: [
          'Mapping a MECE issue tree with AI to diagnose why repeat orders dropped 12% in Tier-2 cities.',
          'Sizing realistic Year-1 SOM for a campus laundry app using verified student hostel counts.',
          'Running a CFO Red-Team critique on a new subscription pricing launch memo.'
        ],
        mistakes: [
          'Citing unverified AI market reports ("India market is $50B by AI estimate") without primary data sources.',
          'Skipping actual Excel/SQL validation of hypotheses brainstormed by AI.'
        ],
        practicalGoals: [
          'Generate a MECE 3-branch hypothesis tree for a retail margin drop and specify which SQL/Excel check tests each branch.',
          'Calculate a bottom-up TAM/SAM/SOM model in Excel using explicitly cited assumptions.',
          'Run a Red-Team AI critique on your own 1-page expansion memo and revise 2 weak points.'
        ],
        expectedOutputs: [
          'MECE hypothesis tree paired with exact verification metrics.',
          'Bottom-up market sizing spreadsheet with transparent source notes.',
          'Revised Executive Strategy Memo strengthened after Red-Team review.'
        ],
        quizzes: [
          {
            q: 'What does MECE stand for when structuring business analysis trees?',
            opts: ['Most Expensive Cost Estimate', 'Mutually Exclusive, Collectively Exhaustive', 'Monthly Excel Cash Entry', 'Market Equity Capital Exam'],
            ans: 'B',
            exp: 'MECE means categories do not overlap (Mutually Exclusive) and cover 100% of possibilities (Collectively Exhaustive).',
            hint: 'Consulting golden rule: no overlaps, no gaps.'
          },
          {
            q: 'When using AI for TAM/SAM/SOM market sizing, what must the human analyst supply?',
            opts: ['Verified population/pricing assumptions from real sources', 'Decorative fonts', 'Random multipliers', 'Only TAM'],
            ans: 'A',
            exp: 'AI helps structure the logic tree, but factual inputs must come from verifiable real-world sources.',
            hint: 'Grounding numbers in reality.'
          },
          {
            q: 'What is the purpose of a "Red-Team" prompt before an executive presentation?',
            opts: ['Add red borders', 'Expose weak assumptions and tough counter-arguments early so you fix them beforehand', 'Shorten fonts', 'Replace Excel'],
            ans: 'B',
            exp: 'Adversarial critique hardens your argument against real CFO/client skepticism.',
            hint: 'Simulate tough reviewer pushback.'
          },
          {
            q: 'Which market sizing layer represents the realistic slice you can actually win in Years 1–3?',
            opts: ['TAM', 'SOM (Serviceable Obtainable Market)', 'GDP', 'Global Trade'],
            ans: 'B',
            exp: 'SOM reflects realistic near-term capture given budget and channel reach.',
            hint: 'Smallest, most actionable circle.'
          },
          {
            q: 'After AI suggests 6 possible causes for higher customer churn, what is your immediate next step?',
            opts: ['Put all 6 as facts in slides', 'Test each hypothesis quantitatively using real SQL/Excel customer data', 'Ignore data', 'Delete churn records'],
            ans: 'B',
            exp: 'Hypotheses remain guesses until tested against real company records.',
            hint: 'Validate with real numbers.'
          },
          {
            q: 'Why is Bottom-Up market sizing generally more credible to investors than Top-Down alone?',
            opts: ['Uses bigger percentages', 'Builds revenue up from concrete store/customer unit counts and actual pricing', 'Takes 5 seconds', 'Needs zero math'],
            ans: 'B',
            exp: 'Bottom-up grounds projections in operational reality (customers × orders × price).',
            hint: 'Built from concrete unit economics.'
          },
          {
            q: 'Which pair forms a clean MECE split of company profit levers?',
            opts: ['Revenue and Costs', 'Revenue, Marketing, and Sales', 'India and Mumbai', 'Online and Credit Cards'],
            ans: 'A',
            exp: 'Profit = Revenue − Costs; they do not overlap and cover everything (whereas India/Mumbai overlap!).',
            hint: 'No overlaps, covers whole equation.'
          },
          {
            q: 'What makes Exploratory Data Analysis (EDA) valuable before jumping to solutions?',
            opts: ['Reveals skew, outliers, missing fields, and true segment correlations first', 'Guarantees higher stock price', 'Skips data cleaning', 'Replaces customers'],
            ans: 'A',
            exp: 'EDA prevents building faulty strategies on dirty or misunderstood datasets.',
            hint: 'Understand data shape first.'
          },
          {
            q: 'When drafting an executive memo with AI assistance, who is accountable for final numbers and strategy?',
            opts: ['The chatbot developer', 'The human business analyst / author', 'The PDF reader', 'No one'],
            ans: 'B',
            exp: 'Human analysts sign off on and own every claim presented.',
            hint: 'Professional accountability.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s5_fin_modeling',
        title: 'Financial Modeling & Valuation Basics',
        category: 'Finance & Accounting',
        description: 'Build dynamic 3-Statement forecast links, Working Capital schedules & Discounted Cash Flow (DCF) valuation basics.',
        iconName: 'TrendingUp',
        tools: ['Excel Financial Modeling'],
        whereUsed: ['Investment Banking', 'Corporate Finance', 'Startup Fundraising', 'Equity Research'],
        englishChannel: 'Corporate Finance Institute / Kenji Explains',
        hindiChannel: 'CA Rachana Ranade / The Valuation School',
        searchTopic: '3 Statement Financial Modeling DCF Valuation Excel Beginners',
        lessonIds: ['bba_s5_fm1', 'bba_s5_fm2', 'bba_s5_fm3'],
        lessonTitles: [
          '3-Statement Integration: Linking P&L, Balance Sheet & Cash Flow',
          'Forecasting Drivers: Revenue Build, CapEx & Debt Schedules',
          'DCF Valuation Basics: WACC, Terminal Value & Sensitivity Grid'
        ],
        summaries: [
          'Connect Net Income -> Cash Flow -> Cash on Balance Sheet and retained earnings cleanly without hardcoding.',
          'Project Revenue via Price × Units and link Depreciation/CapEx into fixed asset roll-forwards.',
          'Discount 5-year Unlevered Free Cash Flows + Terminal Value at WACC to estimate Enterprise Value.'
        ],
        concepts: [
          'A true financial model is dynamic: change one blue Sales Growth assumption from 12% to 18%, and P&L, Working Capital, Cash Flow, and Valuation all recalculate automatically while Balance Sheet stays balanced.',
          'Color conventions keep large models readable: Blue text for hardcoded inputs, Black for same-sheet formulas, Green for cross-sheet links.',
          'In DCF valuation, Enterprise Value = PV of 5-Year Cash Flows + PV of Terminal Value; subtracting Net Debt yields Equity Value.'
        ],
        whyImportant: 'Top finance recruiters test 3-statement and DCF modeling fluency directly in interviews and case rounds.',
        codeOrFormula: [
          'Ending_PP&E = Beginning_PP&E + CapEx - Depreciation\nEnding_Cash = Beginning_Cash + Net_Change_In_Cash',
          'Unlevered_FCF = EBIT*(1 - Tax_Rate) + Depreciation - CapEx - Increase_in_NWC',
          'Terminal_Value (Gordon Growth) = FCF_Year5 * (1 + g) / (WACC - g)'
        ],
        keyTerms: [
          ['3-Statement Model', 'Integrated Excel workbook linking Income Statement, Balance Sheet, and Cash Flow dynamically.'],
          ['Color Convention', 'Blue = hardcoded input, Black = formula, Green = cross-sheet link.'],
          ['WACC', 'Weighted Average Cost of Capital blending debt and equity return requirements.'],
          ['Terminal Value', 'Estimated business value beyond the explicit 5-year forecast horizon.']
        ],
        branches: [
          ['Model Hygiene', ['Blue/Black/Green Fonts', 'Assumptions Block', 'Balance Check Row = 0']],
          ['Supporting Schedules', ['Revenue Price×Vol', 'PP&E Roll-Forward', 'Working Capital NWC']],
          ['DCF Valuation', ['Unlevered FCF', 'WACC Discounting', 'Terminal Value']],
          ['Sensitivity Analysis', ['WACC vs Growth Grid', 'Base/Bull/Bear Switch', 'Equity Value Bridge']]
        ],
        realLife: [
          'Building a 3-year startup financial projection for a seed-stage pitch deck.',
          'Checking why a Balance Sheet goes out of balance by ₹12,000 when Depreciation wasn’t added back in Cash Flow.',
          'Testing how a 1% WACC increase changes a company’s estimated share valuation.'
        ],
        mistakes: [
          'Leaving Balance Sheet out of balance by manually plugging Cash instead of linking Cash Flow.',
          'Setting perpetual Terminal Growth rate (g) higher than GDP/WACC (mathematically impossible!).'
        ],
        practicalGoals: [
          'Build a linked 3-year mini 3-Statement model in Excel with an active Balance Sheet Check = 0.',
          'Compute Unlevered Free Cash Flow across Years 1–5 from EBIT, Tax, D&A, CapEx, and NWC.',
          'Calculate Enterprise Value & Equity Value using Gordon Growth Terminal Value and a 2-variable WACC vs g table.'
        ],
        expectedOutputs: [
          'Dynamic 3-statement Excel workbook showing Balance Check = ₹0 in every forecast year.',
          'Clean 5-year Unlevered FCF projection table.',
          'DCF Valuation summary with WACC vs Perpetual Growth sensitivity matrix.'
        ],
        quizzes: [
          {
            q: 'In standard financial modeling color coding, what color represents hardcoded assumption inputs?',
            opts: ['Red', 'Blue', 'Green', 'Purple'],
            ans: 'B',
            exp: 'Blue = hardcoded input, Black = formula on same sheet, Green = cross-sheet link.',
            hint: 'Blue inputs, black formulas.'
          },
          {
            q: 'Why is Depreciation ADDED BACK to Net Income in Operating Cash Flow?',
            opts: ['Bank deposits cash for depreciation', 'Depreciation reduced profit on paper without any cash leaving the bank', 'Increases tax payable', 'Increases inventory'],
            ans: 'B',
            exp: 'Depreciation is a non-cash accounting charge that must be added back to reach real cash flow.',
            hint: 'Non-cash expense.'
          },
          {
            q: 'In Gordon Growth Terminal Value = FCF5*(1+g)/(WACC−g), what MUST always be true?',
            opts: ['g > WACC', 'WACC > g (perpetual growth cannot exceed discount rate)', 'WACC = 0', 'g = 50%'],
            ans: 'B',
            exp: 'If g >= WACC, denominator turns zero or negative—producing nonsensical infinite/negative valuation.',
            hint: 'Denominator must stay positive.'
          },
          {
            q: 'How do you move from DCF Enterprise Value to Equity Value?',
            opts: ['Multiply by tax rate', 'Subtract Total Debt and add Cash (subtract Net Debt)', 'Add Revenue', 'Divide by CapEx'],
            ans: 'B',
            exp: 'Enterprise Value belongs to debt + equity holders; subtracting Net Debt leaves Equity Value.',
            hint: 'EV − Debt + Cash.'
          },
          {
            q: 'What does a Balance Sheet Check row (= Assets − (Liabilities + Equity)) validate?',
            opts: ['Sales grew', 'Every link across Income Statement, Cash Flow, and Balance Sheet ties accurately (= 0)', 'Zero taxes owed', 'High ROE'],
            ans: 'B',
            exp: 'A non-zero check immediately alerts you to a broken link in your model.',
            hint: 'Must equal zero across all years.'
          },
          {
            q: 'If Inventory rises from ₹50L to ₹70L during the year, what is the Working Capital cash impact?',
            opts: ['+₹20L cash inflow', '−₹20L cash outflow (cash spent buying extra stock)', 'Zero impact', '+₹70L profit'],
            ans: 'B',
            exp: 'An increase in an operating current asset consumes cash.',
            hint: 'Buying more stock ties up cash.'
          },
          {
            q: 'What is Ending Net PP&E equal to?',
            opts: ['Beginning PP&E + CapEx − Depreciation', 'Beginning PP&E − CapEx', 'Sales − COGS', 'Cash + Debt'],
            ans: 'A',
            exp: 'Capital additions increase fixed assets; depreciation reduces carrying book value.',
            hint: 'PP&E roll-forward equation.'
          },
          {
            q: 'Why build Scenario Switches (Base / Bull / Bear) into a financial model?',
            opts: ['Decorate tabs', 'Test best and downside business outcomes rapidly with one dropdown change', 'Hide formulas', 'Skip DCF'],
            ans: 'B',
            exp: 'Investors expect downside stress tests alongside Base Case forecasts.',
            hint: 'Stress-testing assumptions.'
          },
          {
            q: 'Why does Terminal Value often make up 60–75% of a young firm’s DCF value?',
            opts: ['Excel bug', 'Most value of a continuing business lies in cash flows earned beyond Year 5', 'Years 1–5 are ignored', 'Taxes stop at Year 5'],
            ans: 'B',
            exp: 'Healthy firms operate indefinitely beyond the 5-year explicit projection window.',
            hint: 'Value beyond explicit forecast.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s5_supply_chain',
        title: 'Supply Chain & Inventory Analytics',
        category: 'Career & Operations',
        description: 'Optimize EOQ (Economic Order Quantity), ABC-XYZ inventory segmentation, vendor lead-time variance & warehouse KPIs.',
        iconName: 'Layers',
        tools: ['Excel Supply Chain Sheet'],
        whereUsed: ['FMCG Supply Chain', 'Manufacturing Ops', 'E-Commerce Fulfillment', 'Procurement'],
        englishChannel: 'MITx Supply Chain / Supply Chain Secrets',
        hindiChannel: 'SkillCourse / Operations Management Hindi',
        searchTopic: 'Supply Chain Analytics EOQ ABC Inventory Excel Tutorial',
        lessonIds: ['bba_s5_sc1', 'bba_s5_sc2', 'bba_s5_sc3'],
        lessonTitles: [
          'ABC-XYZ Inventory Classification & Pareto Value Analysis',
          'EOQ (Economic Order Quantity) & Safety Stock Variability Math',
          'Supplier Scorecarding, Fill Rates & Logistics Cost Optimization'
        ],
        summaries: [
          'Rank SKUs by annual consumption value (ABC) and demand predictability (XYZ) to tailor stock policies.',
          'Balance ordering cost vs holding cost via EOQ and buffer demand swings statistically.',
          'Track OTIF (On-Time In-Full), Fill Rate %, and Vendor Lead Time drift across suppliers.'
        ],
        concepts: [
          'Treating ₹5 paperclips with the same tight safety audit as ₹80,000 critical motors wastes manager time—ABC segmentation concentrates effort on high-value Class A SKUs.',
          'Ordering tiny batches every day spikes freight/admin cost; ordering giant batches once a year spikes warehouse rent and expiry—EOQ finds the minimum total-cost sweet spot.',
          'OTIF (On-Time In-Full) measures true supplier reliability far better than tracking delivery speed alone.'
        ],
        whyImportant: 'Operations, procurement, and supply chain roles at Amazon, Flipkart, FMCG, and manufacturing firms test EOQ and ABC/OTIF.',
        codeOrFormula: [
          'EOQ = SQRT((2 * Annual_Demand * Ordering_Cost_Per_PO) / Annual_Holding_Cost_Per_Unit)',
          'ABC Pareto:\nCumulative_Value_% <= 80% -> Class A | 80–95% -> Class B | >95% -> Class C',
          'OTIF % = (Orders_Delivered_OnTime_AND_Complete / Total_POs) * 100'
        ],
        keyTerms: [
          ['ABC Analysis', 'Pareto ranking splitting inventory into high-value A (80% value), medium B, and low-value C SKUs.'],
          ['EOQ', 'Optimal purchase order quantity minimizing sum of ordering + warehouse holding costs.'],
          ['OTIF (On-Time In-Full)', 'Gold-standard supplier KPI checking both punctuality and full ordered quantity delivery.'],
          ['Bullwhip Effect', 'Small retail demand ripples amplifying into wild factory over-ordering upstream.']
        ],
        branches: [
          ['Segmentation', ['Pareto Value Rank', 'ABC Value Tiers', 'XYZ Demand Volatility']],
          ['Order Sizing', ['Ordering vs Holding Cost', 'EOQ Formula', 'EOQ Trade-Off Curve']],
          ['Supplier Ops', ['OTIF Measurement', 'Lead-Time Drift', 'Defect PPM']],
          ['Network Flow', ['Bullwhip Prevention', 'Fill Rate KPI', 'Freight Per Unit']]
        ],
        realLife: [
          'Classifying 120 pharmacy SKUs via ABC to place automated daily cycle counts on top 18 Class-A medicines.',
          'Using EOQ to cut annual warehouse carrying + ordering expenses by 14% on packaging cartons.',
          'Dropping a cheap vendor whose 68% OTIF caused recurring factory line stoppages.'
        ],
        mistakes: [
          'Picking the lowest unit-price supplier while ignoring 30% late/short deliveries (poor OTIF).',
          'Ignoring inventory holding cost (capital interest, rent, damage, expiry) when bulk-buying discounts.'
        ],
        practicalGoals: [
          'Classify a 12-SKU product list into A / B / C tiers using Excel cumulative revenue %.',
          'Build an Excel EOQ & Annual Total Cost calculator testing 5 candidate order batch sizes.',
          'Score 3 raw-material suppliers on Unit Cost, OTIF %, and Lead-Time Consistency.'
        ],
        expectedOutputs: [
          'Sorted Pareto ABC inventory table with Class A/B/C labels.',
          'EOQ calculator demonstrating minimum total cost at EOQ.',
          'Weighted Supplier Scorecard selecting top procurement partner.'
        ],
        quizzes: [
          {
            q: 'In ABC inventory analysis, which class typically holds ~15–20% of SKUs yet represents ~75–80% of annual consumption value?',
            opts: ['Class C', 'Class A', 'Class Z', 'Dead Stock'],
            ans: 'B',
            exp: 'Pareto 80/20 concentrates top revenue/cost impact in Class A items.',
            hint: 'Highest-impact tier.'
          },
          {
            q: 'What two competing costs does EOQ (Economic Order Quantity) balance to minimize total inventory expense?',
            opts: ['Rent and Advertising', 'Fixed Ordering/Setup Cost vs Annual Holding/Carrying Cost', 'Salary and GST', 'Shipping and Discounts'],
            ans: 'B',
            exp: 'Ordering more often raises PO/delivery costs; holding larger batches raises storage/capital costs.',
            hint: 'Order frequency vs storage cost.'
          },
          {
            q: 'If Annual Demand = 2,000 units, Order Cost = ₹400, Holding Cost = ₹16/unit/yr, what is EOQ?',
            opts: ['100 units', '316 units (~√100,000)', '500 units', '50 units'],
            ans: 'B',
            exp: 'SQRT((2 × 2000 × 400) / 16) = SQRT(100,000) ≈ 316 units.',
            hint: '√(2DS/H).'
          },
          {
            q: 'What does OTIF measure on incoming vendor shipments?',
            opts: ['Overtime in factory', 'Percentage arriving BOTH on the promised date AND with complete quantity', 'Only freight price', 'Warehouse area'],
            ans: 'B',
            exp: 'On-Time In-Full ensures neither delays nor partial-quantity shortages disrupt production.',
            hint: 'Punctuality + completeness.'
          },
          {
            q: 'What is the "Bullwhip Effect" in supply chains?',
            opts: ['Faster trucks', 'Small consumer demand shifts triggering exaggerated order swings upstream at distributors/factories', 'Lower stockouts', 'Zero lead time'],
            ans: 'B',
            exp: 'Lack of shared point-of-sale visibility amplifies safety-buffer panic orders up the chain.',
            hint: 'Amplified upstream demand swings.'
          },
          {
            q: 'Under ABC-XYZ, what characterizes an "AX" SKU?',
            opts: ['Low value, chaotic demand', 'High annual value with steady, predictable demand', 'Obsolete scrap', 'Zero inventory'],
            ans: 'B',
            exp: 'A = high value, X = low demand variance (ideal for lean automated replenishment).',
            hint: 'High value + stable demand.'
          },
          {
            q: 'If a vendor offers a 5% bulk discount for buying 12 months of perishable stock at once, what hidden risk could wipe out savings?',
            opts: ['Faster turnover', 'Spoilage/expiry, high warehouse holding cost, and locked-up cash', 'Better OTIF', 'Lower GST'],
            ans: 'B',
            exp: 'Spoilage, storage fees, and tied-up cash easily exceed a 5% bulk discount on perishables.',
            hint: 'Spoilage, holding cost, and cash lockup.'
          },
          {
            q: 'Which KPI tracks % of customer orders fulfilled immediately from available warehouse stock?',
            opts: ['Fill Rate %', 'Debt Ratio', 'Click Rate', 'Attrition %'],
            ans: 'A',
            exp: 'Fill Rate measures immediate stock availability against incoming demand.',
            hint: 'Fulfilled from on-hand stock.'
          },
          {
            q: 'Why monitor Supplier Lead-Time Variance alongside average lead time?',
            opts: ['Average 5 days could mean 2 days or 14 days, requiring huge Safety Stock buffers', 'Doesn’t matter', 'Lowers holding cost', 'Fixes prices'],
            ans: 'A',
            exp: 'Unpredictable delivery variance drives stockout risk far more than a steady 6-day lead time.',
            hint: 'Consistency vs erratic delays.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s5_hr_analytics',
        title: 'HR People Analytics & Workforce Metrics',
        category: 'Business Analytics',
        description: 'Measure Employee Attrition, Recruiting Funnel Time-to-Hire, Cost-per-Hire, eNPS & HR Headcount Scorecards.',
        iconName: 'Users',
        tools: ['Excel HR Dashboard', 'Power BI'],
        whereUsed: ['Talent Acquisition', 'HR Business Partnering', 'People Operations'],
        englishChannel: 'AIHR (Academy to Innovate HR) / Alex The Analyst',
        hindiChannel: 'Codebasics / HR Analytics Hindi',
        searchTopic: 'HR Analytics Attrition Rate Time to Hire Excel Dashboard',
        lessonIds: ['bba_s5_hr1', 'bba_s5_hr2', 'bba_s5_hr3'],
        lessonTitles: [
          'Workforce Attrition Math: Voluntary vs Involuntary & Regrettable Loss',
          'Recruitment Funnel Analytics: Time-to-Hire, Offer Acceptance & Cost',
          'Engagement (eNPS), Diversity Ratios & HR Executive Scorecards'
        ],
        summaries: [
          'Calculate annualized Attrition %, separate early 90-day onboarding churn from tenured exits, and quantify replacement cost.',
          'Track Applicant -> Screened -> Interviewed -> Offer -> Joined conversion bottlenecks and Cost-per-Hire.',
          'Compute Employee Net Promoter Score (eNPS) and build an Excel/BI HR KPI dashboard.'
        ],
        concepts: [
          'Raw 18% company attrition hides critical nuance: losing top-rated performers within 6 months signals broken onboarding or bad manager fit.',
          'Recruiting behaves like a sales funnel: high Offers Extended with low Offer Acceptance % points to slow offer rollout or uncompetitive compensation.',
          'Quantifying turnover cost (recruiter fees + ramp-up productivity loss) turns HR recommendations into hard financial business cases.'
        ],
        whyImportant: 'Modern HR teams rely heavily on People Analytics to retain top talent and justify L&D budgets to the CFO.',
        codeOrFormula: [
          'Monthly_Attrition % = (Exits_During_Month / Avg_Headcount) * 100\nAnnualized_Rate ≈ Monthly_Rate * 12',
          'Offer_Acceptance % = (Offers_Accepted / Total_Offers_Made) * 100\nCost_Per_Hire = (Internal + External Recruiting Costs) / Total_Hires',
          'eNPS = %_Promoters (9–10) - %_Detractors (0–6)'
        ],
        keyTerms: [
          ['Regrettable Attrition', 'Voluntary departure of high-performing or hard-to-replace talent.'],
          ['Time-to-Hire', 'Days elapsed from candidate application/job posting to signed offer acceptance.'],
          ['Offer Acceptance Rate', 'Share of extended job offers accepted—key indicator of employer brand & pay competitiveness.'],
          ['eNPS', 'Employee Net Promoter Score (% Promoters minus % Detractors on workplace recommendation).']
        ],
        branches: [
          ['Retention & Turnover', ['Voluntary vs Involuntary', '90-Day Infant Churn', 'Turnover Cost ₹']],
          ['Hiring Funnel', ['Stage Conversion %', 'Time-to-Fill vs Hire', 'Source Quality']],
          ['Culture & Survey', ['eNPS Scoring', 'Pay Equity Ratios', 'Training ROI']],
          ['HR Dashboards', ['Dept Heatmap', 'Manager Span', 'Diversity Metrics']]
        ],
        realLife: [
          'Discovering Sales department has 38% 90-day attrition traced to rushed onboarding training.',
          'Cutting Time-to-Hire from 48 days to 24 days after spotting a 16-day scheduling lag at Technical Round 2.',
          'Calculating eNPS = +32 across 200 staff before and after hybrid work policy rollout.'
        ],
        mistakes: [
          'Lumping involuntary performance terminations and voluntary high-performer resignations into one blind number.',
          'Hiring fast without tracking 6-month new-hire retention quality.'
        ],
        practicalGoals: [
          'Compute Department Attrition %, Regrettable Loss %, and estimated Replacement Cost across 4 teams in Excel.',
          'Analyze a 5-stage Recruiting Funnel to pinpoint the biggest candidate drop-off stage and compute Offer Acceptance %.',
          'Calculate eNPS from 20 sample 0–10 survey scores using COUNTIFS formulas.'
        ],
        expectedOutputs: [
          'Department Turnover Risk table identifying highest-cost attrition hotspot.',
          'Recruiting Funnel conversion chart + bottleneck recommendation.',
          'Dynamic eNPS formula breakdown (% Promoters, Passives, Detractors).'
        ],
        quizzes: [
          {
            q: 'A 100-person team has 60 Promoters (score 9–10), 25 Passives (7–8), and 15 Detractors (0–6). What is eNPS?',
            opts: ['+75', '+45', '+35', '+60'],
            ans: 'B',
            exp: 'eNPS = % Promoters (60%) − % Detractors (15%) = +45.',
            hint: 'Passives are ignored in subtracting Detractors from Promoters.'
          },
          {
            q: 'Why distinguish "Regrettable Attrition" from total turnover?',
            opts: ['Only counts interns', 'Separates unwanted loss of strong performers from planned/performance exits', 'Hides resignations', 'Lowers payroll'],
            ans: 'B',
            exp: 'Losing top talent hurts business outcomes far more than managed exits.',
            hint: 'Focus on top-performer retention.'
          },
          {
            q: 'If 40 job offers were extended and 26 candidates joined, what is Offer Acceptance Rate?',
            opts: ['52%', '65%', '75%', '40%'],
            ans: 'B',
            exp: '26 / 40 = 65%.',
            hint: 'Accepted ÷ Extended.'
          },
          {
            q: 'A spike in resignations strictly among employees with < 90 days tenure usually signals:',
            opts: ['Retirement wave', 'Mismatch between job preview/expectations and onboarding support', 'Pension change', 'Over-promotion'],
            ans: 'B',
            exp: 'Early infant churn points directly to hiring alignment or onboarding failure.',
            hint: 'First-90-day onboarding gap.'
          },
          {
            q: 'Which formula computes Cost-per-Hire?',
            opts: ['Total Salaries / Employees', '(Internal Recruiting Costs + External Agency/Ad Costs) / Total Hires', 'Revenue / HR Staff', 'Offers / Days'],
            ans: 'B',
            exp: 'Sums internal + external hiring expenses divided by successful hires.',
            hint: 'Total hiring spend ÷ hires.'
          },
          {
            q: 'If Engineering Time-to-Hire stretches to 75 days due to slow interview feedback, what typically drops?',
            opts: ['Offer Acceptance Rate (top candidates accept faster rival offers)', 'Salary budget', 'Attrition', 'Training hours'],
            ans: 'A',
            exp: 'Strong candidates get snapped up by faster-moving employers.',
            hint: 'Speed wins top candidates.'
          },
          {
            q: 'Starting headcount = 190, Ending headcount = 210, Voluntary Exits = 20 in the year. Annual Attrition using Avg Headcount (200) is:',
            opts: ['5%', '10%', '15%', '20%'],
            ans: 'B',
            exp: '20 / ((190 + 210)/2) = 20 / 200 = 10%.',
            hint: 'Divide exits by average headcount.'
          },
          {
            q: 'Why pair Recruiting Source tracking (Referrals vs Job Boards) with 1-year retention?',
            opts: ['To find which channel yields hires who stay AND perform well—not just cheap clicks', 'To delete LinkedIn', 'To reduce eNPS', 'Legal mandate'],
            ans: 'A',
            exp: 'Quality-of-Hire beats raw applicant volume.',
            hint: 'Long-term hire quality by source.'
          },
          {
            q: 'Which Excel function safely counts scores >= 9 for eNPS Promoters?',
            opts: ['=COUNTIF(Scores, ">=9")', '=SUMIF(Scores, ">=9")', '=AVERAGE(Scores)', '=VLOOKUP(9, Scores, 1)'],
            ans: 'A',
            exp: 'COUNTIF counts rows meeting numeric score criteria.',
            hint: 'Conditional counting.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 6,
    semesterLabel: 'Semester 6',
    subtitle: 'Operations Capstone (Restored), Strategy, Project Management, Pitch Decks, Case Solving & Placement Launch',
    modules: [
      buildCompactCourse({
        id: 'deg_bbacom_y3_ops',
        title: 'Data Entry, Operations & Portfolio Prep',
        category: 'Career & Operations',
        description: 'Restored Year 3 course expanded: high-accuracy data workflows, portfolio showcase assembly, ATS resume & interview prep.',
        iconName: 'Award',
        tools: ['Excel / LinkedIn / GitHub / Google Drive Portfolio'],
        whereUsed: ['Operations Analyst Roles', 'Campus Placements', 'Corporate Onboarding'],
        englishChannel: 'Jeff Su / Austin Belcak',
        hindiChannel: 'Ankur Warikoo / Nishant Chahar',
        searchTopic: 'Business Analyst Resume Portfolio ATS Interview Prep',
        lessonIds: ['deg_bbacom_y3_op1', 'deg_bbacom_y3_op2', 'deg_bbacom_y3_op3'],
        lessonTitles: [
          'Operational Data Accuracy, QA Audits & Process SOPs',
          'Building a High-Impact Business & Analytics Portfolio Showcase',
          'ATS-Friendly Resume Writing, LinkedIn Optimization & HR/Tech Interviews'
        ],
        summaries: [
          'Design double-check QA gates, keyboard shortcuts, and validation rules that hit 99.8% operational data accuracy.',
          'Package 3 BBA projects (Excel model, Power BI/Tableau dashboard, SQL case) into clickable 1-page case studies.',
          'Write impact-quantified XYZ resume bullets ("Reduced X by Y% using Z") and answer behavioral STAR questions.'
        ],
        concepts: [
          'Recruiters spend 7 seconds scanning a fresher resume. Replacing "Good at Excel" with "Built automated XLOOKUP + Pivot sales tracker saving 4 hrs/week" earns interviews.',
          'Show, don’t just tell: hosting clean screenshots + 3-bullet problem/insight notes of your Semester 1–5 projects beats generic certificates.',
          'STAR (Situation, Task, Action, Result) keeps behavioral interview answers crisp, specific, and results-focused.'
        ],
        whyImportant: 'Turns 3 years of coursework into job offers during final-semester campus placements and off-campus drives.',
        codeOrFormula: [
          'Google XYZ Resume Formula:\nAccomplished [X] as measured by [Y], by doing [Z]',
          'Portfolio Case Template:\n1. Business Problem | 2. Tools Used | 3. Key Insight / Dashboard Screenshot | 4. Business Impact',
          'STAR Interview Answer:\nSituation (15s) -> Task (10s) -> Action (60s) -> Quantified Result (15s)'
        ],
        keyTerms: [
          ['ATS (Applicant Tracking System)', 'Software parsing resumes for clean text, standard headings, and role keywords.'],
          ['XYZ Bullet Formula', 'Quantifies accomplishment, measurable metric, and exact tool/action used.'],
          ['STAR Method', 'Behavioral interview structure: Situation, Task, Action, Result.'],
          ['Portfolio Proof', 'Tangible project links/PDFs proving you can actually execute Excel, BI, SQL, or Tally tasks.']
        ],
        branches: [
          ['Ops Precision', ['Validation Rules', 'QA Checklists', 'Shortcut Speed']],
          ['Portfolio Craft', ['3 Flagship Projects', 'Problem -> Insight', 'Visual Previews']],
          ['Resume & LinkedIn', ['Single-Page ATS Layout', 'XYZ Impact Bullets', 'Headline Keywords']],
          ['Interview Prep', ['STAR Stories', 'Role Walkthroughs', 'Smart Questions to Ask']]
        ],
        realLife: [
          'Turning your Semester 3 Power BI dashboard and Semester 1 Excel budget into a clean Notion/Drive portfolio link.',
          'Rewriting "Did finance internship" into "Reconciled 180+ GST vendor invoices in Tally/Excel, flagging ₹42k ITC mismatches".',
          'Practicing a 90-second STAR story explaining how you resolved a team deadline crunch.'
        ],
        mistakes: [
          'Using multi-column graphic Canva templates with skill star-bars that break ATS resume parsers.',
          'Listing 15 buzzword skills without a single project proving you used them.'
        ],
        practicalGoals: [
          'Create a 1-page Project Case Study PDF summarizing your best Semester 1–5 dashboard or financial model.',
          'Rewrite 4 resume experience/project bullets using Google’s Accomplished-X-Measured-Y-By-Z formula.',
          'Draft and time two 90-second STAR interview stories covering Problem Solving and Teamwork.'
        ],
        expectedOutputs: [
          'Polished 1-page Portfolio Showcase sheet/PDF with screenshot + quantified insight.',
          'ATS-clean 1-page resume bullets passing keyword clarity check.',
          'Two structured STAR interview scripts ready for mock interviews.'
        ],
        quizzes: [
          {
            q: 'Which resume bullet follows the high-impact XYZ formula best?',
            opts: ['Good team player and Excel expert', 'Built an Excel Pivot & XLOOKUP sales tracker across 4,000 rows, cutting weekly reporting time by 45%', 'Worked on Microsoft Office', 'Learned Power BI in college'],
            ans: 'B',
            exp: 'Specifies exact output (X), measurable improvement (45%), and tools/actions (Y, Z).',
            hint: 'Includes specific tool + quantified result.'
          },
          {
            q: 'Why avoid heavy two-column graphics and rating bars (★★★★☆) on fresher resumes?',
            opts: ['Too colorful', 'ATS text parsers scramble multi-column layouts and cannot read star ratings', 'Recruiters hate white space', 'Too short'],
            ans: 'B',
            exp: 'Clean single-column text resumes parse reliably in corporate Applicant Tracking Systems.',
            hint: 'ATS readability.'
          },
          {
            q: 'In the STAR interview framework, which section should take the MOST speaking time (~60%)?',
            opts: ['Situation', 'Action (what YOU specifically did and decided)', 'Greetings', 'Salary discussion'],
            ans: 'B',
            exp: 'Interviewers hire based on YOUR specific actions, analysis, and ownership.',
            hint: 'Focus on your personal contribution.'
          },
          {
            q: 'What turns an ordinary classroom assignment into a recruiter-ready Portfolio Project?',
            opts: ['Saving it as Untitled.xlsx', 'Framing Business Question + Methodology + Screenshot + Actionable Insight in 1 clean page', 'Hiding numbers', 'Adding 10 memes'],
            ans: 'B',
            exp: 'Context and business insight demonstrate real workplace readiness.',
            hint: 'Problem -> Insight -> Outcome.'
          },
          {
            q: 'When asked "Tell me about a time a project failed or slipped", what shows maturity?',
            opts: ['Blaming teammates completely', 'Owning your part honestly, explaining the fix applied, and sharing what system prevented repeats', 'Claiming you never make mistakes', 'Changing topic'],
            ans: 'B',
            exp: 'Accountability and learning mindset signal high emotional intelligence.',
            hint: 'Ownership + learning.'
          },
          {
            q: 'How should your LinkedIn Headline be written as a graduating BBA student?',
            opts: ['Student at XYZ College', 'BBA Final Year | Excel, Power BI, SQL & Financial Analysis | Seeking Business/Finance Analyst Roles', 'Looking for job', 'Unemployed'],
            ans: 'B',
            exp: 'Keyword-rich headlines appear in recruiter LinkedIn searches.',
            hint: 'Include target role + core tools.'
          },
          {
            q: 'What is a smart question to ask the interviewer at the end of a round?',
            opts: ['When is lunch?', 'What key 90-day problem would success in this analyst role solve for your team?', 'What does your company sell?', 'Can I leave early Fridays?'],
            ans: 'B',
            exp: 'Asking about 90-day priorities shows proactive strategic thinking.',
            hint: 'Focus on role impact.'
          },
          {
            q: 'Why apply data-validation rules even in manual operational data-entry sheets?',
            opts: ['Prevents human typos before errors enter downstream BI or accounting ledgers', 'Slows typing only', 'Deletes formulas', 'Hides columns'],
            ans: 'A',
            exp: 'Catching wrong date/code formats at entry saves expensive downstream reconciliation.',
            hint: 'Prevent bad data at source.'
          },
          {
            q: 'How many pages should a fresher BBA undergraduate resume almost always be?',
            opts: ['1 crisp page', '3–4 pages', '5 pages with certificates', 'Half a page blank'],
            ans: 'A',
            exp: 'One clean, tightly edited page respects recruiter scan time.',
            hint: 'Concise single page.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s6_biz_strategy',
        title: 'Business Strategy & Competitive Analysis',
        category: 'Management Strategy',
        description: 'Apply Porter’s Five Forces, Competitive Moats, SWOT-to-TOWS action grids & Pricing Strategy frameworks.',
        iconName: 'Compass',
        tools: ['Strategy Canvas', 'Excel Competitor Matrix'],
        whereUsed: ['Management Consulting', 'Founders Office', 'Product Strategy', 'Corporate Planning'],
        englishChannel: 'Harvard Business Review / Strategyzer',
        hindiChannel: 'Think School / Ankur Warikoo',
        searchTopic: 'Business Strategy Competitive Advantage Porters 5 Forces Case',
        lessonIds: ['bba_s6_bs1', 'bba_s6_bs2', 'bba_s6_bs3'],
        lessonTitles: [
          'Industry Attractiveness (Porter’s Five Forces) & Economic Moats',
          'Actionable SWOT -> TOWS Matrix & Value Proposition Canvas',
          'Strategic Pricing Models, Differentiation & Market Entry Choices'
        ],
        summaries: [
          'Diagnose why some industries stay fiercely profitable while others bleed margin using Five Forces & Moats.',
          'Convert passive SWOT lists into concrete TOWS offensive/defensive initiatives.',
          'Compare Cost Leadership vs Differentiation vs Niche Focus and value-based pricing.'
        ],
        concepts: [
          'Strategy is choosing what NOT to do so your firm dominates a clear competitive position instead of getting stuck in the middle.',
          'A passive SWOT table achieves nothing until paired via TOWS: how do we use Strength S2 to capture Opportunity O1?',
          'Sustainable Moats (Switching Costs, Network Effects, Brand Trust, Scale Economics) defend profit margins against copycats.'
        ],
        whyImportant: 'Helps BBA graduates think like business owners and strategy consultants rather than narrow task executors.',
        codeOrFormula: [
          'Economic Moat Check:\nNetwork Effects | High Switching Costs | Scale Cost Advantage | Brand/Regulatory License',
          'TOWS Action Pairing:\nMaxi-Maxi (S+O: Offensive Growth) | Mini-Maxi (W+O: Fix Gaps) | Maxi-Mini (S+T: Defend)',
          'Value-Based Price Ceiling = Next_Best_Alternative_Price + Verified_Differentiation_Value'
        ],
        keyTerms: [
          ['Competitive Moat', 'Structural advantage shielding company profits from competitor imitation.'],
          ['TOWS Matrix', 'Action framework pairing internal Strengths/Weaknesses with external Opportunities/Threats.'],
          ['Switching Cost', 'Time, data, or contract friction keeping customers loyal rather than hopping to rivals.'],
          ['Value-Based Pricing', 'Pricing anchored to customer value delivered rather than raw cost + fixed markup.']
        ],
        branches: [
          ['Industry Analysis', ['Supplier & Buyer Power', 'New Entrant Barriers', 'Rivalry Intensity']],
          ['Moats & Advantage', ['Network Effects', 'Switching Costs', 'Scale Economics']],
          ['Strategic Choices', ['TOWS Action Plan', 'Generic Strategies', 'What NOT to Do']],
          ['Pricing Strategy', ['Cost-Plus Trap', 'Value-Based Tiers', 'Freemium / Bundles']]
        ],
        realLife: [
          'Explaining why Tally Prime retains SME loyalty through CA ecosystem network effects and switching costs.',
          'Using TOWS to decide whether a regional bakery chain should launch B2B café supply before opening a new city.',
          'Pricing SaaS tiers Good / Better / Best around business value rather than server cost.'
        ],
        mistakes: [
          'Writing vague SWOT bullets like "Strength: Good team" without measurable evidence.',
          'Competing purely on lowest price without having a genuine structural cost advantage.'
        ],
        practicalGoals: [
          'Score an Indian industry (Quick Commerce or Budget Airlines) across all 5 of Porter’s Forces.',
          'Convert a 4-quadrant SWOT into 4 concrete TOWS strategic initiatives for a local business.',
          'Design a 3-tier Good/Better/Best pricing table grounded in customer value.'
        ],
        expectedOutputs: [
          'Five Forces industry profitability assessment.',
          'Actionable TOWS strategy grid with clear initiatives.',
          '3-tier pricing architecture explaining differentiation drivers.'
        ],
        quizzes: [
          {
            q: 'Which Competitive Moat makes platforms like WhatsApp or UPI stronger every time a new user joins?',
            opts: ['Depreciation', 'Network Effects', 'Inventory turnover', 'Fixed rent'],
            ans: 'B',
            exp: 'Network effects increase product utility for everyone as participant count grows.',
            hint: 'Value grows with user network size.'
          },
          {
            q: 'What does a TOWS matrix add that a basic SWOT list often misses?',
            opts: ['Colors', 'Concrete strategic actions pairing internal factors with external market realities', 'Balance sheet totals', 'Payroll tax'],
            ans: 'B',
            exp: 'TOWS turns passive lists into S-O, W-O, S-T, and W-T action plans.',
            hint: 'Pairs Strengths/Weaknesses with Opportunities/Threats.'
          },
          {
            q: 'Under Porter’s Five Forces, why do airlines struggle with low margins despite huge demand?',
            opts: ['Zero customers', 'Intense rivalry, high buyer price sensitivity, low switching costs, and concentrated aircraft/fuel suppliers', 'No airplanes', 'Zero marketing'],
            ans: 'B',
            exp: 'All five industry forces squeeze airline profitability simultaneously.',
            hint: 'Industry structure squeezes margins.'
          },
          {
            q: 'What is "Value-Based Pricing"?',
            opts: ['Cost + 10% markup blindly', 'Setting price based on measurable economic benefit delivered to the customer', 'Lowest price on market', 'Random discounting'],
            ans: 'B',
            exp: 'Anchoring price to customer ROI captures fair margin for superior products.',
            hint: 'Price tied to buyer value.'
          },
          {
            q: 'When customers hesitate to leave an accounting software because retraining 20 staff takes months, that moat is:',
            opts: ['Cost-plus', 'High Switching Costs', 'Inventory FIFO', 'Price skimming'],
            ans: 'B',
            exp: 'Switching friction protects recurring customer retention.',
            hint: 'Pain of changing vendors.'
          },
          {
            q: 'What happens when a firm tries to be simultaneously the cheapest AND most premium luxury option without focus?',
            opts: ['Guaranteed monopoly', 'Gets "stuck in the middle" with blurred positioning and squeezed margins', 'Wins both markets easily', 'Eliminates competition'],
            ans: 'B',
            exp: 'Porter warns against muddled strategy lacking clear operational trade-offs.',
            hint: 'Stuck in the middle.'
          },
          {
            q: 'Which TOWS quadrant matches Internal Weakness + External Opportunity?',
            opts: ['Maxi-Maxi', 'Mini-Maxi (fix internal capability gap to seize an emerging market opportunity)', 'Maxi-Mini', 'Quit Market'],
            ans: 'B',
            exp: 'W-O (Mini-Maxi) overcomes internal gaps—for example partnering with a tech vendor to catch digital demand.',
            hint: 'Minimize weakness, maximize opportunity.'
          },
          {
            q: 'Why must strategy define "What NOT to do"?',
            opts: ['Saves paper', 'Concentrates limited capital and talent on winning specific profitable segments', 'Avoids customers', 'Hides budgets'],
            ans: 'B',
            exp: 'Focus prevents spreading finite resources thinly across distractions.',
            hint: 'Resource concentration & trade-offs.'
          },
          {
            q: 'Which of Porter’s generic strategies relies on operational scale and tight waste control to profitably beat rivals on price?',
            opts: ['Cost Leadership', 'Niche Luxury', 'Freemium', 'Zero-Based Tax'],
            ans: 'A',
            exp: 'Cost Leaders build structural efficiency enabling low prices at healthy profit.',
            hint: 'Lowest-cost structure.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s6_project_mgmt',
        title: 'Project Management Tools (Agile, Kanban & Gantt)',
        category: 'Career & Operations',
        description: 'Deliver projects on time using Work Breakdown Structures (WBS), Gantt Critical Path, Kanban boards & Agile sprints.',
        iconName: 'CheckSquare',
        tools: ['Excel Gantt / Trello / Jira / Notion'],
        whereUsed: ['Product Launch', 'Consulting Engagements', 'Event Management', 'IT-Business Ops'],
        englishChannel: 'Adriana Girdler / Google Career Certificates',
        hindiChannel: 'Simplilearn / WsCube Tech',
        searchTopic: 'Agile Kanban Gantt Chart WBS Project Management Basics',
        lessonIds: ['bba_s6_pm1', 'bba_s6_pm2', 'bba_s6_pm3'],
        lessonTitles: [
          'Scope Definition, WBS & RACI Responsibility Matrices',
          'Gantt Charts, Dependencies & Critical Path Risk Management',
          'Agile Sprints, Kanban WIP Limits & Retrospective Habits'
        ],
        summaries: [
          'Break vague goals into concrete Work Breakdown tasks and clarify Accountable vs Responsible owners via RACI.',
          'Map sequential dependencies on a Gantt timeline and protect Critical Path tasks from delays.',
          'Run weekly Kanban boards (To Do -> Doing -> Review -> Done) with Work-In-Progress caps.'
        ],
        concepts: [
          'Projects fail at the start when nobody knows who owns what. A RACI table forces exactly ONE "A" (Accountable) decision-maker per deliverable.',
          'Critical Path is the longest chain of dependent tasks determining earliest possible finish date—any 1-day slip on the critical path delays launch by 1 day.',
          'Kanban limits Work-In-Progress (WIP) so teams finish started tasks cleanly instead of leaving 15 items 80% done.'
        ],
        whyImportant: 'Every corporate manager coordinates cross-functional launches, campaigns, and audits against tight deadlines.',
        codeOrFormula: [
          'RACI Rule:\nR = Responsible (Does work) | A = Accountable (1 final approver) | C = Consulted | I = Informed',
          'Task Slack / Float = Latest_Start - Earliest_Start\nCritical Path Tasks have Zero Slack (Float = 0)',
          'Kanban Board:\nBacklog -> To Do -> In Progress (Max 3 WIP) -> Review -> Done'
        ],
        keyTerms: [
          ['WBS (Work Breakdown Structure)', 'Hierarchical decomposition of a big deliverable into small, estimable tasks.'],
          ['RACI Matrix', 'Role-clarity grid assigning Responsible, Accountable, Consulted, and Informed per task.'],
          ['Critical Path', 'Longest chain of dependent tasks with zero slack—governs project completion date.'],
          ['Scope Creep', 'Uncontrolled expansion of project requirements without adjusting timeline or budget.']
        ],
        branches: [
          ['Initiation & Scope', ['Project Charter', 'WBS Breakdown', 'RACI Ownership']],
          ['Scheduling', ['Task Dependencies', 'Gantt Timeline', 'Critical Path Buffer']],
          ['Agile & Kanban', ['2-Week Sprints', 'Kanban WIP Limits', 'Daily Standups']],
          ['Control & Close', ['Change Request Log', 'Risk Register', 'Blameless Retro']]
        ],
        realLife: [
          'Managing a 6-week college corporate fest sponsorship & stage launch with zero missed vendor deadlines.',
          'Preventing scope creep when a client keeps adding "just one extra report" mid-sprint.',
          'Spotting that waiting on Legal Approval sits on the Critical Path 10 days before product launch.'
        ],
        mistakes: [
          'Assigning 4 people as "Accountable" in RACI (when everyone owns it, nobody owns it).',
          'Starting every task simultaneously with no WIP limit, causing chronic multitasking bottlenecks.'
        ],
        practicalGoals: [
          'Create a 10-task WBS + RACI matrix for launching an e-commerce seasonal campaign.',
          'Build a clean 6-week Excel Gantt bar schedule highlighting Critical Path dependencies.',
          'Set up a 4-column Kanban task board with explicit WIP limits and Risk Register entries.'
        ],
        expectedOutputs: [
          'Clean WBS + RACI table with strictly one "A" per row.',
          'Color-coded Excel Gantt timeline identifying Critical Path tasks.',
          'Kanban board + top-3 Risk Mitigation plan.'
        ],
        quizzes: [
          {
            q: 'In a RACI matrix, how many people should hold "A" (Accountable) for any single deliverable row?',
            opts: ['Zero', 'Strictly one single person with final decision sign-off', 'Everyone on the team', 'Only external clients'],
            ans: 'B',
            exp: 'One Accountable owner prevents diffused responsibility.',
            hint: 'Single final decision owner.'
          },
          {
            q: 'What happens if a task on the Critical Path slips by 3 days?',
            opts: ['Nothing changes', 'The entire project’s minimum completion date slips by 3 days', 'Slack becomes infinite', 'Budget doubles automatically'],
            ans: 'B',
            exp: 'Critical path tasks have zero schedule slack.',
            hint: 'Zero buffer on critical path.'
          },
          {
            q: 'What does limiting Work-In-Progress (WIP) on a Kanban board achieve?',
            opts: ['Forces staff to work slower', 'Stops half-finished multitasking and speeds actual task completion', 'Deletes backlog', 'Eliminates QA review'],
            ans: 'B',
            exp: 'Focuses team energy on finishing items into "Done" before starting new ones.',
            hint: 'Stop starting, start finishing.'
          },
          {
            q: 'What is "Scope Creep"?',
            opts: ['Faster delivery', 'Informal unapproved additions to project work without extra time or budget', 'Deleting tasks', 'Short standups'],
            ans: 'B',
            exp: 'Managing scope requires formal change trade-offs rather than silent additions.',
            hint: 'Uncontrolled requirement growth.'
          },
          {
            q: 'What does a Work Breakdown Structure (WBS) produce?',
            opts: ['Payroll tax', 'Small manageable tasks broken down from major deliverables so time/cost can be estimated', 'SQL schema', 'Brand logo'],
            ans: 'B',
            exp: 'Decomposing deliverables makes realistic scheduling possible.',
            hint: 'Hierarchical task breakdown.'
          },
          {
            q: 'When should a team run an Agile Retrospective?',
            opts: ['Before starting project', 'At the end of a sprint/project to capture what worked and concrete process fixes', 'Only if fired', 'Never'],
            ans: 'B',
            exp: 'Blameless retrospectives drive continuous team improvement.',
            hint: 'Continuous learning review.'
          },
          {
            q: 'Which visual chart shows tasks horizontally across calendar weeks with start/end bars?',
            opts: ['Pie chart', 'Gantt chart', 'Histogram', 'Scatter plot'],
            ans: 'B',
            exp: 'Gantt charts map timelines, overlaps, and dependencies visually.',
            hint: 'Classic horizontal timeline chart.'
          },
          {
            q: 'If Non-Critical Task B has 5 days of Slack/Float and gets delayed 2 days, what happens to final launch?',
            opts: ['Delayed 2 days', 'Still finishes on schedule as long as total delay stays <= 5 days', 'Project cancelled', 'Becomes Critical immediately'],
            ans: 'B',
            exp: 'Schedule slack absorbs minor delays off the critical path.',
            hint: '2 days <= 5 days float.'
          },
          {
            q: 'What belongs in a Project Risk Register?',
            opts: ['Staff birthdays', 'Potential threat, Likelihood × Impact score, Owner, and Mitigation plan', 'Final profits', 'Bank PIN'],
            ans: 'B',
            exp: 'Proactive mitigation prevents predictable problems from becoming emergencies.',
            hint: 'Likelihood, impact, owner, mitigation.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s6_startup_pitch',
        title: 'Startup Pitch Deck & Commercial Feasibility',
        category: 'Entrepreneurship',
        description: 'Build an investor-grade 10-slide Pitch Deck backed by Unit Economics, LTV/CAC & break-even feasibility math.',
        iconName: 'Sparkles',
        tools: ['Google Slides / PowerPoint', 'Excel Unit Economics'],
        whereUsed: ['Entrepreneurship', 'Venture Capital', 'Corporate Innovation', 'B-Plan Competitions'],
        englishChannel: 'Y Combinator / Slidebean',
        hindiChannel: 'Think School / Raj Shamani',
        searchTopic: 'Startup Pitch Deck Unit Economics Break Even Analysis',
        lessonIds: ['bba_s6_sp1', 'bba_s6_sp2', 'bba_s6_sp3'],
        lessonTitles: [
          'The 10-Slide Investor Narrative: Problem, Solution & Why Now',
          'Commercial Feasibility: Contribution Margin & Break-Even Units',
          'Traction Metrics, Ask Slide & Defending Valuation Assumptions'
        ],
        summaries: [
          'Craft sharp Problem, Customer Pain Proof, Product Demo, and "Why Now" tailwinds cleanly.',
          'Compute Contribution Margin per unit and exact monthly Break-Even sales volume in Excel.',
          'Present realistic pilot traction, transparent Ask allocation, and defend unit assumptions cleanly.'
        ],
        concepts: [
          'Investors fund painful real-world problems with clear paying customers—not cool ideas searching for a problem.',
          'Break-Even Units = Fixed Monthly Costs ÷ (Unit Price − Unit Variable Cost). If your café has ₹1,50,000 fixed rent/staff and earns ₹75 contribution margin per coffee, you must sell 2,000 coffees/month just to break even!',
          'Raising ₹25 Lakhs? Specify exact milestones those funds buy (e.g., 12 months runway -> 1,200 paying subscribers).'
        ],
        whyImportant: 'Whether launching a venture, entering college B-plan contests, or pitching internal new-product budgets, feasibility math wins backing.',
        codeOrFormula: [
          'Contribution_Margin_Per_Unit = Unit_Selling_Price - Unit_Variable_Cost\nBreak_Even_Units = Fixed_Costs / Contribution_Margin_Per_Unit',
          'Gross_Burn = Monthly_Cash_Outflow\nRunway_Months = Cash_In_Bank / Net_Monthly_Burn',
          '10-Slide Flow:\n1.Hook 2.Problem 3.Solution 4.Why Now 5.Market(SOM) 6.Business Model 7.Traction 8.Competition 9.Team 10.Ask'
        ],
        keyTerms: [
          ['Contribution Margin', 'Selling price minus direct variable costs per unit—goes toward paying fixed overheads.'],
          ['Break-Even Point', 'Sales volume where Total Revenue equals Total Fixed + Variable Costs (₹0 profit/loss).'],
          ['Cash Runway', 'Months a startup can operate before cash reserves hit zero at current burn rate.'],
          ['Why Now?', 'Market, regulatory, or tech shift making the solution feasible and urgent today.']
        ],
        branches: [
          ['Pitch Storyline', ['Sharp Pain Point', 'Why Now Tailwind', 'Unfair Advantage']],
          ['Unit Economics', ['Variable Cost Build', 'Contribution Margin', 'Break-Even Volume']],
          ['Traction & Moat', ['Pilot Proof / LOIs', '2x2 Competitor Grid', 'Founder Fit']],
          ['The Ask', ['Runway Math', 'Use of Funds %', '18-Mo Milestones']]
        ],
        realLife: [
          'Calculating how many monthly tiffin subscriptions cover kitchen lease + cook salaries.',
          'Replacing "We have zero competitors" with an honest 2x2 differentiation grid.',
          'Showing 15 signed pilot customer interviews on the Traction slide rather than purely hypothetical charts.'
        ],
        mistakes: [
          'Claiming "Even if we get just 1% of India’s 1.4 billion market..." (classic investor red flag!).',
          'Ignoring Customer Acquisition Cost (CAC) in startup financial feasibility.'
        ],
        practicalGoals: [
          'Build an Excel Unit Economics & Break-Even Calculator for a campus/local startup idea.',
          'Draft a crisp 10-slide Pitch Deck outline with Action Titles and verified SOM assumptions.',
          'Calculate monthly Cash Burn and Runway for a ₹20 Lakh seed raise across 12 months.'
        ],
        expectedOutputs: [
          'Break-Even & Contribution Margin model showing exact monthly units needed.',
          'Complete 10-slide Pitch Deck storyboard.',
          'Use-of-Funds & 12-month milestone runway table.'
        ],
        quizzes: [
          {
            q: 'Fixed monthly costs = ₹1,20,000. Price = ₹400/unit, Variable Cost = ₹250/unit. Break-even monthly units:',
            opts: ['300 units', '480 units', '800 units', '1,200 units'],
            ans: 'C',
            exp: 'Contribution Margin = 400 − 250 = ₹150. Break-Even = 1,20,000 / 150 = 800 units.',
            hint: 'Fixed Costs ÷ (Price − Variable Cost).'
          },
          {
            q: 'Startup has ₹18,00,000 in bank, spends ₹4,00,000/month, and collects ₹1,50,000/month cash. Runway is:',
            opts: ['4.5 months', '7.2 months', '12 months', '3 months'],
            ans: 'B',
            exp: 'Net Burn = 4,00,000 − 1,50,000 = ₹2,50,000/mo. Runway = 18,00,000 / 2,50,000 = 7.2 months.',
            hint: 'Cash ÷ Net Monthly Burn.'
          },
          {
            q: 'Why do investors immediately dismiss pitches saying "We have NO competitors"?',
            opts: ['Too humble', 'Suggests either no real customer demand exists or founders failed to research substitutes', 'Too expensive', 'Requires patents'],
            ans: 'B',
            exp: 'Even status quo (Excel, pen-paper, manual agencies) is a competitor buyers currently use.',
            hint: 'Status quo is always a competitor.'
          },
          {
            q: 'Why is the "1% of a massive ₹100,000 Cr market" pitch cliché flawed?',
            opts: ['Lacks any bottom-up customer acquisition plan explaining HOW you win those buyers', 'Percentages are wrong', 'Investors dislike large markets', 'Tax issues'],
            ans: 'A',
            exp: '1% isn’t a go-to-market strategy; bottom-up CAC and channel reach prove feasibility.',
            hint: 'Top-down laziness vs bottom-up execution.'
          },
          {
            q: 'What happens if Unit Variable Cost exceeds Unit Selling Price (Negative Contribution Margin)?',
            opts: ['Scale fixes losses', 'Selling more units loses even MORE money faster', 'Break-even arrives sooner', 'Fixed costs vanish'],
            ans: 'B',
            exp: 'Every extra order deepens losses until unit pricing or variable costs are fixed.',
            hint: 'Cannot make up negative unit margin on volume.'
          },
          {
            q: 'What should the "Ask" slide clearly connect funding rupees to?',
            opts: ['Founder cars', '12–18 month measurable product/revenue milestones and runway', 'Past college grades', 'Office wall paint'],
            ans: 'B',
            exp: 'Investors back clear value-inflection milestones unlocked by their capital.',
            hint: 'Milestones bought by capital.'
          },
          {
            q: 'Which proof validates Problem fit strongest on an early-stage Traction slide?',
            opts: ['AI-generated quote', 'Paid pilot users, LOIs, or repeat retention metrics', '100 likes on logo', 'Friend compliments'],
            ans: 'B',
            exp: 'Paying behavior or committed LOIs prove real willingness to pay.',
            hint: 'Real behavioral commitment.'
          },
          {
            q: 'What does "Why Now?" explain?',
            opts: ['Founder birthday', 'Recent tech, cost, or behavior shifts unlocking this solution today', 'Office address', 'GSTIN'],
            ans: 'B',
            exp: 'Explains timing inflection (e.g., UPI adoption, smartphone penetration, AI API costs dropping).',
            hint: 'Timing catalyst.'
          },
          {
            q: 'In Break-Even analysis, how does reducing Fixed Rent lower risk?',
            opts: ['Reduces required break-even units to become profitable sooner', 'Raises variable cost', 'Lowers revenue', 'Stops marketing'],
            ans: 'A',
            exp: 'Lower fixed overhead shrinks the monthly sales volume required to survive.',
            hint: 'Smaller numerator in break-even formula.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s6_case_solving',
        title: 'Consulting Case Study Solving & Guesstimates',
        category: 'Management Strategy',
        description: 'Crack management consulting interviews: Profitability trees, Market Entry cases & structured Indian Guesstimates.',
        iconName: 'Brain',
        tools: ['Pen & Paper Issue Trees', 'Mental Math'],
        whereUsed: ['Consulting Interviews (Big 4 / MBB)', 'Product & Strategy Roles', 'Founders Office'],
        englishChannel: 'Victor Cheng / Crafting Cases',
        hindiChannel: 'IIM Case Prep / Think School',
        searchTopic: 'Consulting Case Interview Profitability Framework Guesstimates India',
        lessonIds: ['bba_s6_cs1', 'bba_s6_cs2', 'bba_s6_cs3'],
        lessonTitles: [
          'Structured Guesstimates: Top-Down & Bottom-Up Indian Sizing',
          'Profitability & Declining Revenue Case Frameworks',
          'Market Entry, M&A Synthesis & Delivering Crisp Final Recommendations'
        ],
        summaries: [
          'Estimate everyday business volumes ("Daily cups of chai sold in Bengaluru") using clean demographic trees and sanity checks.',
          'Isolate profit drops via Profit = (Price × Volume) − (Fixed + Variable Costs) and ask targeted clarifying questions.',
          'Synthesize market attractiveness, capability fit, and financial payback into a 45-second executive recommendation.'
        ],
        concepts: [
          'Guesstimate interviewers don’t want a memorized exact answer—they test structured segmentation (Income/Age/Urban-Rural), clean round math, and a sanity check at the end.',
          'Always verify whether a profit drop is industry-wide (macro competition) or company-specific (internal cost/quality issue) in your first 2 questions.',
          'End every case with Recommendation First -> 3 Supporting Reasons -> 2 Key Risks & Next Steps.'
        ],
        whyImportant: 'Big 4, boutique consulting, and corporate leadership rotational programs screen BBA candidates directly through guesstimates and mini cases.',
        codeOrFormula: [
          'Profitability Tree:\nProfit = Revenue (Price * Volume) - Cost (Fixed + Units * Unit_Var_Cost)',
          'India Population Anchor Numbers:\n~140 Cr Total | ~35% Urban (~50 Cr) | ~65% Rural | Avg Household ~4.2',
          'Final Synthesis Template:\n"I recommend [Decision] because [1, 2, 3]. Key risk is [Risk], mitigated by [Next Step]."'
        ],
        keyTerms: [
          ['Guesstimate', 'Structured estimation of an unknown quantity using logical segmentation and transparent assumptions.'],
          ['Sanity Check', 'Quick cross-check comparing your estimate against everyday intuition (e.g., per-store daily output).'],
          ['Profitability Framework', 'MECE tree splitting profit into Revenue (Price×Volume) and Cost (Fixed+Variable).'],
          ['Clarifying Questions', 'Smart 2–3 upfront questions narrowing geography, timeframe, and product line before structuring.']
        ],
        branches: [
          ['Guesstimate Math', ['Demographic Anchors', 'Demand vs Supply Side', 'Sanity Cross-Checks']],
          ['Profitability Cases', ['Company vs Industry', 'Price vs Volume', 'Fixed vs Unit Cost']],
          ['Growth & Entry', ['Market Attractiveness', 'Financial Payback', 'Build / Buy / Partner']],
          ['Case Delivery', ['Clarify & Pause 30s', 'Talk Out Loud', 'Answer-First Close']]
        ],
        realLife: [
          'Estimating daily Bengaluru Metro ridership or annual coffee sales at an airport terminal.',
          'Diagnosing why a fast-food chain’s revenue grew 15% while total profit fell 10% (delivery aggregator fees!).',
          'Advising an ed-tech startup whether to enter Tier-3 vernacular test prep.'
        ],
        mistakes: [
          'Jumping into random math immediately without taking 20 seconds to lay out a clean tree.',
          'Forgetting to sense-check an absurd number (like estimating 500 haircuts per barber per day!).'
        ],
        practicalGoals: [
          'Solve 2 Indian Guesstimates on paper with a clean segmentation tree and end sanity check.',
          'Map a Profitability Case tree diagnosing a 20% margin drop at a D2C apparel brand.',
          'Write and time a 45-second Answer-First Final Recommendation.'
        ],
        expectedOutputs: [
          '2 complete step-by-step Guesstimate trees with realistic sanity checks.',
          'MECE Profitability diagnostic branch table.',
          'Crisp 45-second Answer-First Case Summary.'
        ],
        quizzes: [
          {
            q: 'Before drawing a Guesstimate tree for "Number of pizzas sold daily in Hyderabad", what should you clarify first?',
            opts: ['Color of pizza box', 'Scope: dine-in + delivery, city limits, weekday vs weekend average', 'Exact tomato price', 'Founder name'],
            ans: 'B',
            exp: 'Clarifying scope prevents wasted math on unintended segments.',
            hint: 'Define boundaries first.'
          },
          {
            q: 'If your supply-side guesstimate concludes one neighborhood salon does 400 haircuts per chair per day, what step catches that error?',
            opts: ['Keep going', 'Sanity Check (8 hrs × ~1–2 cuts/hr = ~12 max, so an assumption was off by 30x)', 'Multiply by 10', 'Skip summary'],
            ans: 'B',
            exp: 'Sanity checks compare math outputs against physical real-world limits.',
            hint: 'Physical reality check.'
          },
          {
            q: 'Company revenue grew +18% while net profit fell −12%. Where does your Profitability Tree point immediately?',
            opts: ['Price was too high', 'Costs (COGS, discounts, commissions, or fixed overhead) grew faster than revenue', 'Customers stopped buying', 'Zero units sold'],
            ans: 'B',
            exp: 'Profit = Revenue − Costs; rising revenue + falling profit isolates the Cost branch (or margin mix).',
            hint: 'Check the Cost & Mix side.'
          },
          {
            q: 'Why ask "Is this profit drop happening across competitors too, or only our client?" early in a case?',
            opts: ['Stalls for time', 'Separates industry-wide macro shocks from internal operational issues', 'To sound clever', 'Avoids math'],
            ans: 'B',
            exp: 'Industry-wide drops point to regulation/demand shifts; company-only drops point to internal execution.',
            hint: 'Macro vs company-specific.'
          },
          {
            q: 'Which phrasing opens a Final Case Recommendation best?',
            opts: ['"First I looked at demographics, then I multiplied..."', '"I recommend entering Pune Q3 via partner cloud kitchens, backed by 3 reasons..."', '"Maybe both options work"', '"Let me check my notes"'],
            ans: 'B',
            exp: 'Consulting closes Answer-First before summarizing supporting pillars.',
            hint: 'Lead with the clear decision.'
          },
          {
            q: 'When estimating "Total smartphones sold annually in India", why divide Total Users by Replacement Cycle (~3 years)?',
            opts: ['People buy new phones every morning', 'Installed base ÷ average replacement years gives annual replacement demand + new adopters', 'Taxes require division by 3', 'Random guess'],
            ans: 'B',
            exp: 'Durable goods demand equals New First-Time Buyers + Replacement Sales.',
            hint: 'Stock vs annual flow math.'
          },
          {
            q: 'In a Market Entry case, what 3 options exist for entering a new region/product?',
            opts: ['Sell, Stop, Ignore', 'Build organically, Buy/Acquire existing player, or Partner/JV', 'Only Print Ads', 'Cut all salaries'],
            ans: 'B',
            exp: 'Build, Buy, or Partner weigh speed, cost, and control trade-offs.',
            hint: '3 classic entry modes.'
          },
          {
            q: 'Using ~140 Crore India population and ~35% urbanization, roughly how many people live in Urban India?',
            opts: ['~14 Crore', '~49–50 Crore', '~90 Crore', '~5 Crore'],
            ans: 'B',
            exp: '140 × 0.35 = 49 Crore (~50 Crore round anchor).',
            hint: '35% of 140 Crore.'
          },
          {
            q: 'Why use round numbers (e.g., 50 Cr, 20%, ₹500) during live guesstimates?',
            opts: ['Mental math stays fast and error-free while preserving order-of-magnitude accuracy', 'Exact decimals don’t exist', 'Calculators are banned everywhere', 'Looks shorter'],
            ans: 'A',
            exp: 'Precision to 6 decimals on rough assumptions wastes time and invites arithmetic slips.',
            hint: 'Speed + clean magnitude.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bba_s6_placement_prep',
        title: 'Corporate Placement Readiness & Mock Interviews',
        category: 'Career & Operations',
        description: 'Master Group Discussions (GD), Quantitative Aptitude speed drills, Domain Technical rounds & HR negotiation.',
        iconName: 'GraduationCap',
        tools: ['Mock Interview Rubrics', 'Aptitude Timer'],
        whereUsed: ['Campus Placements', 'Off-Campus Analyst Hiring', 'Management Trainee Programs'],
        englishChannel: 'CareerRide / Jeff Su',
        hindiChannel: 'Ankur Warikoo / Placement Prep Hindi',
        searchTopic: 'BBA Placement Interview Group Discussion Aptitude Prep',
        lessonIds: ['bba_s6_pl1', 'bba_s6_pl2', 'bba_s6_pl3'],
        lessonTitles: [
          'Group Discussion (GD) Frameworks: PESTEL & Stakeholder Perspectives',
          'Domain Technical Rounds: Excel, Accounting, SQL & Business Scenarios',
          'Salary/Offer Evaluation (CTC vs In-Hand) & Confident HR Closure'
        ],
        summaries: [
          'Contribute high-signal points in Group Discussions using PESTEL (Political, Economic, Social, Tech, Legal) without shouting.',
          'Answer rapid-fire technical BBA interview questions across Excel lookups, Debit/Credit, GST, and KPI metrics.',
          'Read corporate offer letters smartly—separating Fixed In-Hand Pay from Variable Bonus, PF, and Joining Bonds.'
        ],
        concepts: [
          'In Group Discussions, loud interruption loses marks. Moderators reward candidates who structure the messy debate ("Let us examine economic vs ethical dimensions") or summarize cleanly.',
          'Domain interviews test fundamentals under pressure: expect live questions like "VLOOKUP vs INDEX-MATCH?" or "Why doesn’t Profit equal Cash?".',
          'CTC (Cost to Company) includes employer PF, gratuity, and variable bonus—always calculate Net Monthly In-Hand Pay before comparing two offers.'
        ],
        whyImportant: 'Bridges final preparation gaps so students walk into placement season confident, articulate, and commercially aware.',
        codeOrFormula: [
          'PESTEL GD Checklist:\nPolitical | Economic | Social | Technological | Environmental | Legal',
          'Monthly In-Hand Check:\nFixed Base - Employee PF (12% Basic) - Prof. Tax - TDS = Net Monthly Bank Credit',
          'Role-Match Pitch:\n"My 3 strengths [Tool + Domain + Project] fit this [Role] because..."'
        ],
        keyTerms: [
          ['PESTEL Framework', '6-lens toolkit generating balanced, structured arguments rapidly in Group Discussions.'],
          ['CTC vs In-Hand', 'Total employer cost including benefits/variable vs actual monthly cash hitting your bank.'],
          ['90-Second Elevator Pitch', 'Concise intro tying academic background + flagship project + target role value.'],
          ['Variable Pay', 'Performance-linked bonus paid subject to company/individual targets—never guaranteed monthly cash.']
        ],
        branches: [
          ['Group Discussions', ['PESTEL Lenses', 'Active Listening', 'Clean Summary Close']],
          ['Technical Rapid-Fire', ['Excel & SQL Qs', 'Accounting & GST Qs', 'Business KPI Math']],
          ['HR & Behavioral', ['90s Intro Pitch', 'Weakness Reframing', 'Why Our Company?']],
          ['Offer Literacy', ['CTC Breakdown', 'Variable vs Fixed', 'Notice & Bond Terms']]
        ],
        realLife: [
          'Opening a noisy Group Discussion on "AI Replacing Entry-Level Jobs" cleanly using Economic + Upskilling lenses.',
          'Explaining why a ₹6.0 LPA CTC offer with 20% variable pays less monthly cash than a ₹5.4 LPA 100% fixed offer.',
          'Answering "Why should we hire you?" with your 2 strongest Semester 1–6 projects.'
        ],
        mistakes: [
          'Interrupting peers aggressively in GDs or staying completely silent waiting for the "perfect turn".',
          'Signing an offer letter without reading the Probation Period, Variable clause, and Notice Period.'
        ],
        practicalGoals: [
          'Prepare 6 PESTEL bullet talking points for a trending business GD topic ("Quick Commerce in India").',
          'Write concise 2-sentence answers to 5 staple BBA technical interview questions.',
          'Break down a sample ₹5.5 LPA CTC offer into Fixed Monthly Gross, PF deduction, Variable Bonus, and Net Cash.'
        ],
        expectedOutputs: [
          'Structured PESTEL GD prep sheet.',
          '5 crisp technical Q&A flashcards ready for oral practice.',
          'CTC-to-In-Hand calculator spreadsheet comparing two mock offers.'
        ],
        quizzes: [
          {
            q: 'Which framework rapidly generates 6 distinct dimensions during a Group Discussion?',
            opts: ['FIFO', 'PESTEL (Political, Economic, Social, Tech, Environmental, Legal)', 'DCF', 'FIFO-LIFO'],
            ans: 'B',
            exp: 'PESTEL prevents repeating points already said by others in a GD.',
            hint: '6-letter macro-analysis acronym.'
          },
          {
            q: 'Offer A is ₹6.0 LPA (₹4.5L Fixed + ₹1.5L Variable). Offer B is ₹5.2 LPA (100% Fixed). Which guarantees higher fixed monthly cash?',
            opts: ['Offer A', 'Offer B (₹5.2L Fixed > ₹4.5L Fixed)', 'Both identical', 'Cannot tell'],
            ans: 'B',
            exp: 'Variable pay depends on targets/company profitability; Offer B guarantees ₹70k more fixed pay.',
            hint: 'Compare Fixed components first.'
          },
          {
            q: 'What earns highest evaluator praise during a heated Group Discussion?',
            opts: ['Shouting loudest', 'Summarizing key viewpoints neutrally and bringing quieter peers in constructively', 'Checking phone', 'Repeating the first speaker'],
            ans: 'B',
            exp: 'Leadership in GDs means synthesizing clarity and collaborative maturity.',
            hint: 'Constructive facilitation.'
          },
          {
            q: 'How should you answer "What is your biggest weakness?" honestly in HR interviews?',
            opts: ['"I have none—I am a perfectionist"', 'Name a real non-fatal skill gap + concrete steps you took to fix it', '"I hate waking up early"', '"I miss deadlines"'],
            ans: 'B',
            exp: 'Self-awareness plus verifiable improvement action signals coachability.',
            hint: 'Real gap + improvement proof.'
          },
          {
            q: 'Before signing an offer letter, what terms MUST you read carefully?',
            opts: ['Only the logo', 'Fixed vs Variable split, Probation length, Notice Period, and any Training Bond', 'Only job title', 'HR phone model'],
            ans: 'B',
            exp: 'Notice periods and training bonds govern future career flexibility.',
            hint: 'Contractual commitments & pay split.'
          },
          {
            q: 'In an elevator pitch ("Tell me about yourself"), what works best for BBA freshers?',
            opts: ['Listing childhood hobbies for 5 minutes', 'Present focus + 1–2 quantifiable skill/project highlights + Why this role now', 'Reading DOB and address', 'Reciting marksheets'],
            ans: 'B',
            exp: 'Present -> Proof -> Future Fit keeps recruiters engaged in 60–90 seconds.',
            hint: 'Relevant skills + project proof + role fit.'
          },
          {
            q: 'Why research the company’s latest quarter news and business model before the interview?',
            opts: ['Wastes time', 'Proves genuine commercial interest and anchors your "Why us?" answer', 'Replaces resume', 'Required by GST'],
            ans: 'B',
            exp: 'Informed candidates stand out instantly from mass applicants.',
            hint: 'Shows business curiosity.'
          },
          {
            q: 'If an interviewer asks a technical concept you genuinely do not know, what is the best response?',
            opts: ['Make up a fake definition confidently', 'Admit honestly you haven’t applied it yet, reason from related fundamentals, and show eagerness to learn', 'Go silent for 2 minutes', 'Argue'],
            ans: 'B',
            exp: 'Bluffing destroys credibility immediately; honest structured reasoning earns respect.',
            hint: 'Never bluff in interviews.'
          },
          {
            q: 'Which question demonstrates commercial maturity when interviewing for a Business Analyst role?',
            opts: ['"Is coffee free?"', '"How does your team balance speed vs accuracy on weekly executive MIS reporting?"', '"Who is your least favorite boss?"', '"Do I have to use Excel?"'],
            ans: 'B',
            exp: 'Shows genuine grasp of real analyst trade-offs.',
            hint: 'Ask about real workflow trade-offs.'
          }
        ]
      })
    ]
  }
];
