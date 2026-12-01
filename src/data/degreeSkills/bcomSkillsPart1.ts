import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BCOM_SEMESTERS_1_TO_3: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    subtitle: 'Practical Commerce Foundations: Accounting Masterclass, Excel for Commerce, AI Tools, Commercial Data, Client Comm & Banking',
    modules: [
      buildCompactCourse({
        id: 'bcom_s1_acct_master',
        title: 'Accounting Masterclass: Practical Voucher to Trial Balance',
        category: 'Finance & Accounting',
        description: 'Job-oriented practical bookkeeping: source invoices, voucher classification, ledger scrutiny & automated Excel trial balance.',
        iconName: 'BookOpen',
        tools: ['Excel Ledger Template', 'Sample Tax Invoices'],
        whereUsed: ['CA Articleship Prep', 'SME Accounts Dept', 'Shared Finance Centers'],
        englishChannel: 'Accounting Stuff / Farhat Accounting',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'Practical Accounting Journal Ledger Trial Balance Source Documents Accounting Masterclass',
        lessonIds: ['bcom_s1_am1', 'bcom_s1_am2', 'bcom_s1_am3'],
        lessonTitles: [
          'Reading Real Source Documents (Tax Invoices, Debit Notes & Receipts)',
          'Practical Voucher Coding: Purchases, Sales, Bank & Expense Splits',
          'Ledger Scrutiny, Opening Carry-Forwards & Trial Balance Audit'
        ],
        summaries: [
          'Extract taxable value, GST components, invoice dates, and vendor terms directly from real-world bills before posting.',
          'Code commercial vouchers accurately separating Capital Purchases (laptops) from Revenue Expenses (stationery).',
          'Perform monthly ledger scrutiny to spot abnormal debit balances in creditor accounts or unposted bank charges.'
        ],
        concepts: [
          'Textbook problems say "Purchased goods ₹10,000"—real offices hand you a PDF vendor bill showing Base Value + Freight + CGST/SGST + Round-off. Practical accountants dissect the bill cleanly first.',
          'Misclassifying Capital Expenditure (buying a ₹80,000 delivery scooter) under Repair Expense distorts both Profit and Tax depreciation.',
          'Ledger Scrutiny means scanning closing balances for impossibilities—like a Cash Ledger showing negative credit or a Supplier ledger carrying a mysterious Debit balance from missing bills.'
        ],
        whyImportant: 'Bridges the gap between college B.Com textbook theory and Day-1 practical voucher work inside CA firms and corporate finance teams.',
        codeOrFormula: [
          'Invoice Dissection:\nTaxable_Value = ₹50,000 | CGST 9% = ₹4,500 | SGST 9% = ₹4,500 | Gross Payable = ₹59,000\nDr. Purchases ₹50,000 + Dr. Input CGST ₹4,500 + Dr. Input SGST ₹4,500 -> Cr. Vendor ₹59,000',
          'CapEx vs RevEx Test:\nUseful Life > 1 Year & Asset Acquisition -> Capitalize on Balance Sheet',
          'Ledger Scrutiny Flag:\n=IF(Cash_Closing < 0, "ALERT: Negative Cash Error", "OK")'
        ],
        keyTerms: [
          ['Source Document', 'Original commercial bill, bank advice, or credit note evidencing a real accounting entry.'],
          ['CapEx vs RevEx', 'Long-term asset investment (Balance Sheet) vs recurring operating expense (P&L).'],
          ['Ledger Scrutiny', 'Periodic check of account balances for abnormal signs, wrong groupings, or unadjusted advances.'],
          ['Round-Off Ledger', 'Tiny ±₹0.50 variance ledger keeping automated GST invoices tied to the nearest rupee.']
        ],
        branches: [
          ['Source Bills', ['Vendor Tax Invoices', 'Bank Payment Advices', 'Credit/Debit Notes']],
          ['Practical Coding', ['Separating Tax & Base', 'CapEx vs RevEx', 'Advance vs Expense']],
          ['Ledger Scrutiny', ['Abnormal Balances', 'Vendor Advances', 'Cash Negative Check']],
          ['Month-End Close', ['Closing Schedules', 'Narration Standards', 'Trial Tie-Out']]
        ],
        realLife: [
          'Posting a ₹59,000 vendor GST invoice cleanly so ₹9,000 sits in Input Tax Credit rather than inflating Purchases expense.',
          'Catching a ₹12,500 supplier advance wrongly expensed under Repairs during quarterly ledger scrutiny.',
          'Preventing negative Cash Book balances caused by entering Tuesday’s cash deposit date before Monday’s cash receipt.'
        ],
        mistakes: [
          'Booking gross GST-inclusive invoice value into Expense when Input Tax Credit is claimable.',
          'Entering vague narrations like "Paid" instead of "Paid Inv #402 via NEFT Ref #8821".'
        ],
        practicalGoals: [
          'Dissect 4 sample commercial bills (Laptop purchase, Rent invoice, Freight bill, Customer receipt) into exact Dr/Cr entries.',
          'Classify 8 business payments strictly into CapEx vs RevEx and justify each.',
          'Audit a 10-account mock Trial Balance containing 3 ledger scrutiny errors and fix them.'
        ],
        expectedOutputs: [
          'Clean voucher register separating Base Value, Input GST, and Vendor Payable.',
          'CapEx vs RevEx classification sheet with tax/profit reasoning.',
          'Corrected Trial Balance flagging abnormal creditor/cash balances.'
        ],
        quizzes: [
          {
            q: 'A GST-registered trader buys ₹20,000 stock + ₹3,600 (18% ITC-eligible GST) on credit. What amount hits Purchases A/c?',
            opts: ['₹23,600', '₹20,000 (₹3,600 goes to Input GST Asset)', '₹16,400', '₹3,600'],
            ans: 'B',
            exp: 'Claimable Input GST is a recoverable tax asset, not part of Purchases cost.',
            hint: 'Separate taxable base from claimable GST.'
          },
          {
            q: 'Which balance during Ledger Scrutiny immediately signals an accounting error or missing bill?',
            opts: ['Cash A/c showing a Credit (negative) balance', 'Sales A/c showing Credit balance', 'Furniture showing Debit balance', 'Salary showing Debit balance'],
            ans: 'A',
            exp: 'Physical cash on hand cannot drop below zero—negative cash indicates unrecorded receipts or date swaps.',
            hint: 'Physical cash cannot be negative.'
          },
          {
            q: 'Buying an office printer for ₹28,000 used for 5 years is classified as:',
            opts: ['Revenue Expense (Printing)', 'Capital Expenditure (Fixed Asset)', 'Drawing', 'Discount Allowed'],
            ans: 'B',
            exp: 'Long-term equipment providing multi-year benefit is capitalized on the Balance Sheet.',
            hint: 'Multi-year durable asset.'
          },
          {
            q: 'Why must voucher narrations include Invoice Number and Bank UTR/Reference?',
            opts: ['Uses extra characters', 'Creates an auditable trail linking entries directly to bank statements and vendor bills', 'Increases profit', 'Required only for Cash'],
            ans: 'B',
            exp: 'Auditors and reconcilers trace entries rapidly using invoice and bank reference numbers.',
            hint: 'Audit traceability.'
          },
          {
            q: 'What does a Debit balance inside a Sundry Creditor (Supplier) ledger usually mean?',
            opts: ['Normal unpaid bill', 'Either an advance paid to supplier or a missed purchase invoice entry', 'Sales return', 'High profit'],
            ans: 'B',
            exp: 'Suppliers normally show Credit balances; Debit balance indicates prepayment or unbooked bill.',
            hint: 'Advance paid or missing bill.'
          },
          {
            q: 'When ₹10,000 advance is paid to a consultant before work starts, how should it initially be booked?',
            opts: ['Legal Expense immediately', 'Advance to Vendor (Current Asset) until final bill is received', 'Sales Revenue', 'Capital Reserve'],
            ans: 'B',
            exp: 'Advances represent future service rights/receivables until invoiced.',
            hint: 'Asset until service/bill arrives.'
          },
          {
            q: 'What is the purpose of a Round-Off ledger in commercial billing?',
            opts: ['Hide tax', 'Adjust sub-rupee paise rounding differences cleanly so invoices stay exact', 'Increase stock', 'Calculate depreciation'],
            ans: 'B',
            exp: 'Handles tiny ±₹0.49 differences between calculated GST decimals and rounded payable totals.',
            hint: 'Handles paise rounding differences.'
          },
          {
            q: 'If an accountant accidentally posts ₹45,000 Annual Insurance under Drawings, what happens to P&L Net Profit?',
            opts: ['Understated', 'Overstated (because a business expense was omitted from P&L)', 'Unchanged', 'Cash doubles'],
            ans: 'B',
            exp: 'Omitting business expenses from P&L artificially inflates reported profit.',
            hint: 'Missing expense inflates profit.'
          },
          {
            q: 'Which source document supports reversing part of a sale when a customer returns defective stock?',
            opts: ['Purchase Order', 'Credit Note issued to the customer', 'Delivery Challan only', 'Salary slip'],
            ans: 'B',
            exp: 'Credit Notes formally document post-sale reductions in customer receivable and GST.',
            hint: 'Note reducing customer receivable.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s1_excel',
        title: 'Excel for Commerce & Accounting',
        category: 'Spreadsheets & Data',
        description: 'Build automated Ledger summaries, GST invoice sheets, SUMIFS account roll-ups, XLOOKUP vendor checks & Pivot Aging reports.',
        iconName: 'FileSpreadsheet',
        tools: ['Microsoft Excel', 'Google Sheets'],
        whereUsed: ['Accounts Payable/Receivable', 'Tax Computation', 'Audit Schedules'],
        englishChannel: 'Leila Gharani / Chandoo',
        hindiChannel: 'Accounting Masterclass / The Coding Box',
        searchTopic: 'Excel for Accountants SUMIFS XLOOKUP Aging Pivot Table',
        lessonIds: ['bcom_s1_ex1', 'bcom_s1_ex2', 'bcom_s1_ex3'],
        lessonTitles: [
          'Accounting Worksheet Design, Number Formatting & SUMIFS Roll-Ups',
          'XLOOKUP Vendor Master Matching & Bank Statement Cleanup',
          'Pivot Tables for Debtor Aging (0–30 / 31–60 / 90+ Days)'
        ],
        summaries: [
          'Use Indian Rupee accounting formats, lock tax % rates with $A$1, and aggregate Trial Balances with SUMIFS.',
          'Cross-check vendor GSTINs and TDS slabs using XLOOKUP + IFERROR without manual lookup fatigue.',
          'Build a Receivables Aging schedule categorizing overdue customer invoices by days past due.'
        ],
        concepts: [
          'In accounting Excel, negative numbers should be formatted cleanly in brackets (12,500) or red, and subtotals should use =SUBTOTAL(9,...) so filtered rows never double-count.',
          'XLOOKUP pulls vendor TDS section and PAN verification cleanly into payment sheets—catching missing PANs (which attract 20% higher TDS!) before bank payout.',
          'Accounts Receivable Aging groups unpaid bills into 0–30, 31–60, 61–90, and 90+ day buckets so collection teams chase oldest cash first.'
        ],
        whyImportant: 'Excel is the daily workbench of every B.Com graduate in audit, taxation, and corporate accounting.',
        codeOrFormula: [
          '=SUMIFS(Ledger!$E:$E, Ledger!$B:$B, A5, Ledger!$C:$C, "Debit")',
          '=XLOOKUP(Vendor_ID, VendorMaster!A:A, VendorMaster!D:D, "PAN MISSING - CHECK")',
          'Aging Bucket:\n=IFS(Days<=30,"0-30 Days", Days<=60,"31-60 Days", Days<=90,"61-90 Days", TRUE,"90+ Overdue")'
        ],
        keyTerms: [
          ['Debtor Aging Schedule', 'Report classifying unpaid customer invoices by how many days they are overdue.'],
          ['SUBTOTAL(9, range)', 'Dynamic sum formula that sums ONLY visible filtered rows and ignores hidden rows.'],
          ['IFRS/Accounting Number Format', 'Displays aligned currency symbols, thousand commas, and parentheses for negatives.'],
          ['Text-to-Columns / CLEAN', 'Splits messy pasted bank CSV descriptions into structured dates, UTRs, and amounts.']
        ],
        branches: [
          ['Ledger Formulas', ['SUMIFS Account Roll-Up', 'SUBTOTAL vs SUM', 'Locked Tax Cells']],
          ['Vendor Reconciliation', ['XLOOKUP Master Pull', 'Missing PAN Flags', 'Duplicate Invoice Check']],
          ['Bank Data Cleanup', ['Text to Columns', 'DATEVALUE Fixes', 'Debit/Credit Split']],
          ['Aging & Audit', ['IFS Aging Buckets', 'Pivot Summary Grid', 'Overdue Risk Highlight']]
        ],
        realLife: [
          'Flagging ₹3,40,000 worth of customer invoices sitting >90 days overdue for immediate collection calls.',
          'Preventing duplicate vendor invoice payment using =COUNTIF($B$2:$B$500, B2)>1 conditional formatting.',
          'Splitting messy bank statement narration strings to isolate NEFT UTR reference numbers.'
        ],
        mistakes: [
          'Typing currency symbols manually ("₹ 5000") inside cells—turning numbers into un-summable text!',
          'Using regular =SUM() at the top of a filtered invoice table instead of =SUBTOTAL(9,...).'
        ],
        practicalGoals: [
          'Format an invoice register cleanly in Indian Accounting format and summarize Debit/Credit by Account using SUMIFS.',
          'Use XLOOKUP + COUNTIF to pull Vendor TDS rates and flag duplicate invoice numbers.',
          'Build a 12-invoice Customer Aging report using IFS buckets and a Pivot Table summary.'
        ],
        expectedOutputs: [
          'Clean zero-error SUMIFS Trial Balance tab.',
          'Vendor payment check sheet flagging missing PANs and duplicate bill numbers.',
          'Customer Aging Pivot Table showing rupee total stuck in 90+ Days Overdue.'
        ],
        quizzes: [
          {
            q: 'Why must you NEVER type "₹" manually inside an Excel number cell?',
            opts: ['Looks ugly', 'Turns the cell into text so SUM/AVERAGE ignore it or throw #VALUE!', 'Changes GST rate', 'Deletes decimals'],
            ans: 'B',
            exp: 'Always type raw numbers and apply Excel Currency/Accounting Number Format.',
            hint: 'Formatting vs text string.'
          },
          {
            q: 'Which formula sums ONLY visible rows when an invoice list is filtered by "Maharashtra"?',
            opts: ['=SUM(D2:D100)', '=SUBTOTAL(9, D2:D100)', '=COUNT(D2:D100)', '=MAX(D2:D100)'],
            ans: 'B',
            exp: 'SUBTOTAL with function_num 9 (or 109) sums visible filtered rows dynamically.',
            hint: 'Dynamic filtered total.'
          },
          {
            q: 'How can an AP clerk catch an accidental duplicate vendor bill #INV-902 before paying twice?',
            opts: ['Print and read 500 rows', 'Highlight =COUNTIF($C$2:$C$500, C2)>1 with Conditional Formatting', 'Sort by amount', 'Use LOWER()'],
            ans: 'B',
            exp: 'COUNTIF > 1 flags repeated invoice IDs immediately.',
            hint: 'Count occurrences > 1.'
          },
          {
            q: 'In an Accounts Receivable Aging report, which bucket demands highest collection urgency?',
            opts: ['0–30 Days Current', '31–60 Days', '90+ Days Overdue', 'Unbilled POs'],
            ans: 'C',
            exp: 'Older receivables carry escalating bad-debt default risk.',
            hint: 'Oldest unpaid bills.'
          },
          {
            q: 'What does =IFS(Days<=30,"Current", Days<=60,"31-60", TRUE,"60+ Overdue") return if Days = 75?',
            opts: ['Current', '31-60', '60+ Overdue', '#N/A'],
            ans: 'C',
            exp: '75 fails <=30 and <=60, falling cleanly into the TRUE fallback branch.',
            hint: 'Hits the final fallback condition.'
          },
          {
            q: 'Which Excel tool separates a pasted bank description "NEFT/HDFC/88412/VENDOR" at every "/" character?',
            opts: ['Flash Fill / Text to Columns (Delimited by /)', 'Goal Seek', 'Pivot Chart', 'Freeze Panes'],
            ans: 'A',
            exp: 'Delimited Text-to-Columns splits structured strings into separate columns cleanly.',
            hint: 'Splits single column at delimiter.'
          },
          {
            q: 'Why is XLOOKUP valuable when preparing a weekly vendor TDS payment batch?',
            opts: ['Auto-sends money', 'Pulls verified PAN status and TDS % from Vendor Master automatically without manual typing', 'Deletes invoices', 'Calculates depreciation'],
            ans: 'B',
            exp: 'Automated master lookups eliminate wrong-rate TDS deductions.',
            hint: 'Lookup master tax attributes.'
          },
          {
            q: 'In Accounting format, what does (45,000) typically signify?',
            opts: ['Bonus', 'Negative ₹45,000 (credit/outflow/loss)', 'Estimated tax', 'Zero'],
            ans: 'B',
            exp: 'Parentheses are standard financial convention for negative numbers.',
            hint: 'Standard finance sign for negative.'
          },
          {
            q: 'What happens if two numbers look identical visually (" 500" vs 500) during a lookup?',
            opts: ['XLOOKUP matches automatically', 'Text " 500" fails to match numeric 500 until cleaned/converted via TRIM/VALUE', 'Excel deletes one', 'Totals double'],
            ans: 'B',
            exp: 'Data type mismatch (text vs number) is the #1 cause of broken #N/A lookups.',
            hint: 'Text vs number type mismatch.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s1_ai_tools',
        title: 'AI Tools for Commerce & Documentation',
        category: 'AI Literacy',
        description: 'Leverage AI responsibly for circular summaries, client tax checklists, Excel accounting formulas & confidentiality hygiene.',
        iconName: 'Cpu',
        tools: ['Gemini / ChatGPT', 'PDF Summary Assistants'],
        whereUsed: ['CA Practices', 'Compliance Teams', 'Corporate Finance', 'Advisory'],
        englishChannel: 'Jeff Su / Kevin Stratvert',
        hindiChannel: 'Accounting Masterclass / SkillCourse',
        searchTopic: 'AI Tools for Accountants Commerce Students Excel Compliance',
        lessonIds: ['bcom_s1_ai1', 'bcom_s1_ai2', 'bcom_s1_ai3'],
        lessonTitles: [
          'AI Co-Pilots for Accounting Notes, Circulars & Client Checklists',
          'Generating Audit & Reconciliation Formulas via Plain English',
          'Confidentiality Ethics: Protecting Client PAN, GSTIN & Financials'
        ],
        summaries: [
          'Summarize lengthy tax notifications and draft crisp client document checklists in plain English.',
          'Translate complex reconciliation rules ("flag invoice within ±₹2 tolerance") into tested Excel formulas.',
          'Apply strict zero-PII redaction rules so client bank statements and PAN/GSTIN never leak.'
        ],
        concepts: [
          'Commerce professionals read dense notifications (GST circulars, TDS updates, ROC filings). AI converts legal jargon into plain checklists—when you paste the verified official circular text directly.',
          'Never ask an ungrounded chatbot "What is today’s TDS limit?" from memory—always verify against Income Tax India / CBIC portals.',
          'Accounting confidentiality is fiduciary law: anonymize entity names and financial totals before testing AI formula logic.'
        ],
        whyImportant: 'Modern CA firms and finance teams adopt AI copilots daily—knowing both efficiency tricks and confidentiality guardrails protects your career.',
        codeOrFormula: [
          'Safe Formula Prompt:\n"Sheet A has Vendor_Inv(B) and Amount(D). Sheet B has Portal_Inv(A) and Amt(C). Write XLOOKUP + ABS difference <= 2 tolerance check."',
          'Resulting Excel Formula:\n=IF(ABS(D2 - XLOOKUP(B2, Portal!A:A, Portal!C:C, 0))<=2, "Matched", "Check Variance")',
          'Confidentiality Rule:\nReplace "Reliance Steel Pvt Ltd | PAN ABCDE1234F | ₹84,21,000" -> "Vendor_A | ₹10,000"'
        ],
        keyTerms: [
          ['Circular Synthesis', 'Using AI to convert dense statutory text provided in-prompt into action checklists.'],
          ['Tolerance Matching', 'Accepting minor ±₹1–₹2 rounding differences during automated reconciliation.'],
          ['Fiduciary Confidentiality', 'Ethical/legal duty keeping client financials, PANs, and bank records strictly private.'],
          ['Source Grounding', 'Supplying exact official text in the prompt rather than trusting model memory on tax law.']
        ],
        branches: [
          ['Compliance Drafting', ['Client Doc Checklists', 'Circular Summaries', 'Meeting Recaps']],
          ['Formula Co-Pilot', ['Tolerance Formulas', 'Aging Logic', 'Regex/Text Cleanup']],
          ['Error Audits', ['Tax Rate Cross-Check', 'Zero Blind Legal Advice', 'Math Verification']],
          ['Privacy Guardrails', ['Redact PAN / GSTIN', 'Anonymize Totals', 'Enterprise Policies']]
        ],
        realLife: [
          'Turning a 6-page GST notification PDF into a 5-bullet client readiness checklist (verified against CBIC text).',
          'Generating an Excel ±₹2 rounding tolerance reconciliation formula in 20 seconds.',
          'Drafting polite polite month-end document reminder emails to 15 SME clients.'
        ],
        mistakes: [
          'Trusting an LLM’s memory on current Income Tax slab limits or GST due dates without checking official government portals.',
          'Uploading unredacted client Trial Balances or bank CSVs into free public chatbots.'
        ],
        practicalGoals: [
          'Prompt AI with a pasted sample policy snippet to extract a 5-step compliance checklist with due-date placeholders.',
          'Generate and test an Excel tolerance-matching formula handling ±₹2 paise variances.',
          'Demonstrate proper data anonymization on a sample 4-row client vendor table before prompting.'
        ],
        expectedOutputs: [
          'Verified client onboarding checklist formatted cleanly.',
          'Working Excel ±₹2 reconciliation formula tested on matched & mismatched rows.',
          'Before/After anonymized prompt log protecting sensitive client IDs.'
        ],
        quizzes: [
          {
            q: 'Why must an accounting student NEVER rely on AI chatbot memory alone for current GST/Income Tax rates?',
            opts: ['AI dislikes numbers', 'Tax laws change via annual Budgets/Notifications and training data may be outdated or hallucinated', 'Calculators are banned', 'Rates never change'],
            ans: 'B',
            exp: 'Statutory rules change frequently; always verify against CBIC, Income Tax India, or MCA portals.',
            hint: 'Laws update regularly.'
          },
          {
            q: 'Before asking a public AI tool to help fix an Excel lookup error on client payroll, what MUST you do?',
            opts: ['Upload full Aadhaar & bank sheet', 'Replace real employee names, PANs, and exact salaries with dummy sample rows', 'Send PDF password', 'Delete headers'],
            ans: 'B',
            exp: 'Dummy synthetic rows let AI debug formulas without exposing confidential PII.',
            hint: 'Anonymize with synthetic samples.'
          },
          {
            q: 'What does ABS(Book_Amt - Portal_Amt) <= 2 accomplish in GST invoice matching?',
            opts: ['Hides ₹2,000 fraud', 'Flags invoices matching within ±₹2 paise rounding tolerance as reconciled', 'Doubles tax', 'Deletes unmatched bills'],
            ans: 'B',
            exp: 'Prevents wasting hours investigating trivial ₹0.50 rounding variances.',
            hint: 'Small rounding tolerance.'
          },
          {
            q: 'How do you make AI summarize a 10-page tax circular without inventing rules?',
            opts: ['Ask "Tell me everything about tax circular"', 'Paste the verified circular text directly and instruct AI to summarize strictly from provided text', 'Use short vague words', 'Disable formatting'],
            ans: 'B',
            exp: 'Grounding directly on official text eliminates memory hallucination.',
            hint: 'Ground with exact official text.'
          },
          {
            q: 'Which task is safest and highest-value for AI in a commerce internship?',
            opts: ['Signing statutory audit opinions', 'Drafting polite client document reminders and structuring Excel reconciliation formulas', 'Filing returns without login', 'Approving loans blindly'],
            ans: 'B',
            exp: 'Drafting communication and formula scaffolding speed work while humans own statutory verification.',
            hint: 'Drafting + formula assistance under review.'
          },
          {
            q: 'If an AI-drafted client email promises "100% penalty waiver", what should you do before hitting Send?',
            opts: ['Send immediately', 'Remove unauthorized guarantees and align with CA/Manager approval', 'Make bold font', 'Add emojis'],
            ans: 'B',
            exp: 'Never transmit legally binding or inaccurate assurances generated by AI.',
            hint: 'Verify all compliance claims.'
          },
          {
            q: 'What helps AI write an accurate Excel formula on the first try?',
            opts: ['Typing "fix sheet"', 'Listing exact sheet names, column letters, and 2 dummy example input/output rows', 'Uploading a blurry photo', 'Writing in all caps'],
            ans: 'B',
            exp: 'Explicit schema + examples eliminate guesswork.',
            hint: 'Schema + dummy examples.'
          },
          {
            q: 'What is fiduciary confidentiality in commerce & accounting?',
            opts: ['Sharing client profits on social media', 'Strict legal and ethical obligation to safeguard sensitive client financial records', 'Free auditing', 'Fast typing'],
            ans: 'B',
            exp: 'Trust is the core asset of finance professionals.',
            hint: 'Safeguarding client data.'
          },
          {
            q: 'When reviewing an AI-generated accounting note, which check is mandatory?',
            opts: ['Verify Debit/Credit polarity and statutory section numbers manually', 'Check only font size', 'Change margins', 'None'],
            ans: 'A',
            exp: 'LLMs occasionally swap Debit/Credit directions or misquote section numbers.',
            hint: 'Check Dr/Cr and section accuracy.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s1_biz_data',
        title: 'Business Data & Commercial Numeracy',
        category: 'Data Analytics',
        description: 'Master commercial math: Markups vs Margins, GST reverse-charge extraction, Trade vs Cash discounts & CAGR.',
        iconName: 'BarChart3',
        tools: ['Excel / Financial Calculator'],
        whereUsed: ['Retail Merchandising', 'Wholesale Pricing', 'Commercial Finance', 'Banking'],
        englishChannel: 'Accounting Stuff / Corporate Finance Institute',
        hindiChannel: 'Accounting Masterclass / CA Rachana Ranade',
        searchTopic: 'Markup vs Margin GST Inclusive Reverse Calculation CAGR Excel',
        lessonIds: ['bcom_s1_bd1', 'bcom_s1_bd2', 'bcom_s1_bd3'],
        lessonTitles: [
          'Markup vs Gross Margin & Sequential Trade/Cash Discounts',
          'Reverse GST Extraction & Inclusive vs Exclusive Invoice Pricing',
          'Compound Growth (CAGR), Weighted Averages & Commercial KPIs'
        ],
        summaries: [
          'Avoid the fatal pricing mistake of confusing 25% Markup on Cost with 25% Gross Margin on Selling Price.',
          'Back-calculate Taxable Base Value accurately from GST-inclusive MRP retail receipts (Total / 1.18).',
          'Compute true multi-year Compound Annual Growth Rate (CAGR) and weighted margin across product mixes.'
        ],
        concepts: [
          '25% Markup on ₹100 Cost = ₹125 Price (20% Margin on Sales!). Thinking Markup = Margin causes retailers to underprice and lose targeted profit.',
          'When a retail POS receipt shows ₹1,180 inclusive of 18% GST, GST is NOT 18% of ₹1,180—it is 1,180 − (1,180 / 1.18) = ₹180!',
          'CAGR smooths noisy multi-year revenue swings into one clean annual compounding rate.'
        ],
        whyImportant: 'Rapid commercial numeracy prevents costly quoting errors in wholesale pricing, retail buying, and billing.',
        codeOrFormula: [
          'Price_From_Target_Margin = Cost / (1 - Target_Margin_%)\nMargin % = (Price - Cost) / Price',
          'Taxable_Base = Gross_Inclusive_Amount / (1 + GST_Rate)\nGST_Included = Gross_Inclusive_Amount - Taxable_Base',
          'CAGR = (Ending_Value / Beginning_Value)^(1 / Years) - 1'
        ],
        keyTerms: [
          ['Markup vs Margin', 'Markup divides profit by Cost; Margin divides profit by Selling Price (always lower than markup %).'],
          ['GST-Inclusive Extraction', 'Dividing MRP by (1 + tax rate) rather than multiplying MRP by tax %.'],
          ['Trade vs Cash Discount', 'Trade discount reduces invoice list price (not booked separately); Cash discount rewards early payment.'],
          ['CAGR', 'Smoothed annual compound growth rate from Start Year to End Year.']
        ],
        branches: [
          ['Pricing Math', ['Markup % on Cost', 'Margin % on Sales', 'Sequential Discounts']],
          ['Tax Extraction', ['Inclusive vs Exclusive', 'Dividing by 1.18 / 1.12', 'Paise Verification']],
          ['Growth & Mix', ['CAGR Formula', 'Weighted Margin %', 'Basket Size (AOV)']],
          ['Audit Checks', ['Invoice Sanity Check', 'Margin Erosion Alerts', 'Discount Caps']]
        ],
        realLife: [
          'Setting selling price on ₹400 cost footwear so the store achieves a true 25% Gross Margin (₹533.33, NOT ₹500!).',
          'Extracting exact Base Value & CGST/SGST from ₹2,360 B2C POS bills at month-end.',
          'Comparing a distributor’s 4-year revenue CAGR cleanly against inflation.'
        ],
        mistakes: [
          'Calculating GST from an MRP receipt by multiplying Total × 18% instead of Total × 18 / 118.',
          'Adding 10% + 5% sequential discounts as 15% instead of compounding (0.90 × 0.95 = 14.5%).'
        ],
        practicalGoals: [
          'Build an Excel Pricing Table converting Cost + Target Margin % into exact Selling Price and verifying true Margin %.',
          'Extract Taxable Value, CGST, and SGST from 5 GST-inclusive receipts (5%, 12%, 18% slabs).',
          'Compute 3-year CAGR and Weighted Portfolio Gross Margin across 4 retail categories.'
        ],
        expectedOutputs: [
          'Error-free Markup vs Margin pricing calculator.',
          'Verified GST Reverse Extraction sheet matching gross receipts to the paisa.',
          'Category CAGR & Weighted Margin summary.'
        ],
        quizzes: [
          {
            q: 'Product cost = ₹600. To earn a true 25% Gross Margin ON SELLING PRICE, what must Selling Price be?',
            opts: ['₹750', '₹800', '₹720', '₹850'],
            ans: 'B',
            exp: 'Price = 600 / (1 − 0.25) = 600 / 0.75 = ₹800 (Profit ₹200 / ₹800 = 25%).',
            hint: 'Cost ÷ (1 − Margin%).'
          },
          {
            q: 'A retail receipt totals ₹1,180 INCLUSIVE of 18% GST. What is the Taxable Base Value?',
            opts: ['₹967.60', '₹1,000.00', '₹1,018.00', '₹980.00'],
            ans: 'B',
            exp: '1,180 / 1.18 = ₹1,000 base + ₹180 GST.',
            hint: 'Divide gross by 1.18.'
          },
          {
            q: 'A ₹1,000 item gets a 10% Trade Discount followed by a 10% Cash Discount. Final net payable is:',
            opts: ['₹800', '₹810', '₹900', '₹820'],
            ans: 'B',
            exp: '1,000 × 0.90 = 900; then 900 × 0.90 = ₹810 (19% combined discount, not 20%).',
            hint: 'Apply sequentially on reduced balance.'
          },
          {
            q: 'Revenue grew from ₹100 Lakhs in Year 0 to ₹144 Lakhs in Year 2. What is 2-Year CAGR?',
            opts: ['22%', '20%', '44%', '12%'],
            ans: 'B',
            exp: '(144 / 100)^(1/2) − 1 = 1.20 − 1 = 20% p.a.',
            hint: 'Square root of 1.44 minus 1.'
          },
          {
            q: 'How is a Trade Discount typically shown in Financial Accounting books?',
            opts: ['Credited to Discount Received', 'Netted directly off the invoice price (not recorded separately in ledger)', 'Booked under Bank Charges', 'Added to Goodwill'],
            ans: 'B',
            exp: 'Sales/Purchases are recorded net of Trade Discount; Cash Discount is booked separately.',
            hint: 'Trade discount reduces invoice value directly.'
          },
          {
            q: 'If a store marks up goods by 50% on Cost (₹100 -> ₹150), what is the Gross Margin % on Sales?',
            opts: ['50%', '33.33%', '25%', '40%'],
            ans: 'B',
            exp: 'Profit ₹50 / Selling Price ₹150 = 33.33%.',
            hint: '50 ÷ 150.'
          },
          {
            q: 'Why is Weighted Average Margin superior to Simple Average Margin across a catalog?',
            opts: ['Easier to guess', 'Accounts for actual rupee sales share—high-volume low-margin items pull portfolio average realistically', 'Ignores units', 'Increases GST'],
            ans: 'B',
            exp: 'Weights reflect real revenue contribution.',
            hint: 'Volume weights matter.'
          },
          {
            q: 'A customer pays ₹560 inclusive of 12% GST. How much GST is inside ₹560?',
            opts: ['₹67.20', '₹60.00', '₹56.00', '₹72.00'],
            ans: 'B',
            exp: 'Base = 560 / 1.12 = ₹500 -> GST = ₹60.',
            hint: '560 − (560 / 1.12).'
          },
          {
            q: 'Why does offering a 20% flat discount on a 25% gross-margin product wreck profitability?',
            opts: ['Inventory vanishes', 'Margin shrinks from 25% down to ~6.25%, needing 4x sales volume just to earn the same rupees', 'Tax doubles', 'Rent drops'],
            ans: 'B',
            exp: 'Discounts come 100% out of gross profit margin.',
            hint: 'Volume needed to offset margin cut.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s1_comm',
        title: 'Professional Business & Client Communication',
        category: 'Communication',
        description: 'Draft receivables follow-up emails, CA/audit query replies, vendor onboarding letters & client advisory summaries.',
        iconName: 'FileText',
        tools: ['Email / Google Docs'],
        whereUsed: ['Accounts Receivable Collections', 'Client Servicing', 'Audit Coordination'],
        englishChannel: 'Kara Ronin / Business English Pod',
        hindiChannel: 'Skillopedia / Awal',
        searchTopic: 'Accounts Receivable Follow Up Email Audit Query Reply Writing',
        lessonIds: ['bcom_s1_cm1', 'bcom_s1_cm2', 'bcom_s1_cm3'],
        lessonTitles: [
          'Polite Firm Payment Follow-Ups & Reconciliation Emails',
          'Answering Auditor & Tax Queries with Structured Evidence',
          'Client Advisory Briefs: Explaining Numbers in Plain English'
        ],
        summaries: [
          'Write polite 7-day, 30-day, and escalation collection emails attaching invoice numbers and bank details.',
          'Respond to audit/compliance queries clearly by attaching tagged ledger extracts and reconciliations.',
          'Translate tax and P&L jargon into plain, actionable guidance small business owners actually grasp.'
        ],
        concepts: [
          'Collection emails recover cash faster when they attach the PDF invoice, mention exact overdue days, and ask for a specific remittance date—never vague complaints.',
          'Auditors love structured numbered replies: "Query #3 -> Finding -> Supporting Invoice # -> Adjusted Ledger Attached".',
          'Clients hire accountants who explain WHY cash dropped despite high sales in simple non-technical English.'
        ],
        whyImportant: 'Accountants who communicate clearly with clients and auditors grow rapidly into Senior Accountants and Finance Managers.',
        codeOrFormula: [
          'Collection Cadence:\nDue -3 Days: Gentle Reminder | +7 Days: Attach Invoice & Ask Payment Date | +30 Days: Escalate Account Hold',
          'Audit Reply Table:\n[Query ID | Auditor Question | Ledger/Invoice Ref | Resolution Status]',
          'Plain-English Bridge:\nJargon: "Negative Working Capital Cycle" -> Plain: "Your receivables are taking 22 days longer to collect than vendor credit."'
        ],
        keyTerms: [
          ['Dunning / Collection Cadence', 'Structured escalation sequence recovering overdue receivables politely without losing clients.'],
          ['Audit Trail Attachment', 'Linking every written explanation to specific PDF vouchers, UTRs, or ledger pages.'],
          ['Jargon Translation', 'Converting statutory/accounting terms into crisp cash-impact advice for business owners.'],
          ['Confirmation Letter', 'Formal year-end balance verification sent to debtors, creditors, or banks.']
        ],
        branches: [
          ['AR Collections', ['Invoice # & Due Date', 'Polite Persistence', 'Payment Date Ask']],
          ['Audit Replies', ['Numbered Indexing', 'Supporting Proof', 'Clear Cut-Off Dates']],
          ['Client Advisory', ['Cash vs Profit Story', 'Tax Deadlines', 'Action Options']],
          ['Formal Letters', ['Balance Confirmation', 'Vendor Onboarding', 'Fee Proposals']]
        ],
        realLife: [
          'Recovering ₹1,85,000 overdue from a B2B client via a respectful itemized statement email.',
          'Closing 6 statutory auditor queries in one organized email instead of 14 scattered chats.',
          'Explaining GST input mismatch risk clearly to a retail store owner.'
        ],
        mistakes: [
          'Sending angry collection emails before checking whether the customer already paid under an unapplied NEFT credit.',
          'Attaching unlabelled files named "Scan1.pdf" in audit responses.'
        ],
        practicalGoals: [
          'Draft a 2-step overdue invoice reminder email sequence (Day +7 polite vs Day +30 firm escalation).',
          'Structure a clean 3-item Audit Query Response table with clear file naming conventions.',
          'Rewrite 3 technical accounting paragraphs into crisp client-friendly plain English.'
        ],
        expectedOutputs: [
          'Polite, firm AR follow-up templates ready for business use.',
          'Indexed Audit Query Reply table.',
          'Plain-English 100-word Client Cash Summary.'
        ],
        quizzes: [
          {
            q: 'Before sending a Day +15 overdue payment reminder to a client, what quick check avoids embarrassment?',
            opts: ['Check weather', 'Verify latest bank statement / suspense ledger to ensure payment wasn’t already received unallocated', 'Delete invoice', 'Call police'],
            ans: 'B',
            exp: 'Unmatched NEFT deposits often sit in suspense; verifying bank receipts prevents accusing paying clients.',
            hint: 'Check unallocated bank receipts first.'
          },
          {
            q: 'What essential details belong inside every Accounts Receivable reminder email?',
            opts: ['Company history', 'Invoice #, Issue/Due Date, Exact Balance Due, PDF Copy, and Bank NEFT/UPI details', 'Personal phone story', 'Font credits'],
            ans: 'B',
            exp: 'Making payment friction-free speeds settlement immediately.',
            hint: 'Remove every excuse to delay paying.'
          },
          {
            q: 'How should you format replies to 5 auditor queries?',
            opts: ['One giant paragraph', 'Numbered table matching Query # -> Explanation -> Named Supporting Attachment', 'Voice note', 'All caps'],
            ans: 'B',
            exp: 'Structured indexing cuts audit review cycles dramatically.',
            hint: 'Match auditor numbering with proof.'
          },
          {
            q: 'How do you translate "Your Days Sales Outstanding jumped from 25 to 55 days" for a busy shop owner?',
            opts: ['"DSO variance is +30"', '"On average, credit customers are now taking nearly 2 months instead of 3 weeks to pay you—squeezing your bank balance"', '"Assets increased"', '"Audit failed"'],
            ans: 'B',
            exp: 'Business owners act fast when metrics connect directly to bank cash.',
            hint: 'Connect metric to real cash flow.'
          },
          {
            q: 'Which file naming style helps teams & auditors instantly find documents?',
            opts: ['Document(1).pdf', '2025-03_Inv-402_ApexTraders_59000.pdf', 'Final_FINAL_v2.pdf', 'Scan99.jpg'],
            ans: 'B',
            exp: 'Date_DocID_Party_Amount naming makes folders searchable and audit-ready.',
            hint: 'Consistent structured naming.'
          },
          {
            q: 'What is a Debtor Balance Confirmation letter used for at financial year-end?',
            opts: ['Marketing flyer', 'Asking major customers to confirm the closing balance owed matches their books', 'Tax filing', 'Hiring staff'],
            ans: 'B',
            exp: 'External confirmations verify receivable accuracy and catch unbooked credit notes.',
            hint: 'Independent year-end verification.'
          },
          {
            q: 'When informing a client of a pending tax penalty risk, what tone works best?',
            opts: ['Panic and blame', 'Calm, factual explanation of deadline + exact amount + immediate action needed today', 'Hide until next month', 'Sarcasm'],
            ans: 'B',
            exp: 'Calm urgency drives quick client cooperation without panic.',
            hint: 'Factual + urgent + solution.'
          },
          {
            q: 'Why always send a quick email summary after resolving a billing dispute over phone?',
            opts: ['Creates written agreement preventing future disputes over agreed credit note amounts', 'Wastes storage', 'Delays closing', 'Unnecessary'],
            ans: 'A',
            exp: 'Written confirmation protects both buyer and supplier records.',
            hint: 'Written confirmation.'
          },
          {
            q: 'Which sign-off question prompts concrete payment commitment in a collection email?',
            opts: ['"Hope you are well"', '"Could you confirm the scheduled payment date for Invoice #88 by Thursday?"', '"Why no reply?"', '"Read attached"'],
            ans: 'B',
            exp: 'Asking for a specific payment date secures an actionable commitment.',
            hint: 'Specific date request.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s1_banking',
        title: 'Banking Operations, Payment Rails & Treasury Basics',
        category: 'Finance & Accounting',
        description: 'Understand NEFT, RTGS, IMPS, UPI settlement, cheque clearing (CTS), Working Capital CC/OD limits & FX fees.',
        iconName: 'Building2',
        tools: ['Bank Reconciliation Samples', 'Cash Flow Tracker'],
        whereUsed: ['Corporate Treasury', 'Banking Operations', 'Accounts Payable', 'FinTech'],
        englishChannel: 'Corporate Finance Institute / RBI Educates',
        hindiChannel: 'CA Rachana Ranade / Banking Basics Hindi',
        searchTopic: 'NEFT RTGS IMPS UPI CC OD Working Capital Banking Operations',
        lessonIds: ['bcom_s1_bk1', 'bcom_s1_bk2', 'bcom_s1_bk3'],
        lessonTitles: [
          'Indian Payment Rails (NEFT, RTGS, IMPS, UPI) & Settlement Cycles',
          'Cash Credit (CC), Overdraft (OD) & Cheque Clearing Risks',
          'Vendor Payout Batches, Maker-Checker Controls & Bank Charges Audit'
        ],
        summaries: [
          'Choose optimal payment rails by ticket size/urgency (RTGS for ≥₹2L instant gross settlement, NEFT/IMPS/UPI).',
          'Manage daily Cash Credit / Overdraft drawing power so interest charges drop cleanly.',
          'Implement Maker-Checker payment approvals and spot hidden bank forex/penal charges.'
        ],
        concepts: [
          'RTGS settles high-value transfers (minimum ₹2 Lakh) immediately in real time on gross basis, while NEFT clears 24x7 in half-hourly batches.',
          'Overdraft (OD) and Cash Credit (CC) charge interest ONLY on the amount actually utilized each day—sweeping excess current-account cash into CC daily saves thousands in interest.',
          'Maker-Checker dual authorization ensures one staff member uploads the vendor payout file while a separate manager verifies invoice & bank details before OTP release.'
        ],
        whyImportant: 'Treasury and accounts clerks handle crores of company funds; payment rail accuracy and Maker-Checker discipline prevent costly fraud.',
        codeOrFormula: [
          'Daily OD/CC Interest = (Closing_Utilized_Balance * Annual_Interest_Rate) / 365',
          'Payment Rail Guide:\nRTGS >= ₹2,00,000 | IMPS <= ₹5,00,000 instant | NEFT: No min/max limit, 24x7 half-hourly',
          'Maker-Checker Control:\nMaker (Accountant uploads beneficiary + invoice) != Checker (Finance Lead approves UTR release)'
        ],
        keyTerms: [
          ['RTGS vs NEFT', 'Real-time high-value (≥₹2L) settlement vs 24x7 half-hourly batch transfer with no minimum.'],
          ['Cash Credit (CC) / OD', 'Revolving bank credit line secured by stock/debtors charging daily interest only on drawn balance.'],
          ['Maker-Checker Control', 'Two-person banking rule separating payment creation from final approval to stop fraud/typos.'],
          ['UTR Number', 'Unique Transaction Reference proving bank transfer execution for vendor/tax reconciliation.']
        ],
        branches: [
          ['Payment Rails', ['NEFT 24x7 Batches', 'RTGS ≥₹2L Real-Time', 'IMPS & UPI Business']],
          ['Credit Facilities', ['Overdraft (OD)', 'Cash Credit Drawing Power', 'Daily Interest Savings']],
          ['Payout Security', ['Maker-Checker Dual Auth', 'Penny-Drop Verification', 'Beneficiary Lock']],
          ['Bank Audits', ['UTR Reconciliation', 'Bounced Cheque Fees', 'Hidden Charges Check']]
        ],
        realLife: [
          'Using RTGS for an urgent ₹8.5 Lakh customs/vendor release instead of waiting for batch clearing.',
          'Verifying a new supplier’s bank IFSC & account name via ₹1 penny-drop check before wiring ₹4,00,000.',
          'Catching ₹18,000 excess OD interest caused by leaving idle customer receipts inside a non-interest Current Account.'
        ],
        mistakes: [
          'Allowing the same employee who creates vendor masters to approve bank payouts alone (fraud risk!).',
          'Initiating urgent ₹50,000 RTGS transfer (RTGS requires minimum ₹2,00,000).'
        ],
        practicalGoals: [
          'Select optimal payment rails + document UTR requirements for 5 business payout scenarios.',
          'Calculate 30-day Cash Credit interest savings when sweeping ₹5,00,000 customer receipts directly into CC.',
          'Design a 5-point Maker-Checker Vendor Onboarding & Payout Checklist.'
        ],
        expectedOutputs: [
          'Payment Rail decision matrix across ticket sizes.',
          'Daily OD/CC interest calculation sheet.',
          '5-step Maker-Checker internal treasury control SOP.'
        ],
        quizzes: [
          {
            q: 'What is the minimum transfer amount required for RTGS in India?',
            opts: ['₹1', '₹50,000', '₹2,00,000 (₹2 Lakh)', '₹10,00,000'],
            ans: 'C',
            exp: 'RTGS is designed for high-value transfers starting at ₹2,00,000.',
            hint: 'Two Lakh minimum.'
          },
          {
            q: 'Why does Maker-Checker control protect corporate bank accounts?',
            opts: ['Makes fees zero', 'Separates payment preparation from final release approval, catching typos and internal fraud', 'Removes UTR numbers', 'Speeds cheque print'],
            ans: 'B',
            exp: 'Dual control prevents single-person embezzlement or wrong-account transfers.',
            hint: 'Four-eyes principle.'
          },
          {
            q: 'How is interest calculated on a business Overdraft / Cash Credit (CC) account?',
            opts: ['On the full sanctioned limit even if unused', 'Daily on the actual closing utilized debit balance only', 'Flat ₹1,000/month', 'Zero interest'],
            ans: 'B',
            exp: 'Depositing receipts directly into CC cuts daily interest immediately.',
            hint: 'Pay only for utilized balance each day.'
          },
          {
            q: 'What is a "Penny-Drop" bank verification?',
            opts: ['Counting coins in petty cash', 'Sending ₹1 electronically to confirm the vendor’s legal account holder name matches before large payouts', 'Checking ATMs', 'Bank penalty'],
            ans: 'B',
            exp: 'Verifies live beneficiary account ownership before wiring big invoices.',
            hint: '₹1 account verification.'
          },
          {
            q: 'Which code is always needed alongside Bank Account Number for NEFT/RTGS payouts?',
            opts: ['HSN Code', '11-character IFSC Code', 'PIN Code', 'SAC Code'],
            ans: 'B',
            exp: 'Indian Financial System Code (IFSC) identifies exact bank and branch.',
            hint: '11-character bank branch code.'
          },
          {
            q: 'If a supplier claims they never received your ₹1,45,000 NEFT payout, what proof settles the query immediately?',
            opts: ['Screenshot of Excel', 'Bank UTR (Unique Transaction Reference) number & settlement advice', 'Printout of invoice', 'Phone call'],
            ans: 'B',
            exp: 'Both banks trace exact inter-bank settlement instantly via UTR.',
            hint: 'Unique Transaction Reference.'
          },
          {
            q: 'What happens if a customer’s cheque bounces (dishonored) after already being credited provisionally in Cash Book?',
            opts: ['Nothing', 'Must pass a reverse entry debiting Customer A/c + any bank return charges', 'Credit Sales again', 'Ignore in BRS'],
            ans: 'B',
            exp: 'Dishonored cheques restore the customer’s receivable balance and record bank penalty recovery.',
            hint: 'Reverse receipt entry.'
          },
          {
            q: 'Which payment rail runs 24x7 in half-hourly batches with NO minimum rupee limit?',
            opts: ['RTGS', 'NEFT', 'Demand Draft', 'CTS Cheque'],
            ans: 'B',
            exp: 'NEFT operates 24x7x365 without minimum limit restrictions.',
            hint: 'National Electronic Funds Transfer.'
          },
          {
            q: 'What does "Drawing Power (DP)" govern in a Cash Credit facility?',
            opts: ['Office electricity', 'Maximum loan usable based on current eligible Stock & Debtors minus margin', 'CEO salary', 'GST slab'],
            ans: 'B',
            exp: 'Banks cap CC utilization to monthly DP statements of Stock + Receivables.',
            hint: 'Backed by Stock & Debtors statements.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    subtitle: 'Advanced Excel for Accounting, Accounting Expert Practicals, Costing, Schedule III Reporting, Biz Stats & AI Audit Writing',
    modules: [
      buildCompactCourse({
        id: 'bcom_s2_adv_excel',
        title: 'Advanced Excel for Accounting & Reconciliation',
        category: 'Spreadsheets & Data',
        description: 'Master SUMPRODUCT weighted allocations, Power Query bank-to-book matching, Pivot variance views & audit-proof models.',
        iconName: 'FileSpreadsheet',
        tools: ['Microsoft Excel', 'Power Query'],
        whereUsed: ['Financial Close', 'Audit Firms', 'Tax Reconciliation', 'Cost Accounting'],
        englishChannel: 'Leila Gharani / ExcelIsFun',
        hindiChannel: 'Accounting Masterclass / The Coding Box',
        searchTopic: 'Advanced Excel for Accountants Reconciliation Power Query SUMPRODUCT',
        lessonIds: ['bcom_s2_ae1', 'bcom_s2_ae2', 'bcom_s2_ae3'],
        lessonTitles: [
          'SUMPRODUCT, INDEX-MATCH & Multi-Criteria Ledger Matching',
          'Power Query for Bank Statement & GSTR-2B Merge Reconciliation',
          'Audit-Proofing Workbooks: Control Totals, Locking & Macro Hygiene'
        ],
        summaries: [
          'Combine INDEX-MATCH, SUMPRODUCT, and wildcards to match partial narration keys and allocate shared costs cleanly.',
          'Automate matching Purchase Register vs Vendor/GSTR exports using Power Query Left-Anti Joins.',
          'Lock formula cells, hide zero-error displays cleanly, and build automated Summary Control Checks.'
        ],
        concepts: [
          'Power Query "Left Anti Join" returns ONLY rows present in your Purchase Books that are MISSING from the Vendor/GSTR-2B portal export—automating hours of manual ticking in 2 clicks!',
          'SUMPRODUCT multiplies corresponding arrays (e.g., Hours × Hourly Cost Rate across 50 staff) in one clean formula without cluttering helper columns.',
          'Audit-ready workbooks protect formula cells while leaving input cells unlocked so junior teammates never accidentally type over formulas.'
        ],
        whyImportant: 'Manual reconciliation in VLOOKUP breaks on 50,000 rows; Power Query + Advanced Excel cuts month-end close from 4 days to 2 hours.',
        codeOrFormula: [
          '=SUMPRODUCT(Hours_Range, Hourly_Rate_Range) / SUM(Hours_Range)',
          'Power Query Join Kinds:\nLeft Anti Join -> Rows in Books ONLY (Missing on Portal)\nRight Anti Join -> Rows on Portal ONLY (Unbooked Bills)',
          'Partial Match Lookup:\n=XLOOKUP("*"&Inv_Num&"*", Bank_Narration, Bank_Amt, "Unmatched", 2)'
        ],
        keyTerms: [
          ['Left Anti Join', 'Power Query merge returning strictly unmatched rows from your primary accounting table.'],
          ['SUMPRODUCT', 'Multiplies array columns pairwise and sums them cleanly—ideal for weighted averages & payroll allocations.'],
          ['Wildcard Matching (*)', 'Matches an invoice number embedded inside a longer bank narration string.'],
          ['Cell Protection', 'Locking formula cells + protecting worksheet while leaving blue input cells editable.']
        ],
        branches: [
          ['Advanced Formulas', ['SUMPRODUCT Arrays', 'Wildcard XLOOKUP', 'ABS Tolerance Checks']],
          ['Power Query Recon', ['Left Anti Join', 'Right Anti Join', 'Composite Key Merge']],
          ['Cost Allocations', ['Dept Headcount Split', 'Floor Area Allocation', 'Weighted Tax Rates']],
          ['Audit Protection', ['Lock Formulas', 'Trace Precedents', 'Summary Check Banner']]
        ],
        realLife: [
          'Using Power Query Anti-Joins to pinpoint 14 missing supplier bills out of 1,200 monthly invoices.',
          'Matching bank deposit ₹82,450 using Wildcard XLOOKUP searching for invoice ref inside HDFC narration text.',
          'Allocating shared ₹2,40,000 corporate rent across 4 store divisions cleanly via SUMPRODUCT.'
        ],
        mistakes: [
          'Merging on Invoice Number alone when two different vendors both use "INV-001"—always build a Vendor_GSTIN + Invoice_No composite key!',
          'Sharing unprotected Excel templates where clients overwrite formula totals.'
        ],
        practicalGoals: [
          'Use Wildcard XLOOKUP + ABS difference to match 8 bank receipts against customer invoices.',
          'Simulate a Books vs Portal composite-key merge identifying 2 missing-on-portal and 1 unbooked-in-books bills.',
          'Apply worksheet protection locking formula columns while keeping input columns editable.'
        ],
        expectedOutputs: [
          'Automated bank-to-ledger reconciliation flagging exact vs missing matches.',
          'Exception list split cleanly into Missing in Books vs Missing on Portal.',
          'Protected Excel template preventing accidental formula deletion.'
        ],
        quizzes: [
          {
            q: 'Which Power Query join finds ONLY purchase invoices recorded in your books that are MISSING from GSTR-2B?',
            opts: ['Inner Join', 'Left Anti Join (Books on Left)', 'Full Outer Join', 'Cross Join'],
            ans: 'B',
            exp: 'Left Anti Join keeps only left-table rows with zero match on the right.',
            hint: 'Anti = unmatched rows only.'
          },
          {
            q: 'Why merge Books vs GSTR-2B using a composite key (Vendor_GSTIN + Invoice_No) instead of Invoice_No alone?',
            opts: ['Looks longer', 'Different suppliers can both issue "INV-001", causing false cross-vendor matches', 'Power Query bans short keys', 'Saves RAM'],
            ans: 'B',
            exp: 'Vendor GSTIN + Invoice Number guarantees unique invoice identification.',
            hint: 'Avoid collision of common invoice numbers.'
          },
          {
            q: 'What match_mode argument in XLOOKUP enables searching "*INV402*" inside messy bank narrations?',
            opts: ['0', '2 (Wildcard character match)', '-1', '1'],
            ans: 'B',
            exp: 'match_mode = 2 turns on * and ? wildcards in XLOOKUP.',
            hint: 'Wildcard mode in XLOOKUP.'
          },
          {
            q: 'What does =SUMPRODUCT(Qty_Range, Cost_Range) compute cleanly without helper columns?',
            opts: ['Average qty', 'Total weighted cost sum across all rows', 'Minimum cost', 'Unique count'],
            ans: 'B',
            exp: 'Multiplies each quantity by its unit cost and sums the products.',
            hint: 'Sum of pairwise products.'
          },
          {
            q: 'Before turning on Protect Sheet so users cannot delete formulas, what must you set on the BLUE input cells?',
            opts: ['Font bold', 'Uncheck "Locked" under Format Cells -> Protection', 'Delete borders', 'Hide rows'],
            ans: 'B',
            exp: 'All cells default to Locked; unlock input cells first so Protect Sheet locks only formulas.',
            hint: 'Unlock inputs before protecting sheet.'
          },
          {
            q: 'Which Excel Auditing shortcut highlights every cell feeding into an active formula?',
            opts: ['Trace Precedents (Alt+M+P)', 'Spell Check', 'Flash Fill', 'Merge & Center'],
            ans: 'A',
            exp: 'Trace Precedents draws visual arrows to every input cell referenced by a formula.',
            hint: 'Formula Auditing -> Precedents.'
          },
          {
            q: 'Why add a leading/trailing whitespace & uppercase step in Power Query before matching invoice IDs?',
            opts: ['Changes tax rate', '"inv-10 " and "INV-10" fail exact matches unless normalized first', 'Sorts descending', 'Prints labels'],
            ans: 'B',
            exp: 'Case and stray space differences cause false reconciliation mismatches.',
            hint: 'Normalize text keys before joining.'
          },
          {
            q: 'What does a Right Anti Join reveal in Books (Left) vs Bank Statement (Right)?',
            opts: ['Matched entries', 'Bank statement debits/credits NOT yet recorded in your Books', 'Books entries missing from bank', 'Total balance'],
            ans: 'B',
            exp: 'Right Anti keeps only unmatched right-side (Bank) entries—great for catching bank charges or direct customer NEFTs.',
            hint: 'Unmatched items on the right table.'
          },
          {
            q: 'Why avoid leaving #N/A unaddressed inside summary calculation ranges?',
            opts: ['One #N/A propagates and breaks downstream =SUM() totals across the entire sheet', 'Makes font blue', 'Slows keyboard', 'Nothing'],
            ans: 'A',
            exp: 'SUM over a range containing #N/A returns #N/A unless wrapped cleanly in IFERROR/XLOOKUP fallback.',
            hint: 'Errors cascade upward into totals.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s2_acct_expert',
        title: 'Accounting Expert: Adjustments, Depreciation & Final Accounts',
        category: 'Finance & Accounting',
        description: 'Accounting Expert practical training: Provision for Doubtful Debts, WDV vs SLM Depreciation, Accruals & Audit Closing.',
        iconName: 'BookOpen',
        tools: ['Excel Closing Worksheet'],
        whereUsed: ['Year-End Closing', 'Statutory Audit Prep', 'Corporate Controlling'],
        englishChannel: 'Accounting Stuff / Farhat Accounting',
        hindiChannel: 'Accounting Expert / Accounting Masterclass',
        searchTopic: 'Accounting Adjustments Provision Doubtful Debts WDV Depreciation Accounting Expert',
        lessonIds: ['bcom_s2_ax1', 'bcom_s2_ax2', 'bcom_s2_ax3'],
        lessonTitles: [
          'Accrual Cut-Off Testing: Unbilled Revenue, Prepaid & Provisions',
          'Depreciation Schedules (SLM vs WDV) & Asset Disposal Gain/Loss',
          'Bad Debts Written Off vs Provision for Doubtful Debts & Closing'
        ],
        summaries: [
          'Verify March-April year-end cut-off entries so revenue and expenses land in the exact financial year.',
          'Build fixed asset registers computing Straight-Line vs Written Down Value depreciation and profit/loss on asset sale.',
          'Reconcile Opening Provision + Bad Debts + New 5% Closing Provision cleanly without double-counting.'
        ],
        concepts: [
          'Cut-Off Audit means checking March 28–April 5 dispatches: if goods shipped April 2, revenue belongs in next year even if advance arrived March 30.',
          'WDV (Written Down Value) charges higher depreciation in early asset years when machines wear/obsolesce fastest, matching Income Tax Act block concepts.',
          'Provision for Doubtful Debts follows Conservatism: anticipate likely debtor defaults via an allowance reserve while keeping gross debtor ledger intact.'
        ],
        whyImportant: 'Year-end adjustments and Fixed Asset Registers are the #1 practical hurdle for B.Com graduates entering audit or accounts executive roles.',
        codeOrFormula: [
          'WDV Depreciation Year N = Carrying_Book_Value_Start * WDV_Rate_%\nSale Gain/Loss = Sale_Proceeds - Carrying_Book_Value_On_Sale_Date',
          'P&L Bad Debt Charge = Bad_Debts_Written_Off + Closing_Provision_Required - Opening_Provision',
          'Net_Debtors_On_BS = Gross_Debtors - Further_Bad_Debts - Closing_Provision'
        ],
        keyTerms: [
          ['Cut-Off Testing', 'Verifying year-end March transactions are booked in the exact period risk/reward transferred.'],
          ['WDV (Written Down Value)', 'Diminishing balance depreciation applying fixed % each year to remaining book value.'],
          ['Provision for Doubtful Debts', 'Contra-asset reserve anticipating uncollectible receivables under prudence concept.'],
          ['Fixed Asset Register (FAR)', 'Itemized log tracking asset cost, purchase date, accumulated depreciation & net book value.']
        ],
        branches: [
          ['Cut-Off & Accruals', ['Unbilled Revenue', 'Accrued Expenses', 'Prepaid Amortization']],
          ['Fixed Asset Register', ['SLM vs WDV Math', 'Mid-Year Pro-Rata', 'Disposal Gain/Loss']],
          ['Debtor Provisions', ['Actual Bad Debts', '5% Provision Rule', 'Net Realizable Debtors']],
          ['Audit Close', ['Extended Trial Balance', 'Adjustment Journal', 'Closing Tie-Out']]
        ],
        realLife: [
          'Calculating exact profit/loss when selling a 2-year-old delivery van bought at ₹6,00,000 for ₹3,80,000.',
          'Computing pro-rata 6-month depreciation on laptops purchased October 1.',
          'Adjusting March warehouse rent billed April 4 so FY profit isn’t overstated.'
        ],
        mistakes: [
          'Charging full 12-month depreciation on an asset bought in January (must pro-rate days/months!).',
          'Computing Provision % BEFORE deducting further confirmed bad debts from Gross Debtors.'
        ],
        practicalGoals: [
          'Build a 4-asset Fixed Asset Register in Excel computing pro-rata WDV depreciation and 1 asset disposal.',
          'Solve a Doubtful Debts adjustment linking Opening Provision, Further Bad Debts, and 5% New Provision.',
          'Assemble an Extended Trial Balance (Unadjusted -> Adjustments -> Adjusted P&L & BS).'
        ],
        expectedOutputs: [
          'Error-free Excel Fixed Asset Register showing Opening, Additions, Depreciation, Disposals & Closing Net Block.',
          'Clean Bad Debt & Provision reconciliation schedule.',
          'Balanced Extended Trial Balance tying P&L Net Profit into Balance Sheet Equity.'
        ],
        quizzes: [
          {
            q: 'A ₹2,00,000 machine depreciates at 20% WDV p.a. What is Year-2 depreciation?',
            opts: ['₹40,000', '₹32,000 (20% of ₹1,60,000)', '₹36,000', '₹20,000'],
            ans: 'B',
            exp: 'Year 1 dep = 40,000 -> Carrying Value = 1,60,000 -> Year 2 dep = 20% × 1,60,000 = ₹32,000.',
            hint: 'Apply rate to remaining carrying value.'
          },
          {
            q: 'Gross Debtors = ₹1,05,000. Further Bad Debts = ₹5,000. Maintain 5% Provision for Doubtful Debts. Closing Provision is:',
            opts: ['₹5,250', '₹5,000 (5% of remaining ₹1,00,000 good/doubtful debtors)', '₹10,000', '₹4,750'],
            ans: 'B',
            exp: 'Always deduct confirmed Further Bad Debts first (1,05,000 − 5,000 = 1,00,000), then apply 5% = ₹5,000.',
            hint: 'Subtract confirmed bad debts before % provision.'
          },
          {
            q: 'An asset with Original Cost ₹1,00,000 and Accumulated Depreciation ₹65,000 is sold for ₹42,000. Gain/Loss is:',
            opts: ['₹58,000 Loss', '₹7,000 Gain on Disposal', '₹23,000 Loss', '₹42,000 Gain'],
            ans: 'B',
            exp: 'Carrying Book Value = 1,00,000 − 65,000 = ₹35,000. Sold for ₹42,000 -> ₹7,000 Gain.',
            hint: 'Compare proceeds vs Net Book Value.'
          },
          {
            q: 'Equipment is bought on 1 Oct (FY ends 31 Mar) for ₹1,20,000 at 10% SLM p.a. First-year depreciation is:',
            opts: ['₹12,000', '₹6,000 (6/12 months pro-rata)', '₹3,000', '₹10,000'],
            ans: 'B',
            exp: 'Used for 6 months (Oct–Mar) -> 1,20,000 × 10% × 6/12 = ₹6,000.',
            hint: 'Pro-rate for 6 months.'
          },
          {
            q: 'Which accounting principle justifies creating a Provision for Doubtful Debts?',
            opts: ['Going Concern', 'Prudence / Conservatism (anticipate expected losses, never unrealized gains)', 'Money Measurement', 'Dual Aspect only'],
            ans: 'B',
            exp: 'Conservatism ensures receivables aren’t overstated above recoverable cash value.',
            hint: 'Anticipate expected credit losses.'
          },
          {
            q: 'If Opening Provision was ₹8,000, Bad Debts written off = ₹3,000, and New Closing Provision needed = ₹6,000, net P&L charge is:',
            opts: ['₹9,000', '₹1,000 Debit (3,000 + 6,000 − 8,000)', '₹6,000', '₹8,000'],
            ans: 'B',
            exp: 'Total required (3,000 + 6,000 = 9,000) minus existing opening reserve (8,000) = ₹1,000 extra P&L charge.',
            hint: 'Bad Debts + Closing Prov − Opening Prov.'
          },
          {
            q: 'Goods invoiced on March 30 leave the factory warehouse only on April 3 under FOB Destination terms. Which FY owns the revenue?',
            opts: ['FY ending March 31', 'Next FY starting April 1 (delivery/risk transferred in April)', 'Split 50/50', 'Neither'],
            ans: 'B',
            exp: 'Cut-off rules recognize revenue when control/risk transfers to the buyer.',
            hint: 'Control transferred in April.'
          },
          {
            q: 'What is "Unbilled Revenue"?',
            opts: ['Fake sales', 'Service already delivered before March 31 whose formal invoice is raised in early April', 'Customer deposit', 'GST penalty'],
            ans: 'B',
            exp: 'Accrual accounting books earned March service revenue as Accrued/Unbilled Revenue Asset.',
            hint: 'Earned in March, invoiced in April.'
          },
          {
            q: 'Why maintain an itemized Fixed Asset Register (FAR) instead of one lump "Machinery ₹50L" ledger?',
            opts: ['Tracks individual serial numbers, locations, pro-rata depreciation, and exact book value when one item is scrapped/sold', 'Looks pretty', 'Required for UPI', 'Avoids GST'],
            ans: 'A',
            exp: 'Without an item-level FAR, computing disposal gain/loss or verifying physical existence during audit is impossible.',
            hint: 'Audit trail & disposal tracking.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s2_costing',
        title: 'Costing Spreadsheets, Job Costing & Break-Even Analysis',
        category: 'Finance & Accounting',
        description: 'Build Excel Cost Sheets, Overhead Absorption schedules, CVP Break-Even calculators & Make-or-Buy decisions.',
        iconName: 'TrendingUp',
        tools: ['Excel Costing Model'],
        whereUsed: ['Manufacturing Finance', 'Pricing Teams', 'D2C Operations', 'Cost Audit'],
        englishChannel: 'Edspira / Accounting Stuff',
        hindiChannel: 'Accounting Masterclass / Cost Accounting Hindi',
        searchTopic: 'Cost Sheet CVP Break Even Make or Buy Excel Tutorial',
        lessonIds: ['bcom_s2_cs1', 'bcom_s2_cs2', 'bcom_s2_cs3'],
        lessonTitles: [
          'Dynamic Excel Cost Sheet: Prime Cost, Factory & Total Cost',
          'CVP & Multi-Product Break-Even Analysis with Margin of Safety',
          'Relevant Costing: Make-or-Buy & Special Order Pricing Decisions'
        ],
        summaries: [
          'Classify Direct Material/Labor (Prime Cost) vs Factory, Admin, and Selling Overheads cleanly in Excel.',
          'Calculate P/V Ratio, Break-Even Sales ₹, Target Profit Volume, and Margin of Safety %.',
          'Ignore irrelevant Sunk Costs when deciding Make-vs-Buy or accepting spare-capacity export orders.'
        ],
        concepts: [
          'Cost Sheet gives exact unit production cost so pricing teams never quote below full cost unintentionally.',
          'Margin of Safety = (Actual Sales − Break-Even Sales) / Actual Sales. Higher Margin of Safety cushions revenue dips.',
          'Sunk Costs (last year’s machine purchase) never change across today’s Make vs Buy choices—only Incremental/Avoidable costs decide.'
        ],
        whyImportant: 'Cost and management accounting drives manufacturing, FMCG, and pricing analyst interviews.',
        codeOrFormula: [
          'Prime_Cost = Direct_Material + Direct_Labor + Direct_Exp\nWorks_Cost = Prime_Cost + Factory_Overhead',
          'PV_Ratio = Contribution / Sales\nBEP_Rupees = Fixed_Cost / PV_Ratio\nMargin_of_Safety_% = (Actual_Sales - BEP_Sales) / Actual_Sales',
          'Make_vs_Buy: Compare Incremental Variable Cost + Avoidable Fixed Cost vs Outsourcing Quote'
        ],
        keyTerms: [
          ['Prime Cost', 'Sum of all direct traceable manufacturing inputs (Direct Material + Labor + Direct Expenses).'],
          ['P/V Ratio (Contribution Ratio)', 'Contribution divided by Sales—every ₹1 extra sales adds this fraction toward fixed costs/profit.'],
          ['Margin of Safety', 'Cushion by which actual sales can drop before hitting zero-profit break-even.'],
          ['Sunk Cost', 'Past irrecoverable expenditure that must be ignored in forward Make-or-Buy choices.']
        ],
        branches: [
          ['Cost Classification', ['Prime Cost', 'Factory Overheads', 'COGS & Total Cost']],
          ['CVP & Break-Even', ['P/V Ratio', 'BEP Units & ₹', 'Target Profit Volume']],
          ['Safety & Sensitivity', ['Margin of Safety %', 'Operating Leverage', 'Multi-Product Mix']],
          ['Decision Costing', ['Sunk vs Relevant', 'Make vs Buy', 'Spare Capacity Orders']]
        ],
        realLife: [
          'Deciding whether to accept a ₹280/unit bulk export order on idle evening shift capacity when variable cost is ₹220/unit.',
          'Calculating how much Margin of Safety a café holds before monsoon footfall dip creates losses.',
          'Comparing in-house delivery riders vs outsourcing per-order logistics.'
        ],
        mistakes: [
          'Including unavoidable Fixed Factory Rent when judging a spare-capacity Make-vs-Buy quote.',
          'Counting Sunk R&D spend in deciding whether to continue or drop a product line.'
        ],
        practicalGoals: [
          'Build an automated Excel Cost Sheet computing Prime Cost, Works Cost, Cost per Unit, and 20% Profit Quote.',
          'Compute P/V Ratio, BEP Sales ₹, Sales for ₹2L Target Profit, and Margin of Safety % in Excel.',
          'Evaluate a Make-vs-Buy component case separating Relevant vs Sunk costs.'
        ],
        expectedOutputs: [
          'Dynamic Excel Cost Sheet calculating unit selling price.',
          'CVP Break-Even & Target Profit model.',
          'Relevant Cost comparison selecting Make vs Outsource cleanly.'
        ],
        quizzes: [
          {
            q: 'Which items add up to Prime Cost?',
            opts: ['Factory Rent + Sales Ads', 'Direct Materials + Direct Labor + Direct Expenses', 'Admin Salaries + Tax', 'Opening + Closing Stock'],
            ans: 'B',
            exp: 'Prime Cost covers all direct production inputs.',
            hint: 'All Direct costs.'
          },
          {
            q: 'Sales = ₹10,00,000, Variable Costs = ₹6,00,000, Fixed Costs = ₹2,40,000. What is P/V Ratio?',
            opts: ['60%', '40%', '24%', '16%'],
            ans: 'B',
            exp: 'Contribution = 10L − 6L = ₹4L -> P/V Ratio = 4L / 10L = 40%.',
            hint: 'Contribution ÷ Sales.'
          },
          {
            q: 'Using the same data (P/V = 40%, Fixed Cost = ₹2,40,000), what is Break-Even Sales in rupees?',
            opts: ['₹4,00,000', '₹6,00,000', '₹8,00,000', '₹2,40,000'],
            ans: 'B',
            exp: 'BEP ₹ = 2,40,000 / 0.40 = ₹6,00,000.',
            hint: 'Fixed Cost ÷ P/V Ratio.'
          },
          {
            q: 'And what is Margin of Safety % (Actual ₹10L vs BEP ₹6L)?',
            opts: ['60%', '40%', '25%', '16%'],
            ans: 'B',
            exp: '(10L − 6L) / 10L = 40% sales cushion before losses start.',
            hint: '(Actual − BEP) ÷ Actual.'
          },
          {
            q: 'When deciding whether to Make a component in-house or Buy from a supplier, which cost is IRRELEVANT?',
            opts: ['Direct material cost saved', 'Vendor quote price', 'Past Sunk Cost of a 5-year-old non-sellable machine', 'Avoidable supervisor salary'],
            ans: 'C',
            exp: 'Past sunk costs cannot be recovered regardless of today’s decision.',
            hint: 'Irrecoverable historical expense.'
          },
          {
            q: 'A factory has idle night-shift capacity. Normal price is ₹500, Variable cost is ₹310, Allocated Fixed Rent is ₹100. Should it accept a one-time export order at ₹360 (no cannibalization)?',
            opts: ['No, ₹360 < ₹410 full cost', 'Yes, earns +₹50/unit positive contribution toward existing fixed costs', 'No, unless price is ₹500', 'Zero profit'],
            ans: 'B',
            exp: 'Since fixed rent is already paid and capacity is idle, ₹360 > ₹310 variable cost adds ₹50/unit profit!',
            hint: 'Compare special price against incremental variable cost.'
          },
          {
            q: 'How do you find Sales ₹ needed to earn a Target Profit of ₹1,60,000 (Fixed = ₹2,40,000, P/V = 40%)?',
            opts: ['₹6,00,000', '₹10,00,000', '₹4,00,000', '₹8,00,000'],
            ans: 'B',
            exp: '(Fixed Cost + Target Profit) / P/V = (2,40,000 + 1,60,000) / 0.40 = ₹10,00,000.',
            hint: '(FC + Target Profit) ÷ P/V Ratio.'
          },
          {
            q: 'Why does high Operating Leverage (high Fixed Costs, low Variable Costs) amplify both booms and downturns?',
            opts: ['High P/V ratio swings profit steeply once past break-even', 'Variable cost is infinite', 'Fixed cost disappears', 'Taxes drop'],
            ans: 'A',
            exp: 'Software/airlines earn huge incremental margin after fixed break-even, yet bleed quickly if sales drop.',
            hint: 'Fixed-cost structure magnifies profit swings.'
          },
          {
            q: 'Why exclude selling & distribution commissions from Factory Works Cost?',
            opts: ['They are post-manufacturing period costs, not factory production cost of inventory', 'They are fixed assets', 'They reduce tax', 'Excel limitation'],
            ans: 'A',
            exp: 'Inventory valuation only includes factory/manufacturing conversion costs.',
            hint: 'Valuation covers factory production only.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s2_fin_reporting',
        title: 'Financial Reporting & Schedule III Corporate Formats',
        category: 'Finance & Accounting',
        description: 'Prepare Schedule III Balance Sheet & Statement of P&L, Notes to Accounts, Current/Non-Current splits & Contingent Liabilities.',
        iconName: 'FileText',
        tools: ['Excel Schedule III Template', 'MCA Annual Report Extracts'],
        whereUsed: ['Corporate Accounts', 'Statutory Audit', 'Company Secretarial Support'],
        englishChannel: 'Farhat Accounting / Corporate Finance Institute',
        hindiChannel: 'Accounting Masterclass / CA Final / CS Academy',
        searchTopic: 'Schedule III Balance Sheet P&L Format Notes to Accounts Companies Act',
        lessonIds: ['bcom_s2_fr1', 'bcom_s2_fr2', 'bcom_s2_fr3'],
        lessonTitles: [
          'Schedule III Balance Sheet Structure: Equity & Liabilities vs Assets',
          'Statement of Profit & Loss, Revenue Recognition & Notes to Accounts',
          'Current vs Non-Current Rules, Reserves & Contingent Disclosures'
        ],
        summaries: [
          'Map Trial Balance ledgers accurately into vertical Companies Act Schedule III Balance Sheet groupings.',
          'Present Revenue from Operations, Finance Costs, Employee Benefits, and detailed Notes to Accounts cleanly.',
          'Classify Short-Term Borrowings vs Current Maturities of Long-Term Debt and disclose Contingent Liabilities.'
        ],
        concepts: [
          'Unlike T-shaped sole-proprietor accounts, Indian companies follow vertical Schedule III presentation with comparative previous-year columns and numbered Notes to Accounts.',
          'Current vs Non-Current depends on the 12-month operating cycle rule: a 5-year bank loan’s next 12 monthly EMIs MUST be reclassified under Current Liabilities!',
          'Pending lawsuits where outflow is possible (not probable) sit off-Balance-Sheet in Contingent Liability footnotes so investors see hidden risks.'
        ],
        whyImportant: 'Every B.Com graduate assisting corporate finalization or CA statutory audits works directly inside Schedule III groupings.',
        codeOrFormula: [
          'Schedule III Vertical Structure:\nI. Equity & Liabilities (Shareholders Funds + Non-Current Liab + Current Liab)\nII. Assets (Non-Current Assets + Current Assets)',
          'Current Maturity Rule:\nTotal Term Loan = ₹50L | Payable within next 12 months = ₹10L -> Show ₹10L in Current Borrowings + ₹40L in Long-Term Borrowings',
          'Statement of P&L:\nRevenue from Ops + Other Income - Total Expenses = PBT -> Less Tax Expense = PAT'
        ],
        keyTerms: [
          ['Schedule III Format', 'Mandatory vertical statutory Balance Sheet & P&L layout under Companies Act, 2013.'],
          ['Notes to Accounts', 'Cross-referenced schedules detailing line-item breakdowns, accounting policies & contingencies.'],
          ['Current Maturities', 'Portion of a long-term loan falling due within the next 12 months—classified as Current Liability.'],
          ['Contingent Liability', 'Potential future obligation dependent on uncertain events (e.g., pending tax appeal) disclosed in footnotes.']
        ],
        branches: [
          ['Vertical Layout', ['Shareholders Funds', 'Non-Current vs Current', 'Previous-Year Column']],
          ['P&L Presentation', ['Revenue from Ops', 'Finance Costs', 'Tax & EPS']],
          ['Notes & Schedules', ['PPE Schedule', 'Trade Payables Aging', 'Share Capital Note']],
          ['Disclosures', ['Contingent Liabilities', 'Related Party Notes', 'MSME Payables']]
        ],
        realLife: [
          'Reclassifying ₹12 Lakhs of a 5-year term loan due in the coming 12 months into Short-Term/Current Borrowings.',
          'Mapping MSME supplier overdue balances separately under Trade Payables Note.',
          'Checking why Security Deposits paid for a 3-year office lease belong under Non-Current Financial Assets.'
        ],
        mistakes: [
          'Leaving 100% of a term loan under Non-Current Liabilities without splitting next 12 months’ principal repayment.',
          'Lumping Bank FD interest into "Revenue from Operations" instead of "Other Income" for a trading firm.'
        ],
        practicalGoals: [
          'Classify 12 corporate Trial Balance accounts into exact Schedule III Balance Sheet & P&L heads.',
          'Split a ₹60L Term Loan cleanly between Non-Current and Current Maturities across Note disclosures.',
          'Draft a clean Statement of P&L with comparative FY24 vs FY25 columns and Note numbers.'
        ],
        expectedOutputs: [
          '12-item Schedule III Grouping Map with zero misclassification.',
          'Loan split schedule properly isolating 12-month current repayment.',
          'Clean vertical Statement of P&L matching Schedule III headings.'
        ],
        quizzes: [
          {
            q: 'Under Schedule III, where does a manufacturing firm report Interest earned on surplus Bank FDs?',
            opts: ['Revenue from Operations', 'Other Income', 'Capital Reserve', 'Finance Cost'],
            ans: 'B',
            exp: 'Non-core interest earned by a non-finance business belongs in Other Income.',
            hint: 'Core operations vs secondary income.'
          },
          {
            q: 'A ₹50L bank loan has ₹10L principal due within the next 12 months. How is that ₹10L shown on Balance Sheet?',
            opts: ['Long-Term Borrowings', 'Current Liabilities (Current Maturities of Long-Term Debt)', 'Reserve & Surplus', 'Cash & Equivalents'],
            ans: 'B',
            exp: 'Obligations maturing within 12 months must appear under Current Liabilities.',
            hint: '12-month liquidity rule.'
          },
          {
            q: 'How is an unresolved ₹15L income tax dispute (outcome uncertain, possible obligation) shown in Annual Reports?',
            opts: ['Deleted silently', 'Disclosed under Contingent Liabilities in Notes to Accounts', 'Added to Cash', 'Deducted from Revenue'],
            ans: 'B',
            exp: 'Possible uncertain obligations require transparent footnote disclosure.',
            hint: 'Off-balance-sheet footnote disclosure.'
          },
          {
            q: 'What does Schedule III mandate alongside current-year rupee figures on financial statements?',
            opts: ['10-year forecast', 'Comparative previous financial year figures in the adjacent column', 'Employee photos', 'Marketing slogans'],
            ans: 'B',
            exp: 'Comparative prior-period numbers allow year-over-year evaluation.',
            hint: 'Side-by-side comparison.'
          },
          {
            q: 'Where do Trade Payables overdue to MSME vendors get highlighted in Schedule III Notes?',
            opts: ['Hidden in Cash', 'Separately disclosed (Principal + Interest due) inside the Trade Payables Note', 'Revenue from Ops', 'Goodwill'],
            ans: 'B',
            exp: 'Companies Act mandates explicit MSME vendor aging/dues disclosure.',
            hint: 'Statutory MSME supplier protection.'
          },
          {
            q: 'Why is a 5-year refundable warehouse security deposit classified as Non-Current Asset?',
            opts: ['Will not convert back to cash within 12 months', 'It is an expense', 'It is inventory', 'Bank fee'],
            ans: 'A',
            exp: 'Refundable only at lease expiry >12 months away -> Non-Current.',
            hint: 'Realizable beyond 12 months.'
          },
          {
            q: 'What sits between Profit Before Tax (PBT) and Profit After Tax (PAT)?',
            opts: ['Depreciation', 'Current Tax + Deferred Tax Expense', 'Sales', 'Dividends'],
            ans: 'B',
            exp: 'PAT = PBT − Tax Expense.',
            hint: 'Tax line items.'
          },
          {
            q: 'Where are Proposed Dividends (declared after balance sheet date before AGM) disclosed under modern reporting standards?',
            opts: ['Deducted immediately as Current Liability on March 31', 'Disclosed in Notes until shareholders approve at AGM', 'Added to Sales', 'Ignored completely'],
            ans: 'B',
            exp: 'Unapproved post-year-end proposed dividends become liabilities only upon approval.',
            hint: 'Disclosed in Notes until approved.'
          },
          {
            q: 'What purpose do numbered "Notes to Accounts" serve?',
            opts: ['Optional filler', 'Contain detailed breakdowns, PPE schedules, and accounting policies referenced by main lines', 'Replace Trial Balance', 'Calculate GST'],
            ans: 'B',
            exp: 'Keeps primary BS/P&L concise 1-page summaries while giving full audit detail.',
            hint: 'Clean main summary + linked schedules.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s2_biz_stats',
        title: 'Business Statistics & Audit Sampling for Commerce',
        category: 'Data Analytics',
        description: 'Apply descriptive stats, correlation, trend lines & statistical invoice sampling techniques for practical audits.',
        iconName: 'BarChart3',
        tools: ['Excel Data Analysis / Stats Formulas'],
        whereUsed: ['Audit Sampling', 'Sales Forecasting', 'Risk Analytics', 'Inventory Stats'],
        englishChannel: 'StatQuest / ExcelIsFun',
        hindiChannel: 'Codebasics / Commerce Stats Hindi',
        searchTopic: 'Business Statistics Audit Sampling Correlation Excel Commerce',
        lessonIds: ['bcom_s2_bs1', 'bcom_s2_bs2', 'bcom_s2_bs3'],
        lessonTitles: [
          'Monetary Unit & Stratified Sampling for Ledger Audits',
          'Correlation (CORREL) vs Causation in Sales & Cost Data',
          'Moving Averages & Seasonal Index Forecasting in Commerce'
        ],
        summaries: [
          'Design representative audit samples stratifying high-value invoices (100% check) vs low-value invoices (random sample).',
          'Measure correlation between ad spend, footfall, and refunds using =CORREL() without mistaking correlation for cause.',
          'Smooth volatile weekly retail demand via Moving Averages and Seasonal Indices.'
        ],
        concepts: [
          'Auditors cannot manually vouch 2,00,000 invoices—Stratified Sampling tests 100% of mega-invoices (>₹5L) while randomly sampling smaller tiers cleanly.',
          'A +0.89 correlation between ice-cream sales and umbrella sales doesn’t mean ice cream causes rain—both move with summer/monsoon weather (confounding variable).',
          '3-Month Moving Average filters out random weekly noise so purchasing managers spot true underlying demand shifts.'
        ],
        whyImportant: 'Audit firms and commercial analytics teams rely on sampling and trend math daily rather than guessing blindly.',
        codeOrFormula: [
          '=CORREL(Marketing_Spend_Range, Revenue_Range)\n=AVERAGE(B2:B4)  /* 3-Period Moving Average */',
          'Stratified Audit Sample:\nTier 1 (>= ₹5L): Test 100% | Tier 2 (₹50k–₹5L): Random 20% | Tier 3 (< ₹50k): Random 5%',
          'Seasonal Index = Period_Average / Overall_Average_All_Periods'
        ],
        keyTerms: [
          ['Stratified Sampling', 'Splitting transactions into value/risk tiers before sampling so big errors can’t hide.'],
          ['Correlation Coefficient (r)', 'Ranges −1 to +1 measuring linear strength between two variables (=CORREL).'],
          ['Confounding Variable', 'Hidden third factor driving two seemingly correlated metrics simultaneously.'],
          ['Moving Average', 'Rolling average smoothing short-term spikes to reveal underlying trend direction.']
        ],
        branches: [
          ['Audit Sampling', ['Stratified Tiers', 'RANDBETWEEN Selection', 'Sampling Risk']],
          ['Relationships', ['Scatter Plots', 'CORREL (-1 to +1)', 'Spurious Correlation']],
          ['Time Series', ['Moving Averages', 'Seasonal Indices', 'De-Seasonalized Sales']],
          ['Error Tolerance', ['Materiality Threshold', 'Confidence Interval', 'Outlier Check']]
        ],
        realLife: [
          'Selecting an unbiased 25-invoice audit sample out of 1,500 purchase bills using =RAND() sorting + high-value stratum.',
          'Checking whether higher discount % correlates with higher customer return rate (=CORREL).',
          'Forecasting festive Q3 store staffing using seasonal sales indices.'
        ],
        mistakes: [
          'Sampling only the first 20 invoices of April ("Convenience Sampling") which misses year-end March anomalies completely!',
          'Claiming r = +0.85 proves variable X caused variable Y without domain testing.'
        ],
        practicalGoals: [
          'Stratify a 15-invoice ledger sample and pick unbiased random selections using Excel =RAND().',
          'Compute =CORREL() between Monthly Ad Spend, Discounts, and Net Revenue and interpret results.',
          'Build a 3-Month Moving Average & Seasonal Index table on 12 months of retail data.'
        ],
        expectedOutputs: [
          'Documented Stratified Audit Sample log covering high-value items cleanly.',
          'Correlation matrix with short causality caveat.',
          'Smoothed Moving Average vs Actual Sales line chart.'
        ],
        quizzes: [
          {
            q: 'Why is "testing only invoices #1 to #30 from April" poor audit sampling?',
            opts: ['Too slow', 'Biased non-random sample that misses seasonality and March year-end cut-off risks', 'Uses too much Excel RAM', 'Illegal'],
            ans: 'B',
            exp: 'Audit samples must represent the full 12-month population rather than one week.',
            hint: 'Must represent the whole year.'
          },
          {
            q: 'In Stratified Audit Sampling, how are top-tier invoices above materiality (e.g., >₹10L) handled?',
            opts: ['Ignored', 'Tested 100% while smaller value strata are sampled statistically', 'Tested 1%', 'Deleted'],
            ans: 'B',
            exp: 'Testing 100% of high-value transactions eliminates material misstatement risk efficiently.',
            hint: 'Zero miss on high-value items.'
          },
          {
            q: 'What does CORREL = -0.82 between Delivery Delay Days and Repeat Order Rate mean?',
            opts: ['Errors in Excel', 'Strong inverse relationship: longer delivery delays strongly associate with lower repeat orders', 'Positive growth', 'Zero link'],
            ans: 'B',
            exp: 'Negative correlation near −1 means as one rises, the other drops consistently.',
            hint: 'Strong negative linear association.'
          },
          {
            q: 'Why does a 3-month Moving Average lag slightly behind sudden sharp sales jumps?',
            opts: ['Formula bug', 'Blends current month equally with two older prior months', 'Ignores units', 'Uses MEDIAN'],
            ans: 'B',
            exp: 'Equal averaging smooths noise at the cost of trailing sudden turns slightly.',
            hint: 'Averages prior periods.'
          },
          {
            q: 'A Seasonal Index of 1.45 for November retail sales means:',
            opts: ['November sales run 45% ABOVE the typical monthly average', 'Sales fell 45%', '45% profit margin', '1.45% GST'],
            ans: 'A',
            exp: 'Index > 1.00 measures seasonal peak factor above baseline average.',
            hint: '1.00 is baseline average.'
          },
          {
            q: 'Which Excel function generates random decimals between 0 and 1 to shuffle an invoice list for unbiased selection?',
            opts: ['=RAND()', '=NOW()', '=PI()', '=SUM()'],
            ans: 'A',
            exp: 'Assigning =RAND() and sorting selects an unbiased random sample.',
            hint: 'Random number generator.'
          },
          {
            q: 'Why can two unrelated series (e.g., annual smartphone ownership and bakery prices) show r = +0.92?',
            opts: ['Phones bake bread', 'Both grow steadily over time (spurious time-trend correlation)', 'Excel bug', 'Negative variance'],
            ans: 'B',
            exp: 'Shared upward time trends create spurious correlation without causal link.',
            hint: 'Correlation does not prove causation.'
          },
          {
            q: 'What is "Materiality" in commercial auditing?',
            opts: ['Raw factory steel', 'Threshold rupee size below which minor errors wouldn’t alter a reader’s financial decision', 'Cash balance', 'Audit fee'],
            ans: 'B',
            exp: 'Auditors focus depth on items large enough to be material.',
            hint: 'Decision-impacting rupee size.'
          },
          {
            q: 'If 4 invoices had random sampling errors totaling ₹12,000 out of a ₹1,20,000 sample (10% error), how do auditors project total population risk?',
            opts: ['Stop testing', 'Project ~10% error rate across the sampled stratum to check against tolerable misstatement', 'Subtract ₹12,000 from cash', 'Ignore'],
            ans: 'B',
            exp: 'Projected misstatement tests whether unsampled items could exceed tolerable error.',
            hint: 'Extrapolate sample error rate.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s2_ai_writing',
        title: 'AI-Assisted Email, Audit Notes & Compliance Writing',
        category: 'AI Literacy',
        description: 'Use AI to structure management letters, summarize statutory deadlines, draft reconciliation notes & audit checklists safely.',
        iconName: 'Sparkles',
        tools: ['Gemini / ChatGPT', 'Google Docs'],
        whereUsed: ['CA Practices', 'Compliance Desks', 'Corporate Secretarial', 'Accounts Teams'],
        englishChannel: 'Jeff Su / Accounting Stuff',
        hindiChannel: 'Accounting Masterclass / SkillCourse',
        searchTopic: 'AI Audit Notes Compliance Checklist Business Writing Commerce',
        lessonIds: ['bcom_s2_aw1', 'bcom_s2_aw2', 'bcom_s2_aw3'],
        lessonTitles: [
          'Structuring Audit Working Paper Notes & Exception Summaries',
          'Drafting Clear Management Letter Points (Risk -> Impact -> Fix)',
          'Monthly Compliance Calendars & Verified Escalation Templates'
        ],
        summaries: [
          'Convert rough reconciliation bullet jottings into crisp, standardized audit workpaper memos.',
          'Frame audit observations using Observation -> Root Cause -> Financial Risk -> Actionable Recommendation.',
          'Generate clean monthly GSTR/TDS/PF reminder workflows with verified human sign-off gates.'
        ],
        concepts: [
          'Audit workpapers must let a reviewer 12 months later understand WHAT was tested, WHICH sample was picked, and WHY an exception passed or failed.',
          'Management Letters land poorly when phrased like accusations; AI helps rewrite blunt notes into constructive Risk + Impact + Fix recommendations.',
          'Always strip real PANs, bank account digits, and proprietary vendor names before polishing compliance notes externally.'
        ],
        whyImportant: 'Saves hours of tedious documentation in CA/finance roles while keeping written deliverables sharp and executive-ready.',
        codeOrFormula: [
          'Audit Finding Structure:\n1. Observation (14 of 80 bills lacked PO approval)\n2. Risk (Unauthorized spend)\n3. Recommendation (Enforce PO check in Tally/ERP)',
          'Workpaper Header:\nClient: [Redacted_Co_A] | Area: Trade Payables | Period: FY24-25 | Sample Size: 40 Bills',
          'Prompt Rule:\n"Rewrite this rough audit note in neutral professional tone preserving exact rupee figures."'
        ],
        keyTerms: [
          ['Workpaper Memo', 'Structured audit documentation recording scope, sampling logic, testing steps & conclusion.'],
          ['Management Letter', 'Formal summary to client leadership highlighting internal control gaps and fixes.'],
          ['Constructive Framing', 'Focusing on process weakness and financial risk rather than blaming individual staff.'],
          ['Sign-Off Gate', 'Mandatory human review verifying numbers, tax sections, and anonymized details before dispatch.']
        ],
        branches: [
          ['Workpaper Notes', ['Scope & Sample Size', 'Tick-Mark Legend', 'Test Conclusion']],
          ['Control Findings', ['Observation Fact', 'Risk & Exposure', 'Practical Fix']],
          ['Compliance Comms', ['TDS / GST Reminders', 'Late-Fee Warnings', 'Board Summary']],
          ['Quality Gates', ['Preserve Exact Figures', 'Verify Law Portals', 'Zero Client PII']]
        ],
        realLife: [
          'Converting 8 chaotic WhatsApp notes from a client inventory count into a crisp Physical Verification Audit Memo.',
          'Turning "Vendor bills have no signatures!" into a polished Management Letter point recommending Maker-Checker approval.',
          'Creating a 12-row monthly statutory compliance email sequence for SME retainer clients.'
        ],
        mistakes: [
          'Letting AI "round" or invent rupee totals inside an audit finding summary.',
          'Copying statutory due dates from an unverified AI calendar without checking official extension notifications.'
        ],
        practicalGoals: [
          'Turn 5 rough reconciliation notes into a clean Audit Workpaper Memo with Objective, Scope & Conclusion.',
          'Rewrite a blunt internal control flaw into a constructive Observation-Risk-Recommendation point.',
          'Build a reusable monthly Compliance Escalation Email template with clear human verification blanks.'
        ],
        expectedOutputs: [
          'Clean standardized Audit Workpaper Memo.',
          'Polished Management Letter observation table.',
          'Client statutory reminder template ready for CA/finance team use.'
        ],
        quizzes: [
          {
            q: 'Which 3-part structure makes Management Letter audit findings most persuasive to company directors?',
            opts: ['Anger -> Blame -> Punishment', 'Observation (Fact) -> Risk/Impact -> Actionable Recommendation', 'Only raw ledger dump', 'Opinion without numbers'],
            ans: 'B',
            exp: 'Linking factual findings to business risk and practical fixes drives immediate adoption.',
            hint: 'Fact, risk, and practical fix.'
          },
          {
            q: 'When asking AI to polish an Audit Workpaper memo, what instruction prevents accidental number changes?',
            opts: ['"Make it creative"', '"Preserve all rupee amounts, dates, and invoice counts strictly verbatim—improve structure and grammar only"', '"Estimate missing totals"', '"Remove numbers"'],
            ans: 'B',
            exp: 'Explicitly locking numeric figures prevents editorial rounding or alterations.',
            hint: 'Lock exact numbers verbatim.'
          },
          {
            q: 'What MUST an Audit Workpaper state so a reviewer next year trusts the test?',
            opts: ['Auditor’s lunch menu', 'Population size, sampling method, sample tested, exceptions found, and conclusion', 'Only "OK"', 'Personal opinion'],
            ans: 'B',
            exp: 'Reproducibility is the cornerstone of defensible audit documentation.',
            hint: 'Evidence, sample, and conclusion.'
          },
          {
            q: 'Why phrase control weaknesses around "Process Gap" instead of blaming "Ramesh in Accounts"?',
            opts: ['Avoids fixing it', 'Drives systemic control fixes (like ERP permissions) without triggering defensive resistance', 'Looks longer', 'Illegal to name process'],
            ans: 'B',
            exp: 'Systems and controls prevent human error sustainably.',
            hint: 'Fix the system, not just blame.'
          },
          {
            q: 'Before sending an AI-drafted TDS/GST deadline alert to 20 clients, what mandatory check runs?',
            opts: ['Check official Income Tax/CBIC portal for any recent deadline extensions or rate updates', 'Change font to Comic Sans', 'Delete subject line', 'Skip review'],
            ans: 'A',
            exp: 'Government extensions occur frequently; never send statutory dates from unverified memory.',
            hint: 'Verify official tax portal dates.'
          },
          {
            q: 'What should replace real client PANs and bank account numbers when testing AI drafting workflows?',
            opts: ['Real GSTIN', '[CLIENT_A] and masked placeholders', 'CEO phone', 'Actual PDF scan'],
            ans: 'B',
            exp: 'Placeholders maintain prompt privacy while keeping document structure intact.',
            hint: 'Masked placeholders.'
          },
          {
            q: 'What does a "Sign-Off Gate" mean in compliance writing?',
            opts: ['Closing office doors', 'Senior human reviewer verifying statutory citations, exact math, and tone before client release', 'Auto-sending at midnight', 'Deleting drafts'],
            ans: 'B',
            exp: 'Human sign-off protects professional liability.',
            hint: 'Mandatory human approval.'
          },
          {
            q: 'In a Physical Inventory Audit Memo, what explains a variance between Tally stock and warehouse shelf count?',
            opts: ['Ignoring discrepancy', 'Documented Cut-Off analysis (e.g., billed not dispatched / damaged scrap)', 'Deleting Tally items', 'Printing labels'],
            ans: 'B',
            exp: 'Reconciling physical-to-book gaps isolates timing differences vs genuine shrinkage.',
            hint: 'Reconcile physical vs book.'
          },
          {
            q: 'Which metric belongs inside an audit exception summary?',
            opts: ['Total rupee value of exceptions AND % error rate of tested sample', 'Only word count', 'Font size', 'Vague "some bills"'],
            ans: 'A',
            exp: 'Quantified impact tells management whether an issue is trivial or material.',
            hint: 'Quantify both rupees and %.'
          }
        ]
      })
    ]
  },
  {
    semesterNumber: 3,
    semesterLabel: 'Semester 3',
    subtitle: 'Tally Prime, GST Practical Filing, Power BI Dashboards, TDS/Income Tax, AP/AR Working Capital & Payroll (Tally placed cleanly in Sem 3)',
    modules: [
      buildCompactCourse({
        id: 'bcom_s3_tally_prime',
        title: 'Tally Prime Practical Voucher & Inventory Mastery',
        category: 'Finance & Accounting',
        description: 'Job-ready Tally Prime: GST-enabled company setup, Debit/Credit Notes, Cost Centres, Banking BRS & E-Invoice prep.',
        iconName: 'BookOpen',
        tools: ['Tally Prime (Educational / Licensed)'],
        whereUsed: ['CA Firms', 'Corporate Accounts', 'Distribution & Retail ERP'],
        englishChannel: 'Tally Solutions Official / Accounting Stuff',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'Tally Prime Practical Course GST Debit Credit Note BRS Banking',
        lessonIds: ['bcom_s3_tp1', 'bcom_s3_tp2', 'bcom_s3_tp3'],
        lessonTitles: [
          'Tally Prime Company Config, Multi-GST Ledgers & Voucher Controls',
          'Debit/Credit Notes (Returns), Cost Centres & Batch Inventory',
          'Tally Banking BRS, Cheque Printing & Audit Exception Resolution'
        ],
        summaries: [
          'Configure F11 GST & Cost Centres cleanly, set HSN/tax slabs at Stock Group level, and enter Sales/Purchase bills.',
          'Issue Alt+F6 Credit Notes and Alt+F5 Debit Notes for returns while preserving accurate ITC reversals.',
          'Import bank statements inside Tally Banking Utilities to reconcile BRS and clear GST Uncertain entries.'
        ],
        concepts: [
          'Setting HSN and GST rates on Stock Groups instead of repeating them on 500 individual Stock Items saves massive setup effort and prevents wrong-slab billing.',
          'When returning damaged stock to a vendor, never pass a messy Journal entry—use Debit Note (Alt+F5) so Tally reduces Inventory, Vendor Payable, AND Input GST together cleanly.',
          'Tally’s Bank Reconciliation utility tracks exact Instrument Date vs Bank Realization Date directly inside Day Books.'
        ],
        whyImportant: 'B.Com employers expect faster, cleaner Tally execution beyond basic F8/F9 entry—including Credit Notes, BRS, and GST exception clearing.',
        codeOrFormula: [
          'Essential Return Vouchers:\nAlt+F6: Credit Note (Sales Return -> Customer returns to us)\nAlt+F5: Debit Note (Purchase Return -> We return to Vendor)',
          'Cost Centre Allocation:\nRent Expense ₹60,000 -> Branch North (₹35,000) + Branch South (₹25,000)',
          'BRS inside Tally:\nBanking -> Bank Reconciliation -> Enter Bank Realization Date -> Compare "Balance as per Bank"'
        ],
        keyTerms: [
          ['Credit Note (Alt+F6)', 'Adjusts downward customer receivable, stock-in, and Output GST on sales returns.'],
          ['Debit Note (Alt+F5)', 'Adjusts vendor payable, stock-out, and reverses Input GST on purchase returns.'],
          ['Cost Centres', 'Sub-departmental tags (branches/projects) inside Tally tracking branch profitability inside one company.'],
          ['Bank Date Entry (BRS)', 'Recording bank clearing dates inside Tally vouchers to auto-generate BRS reports.']
        ],
        branches: [
          ['GST Hierarchy', ['Company F11 Setup', 'Stock Group Tax Slabs', 'Party GSTIN State']],
          ['Returns & Costing', ['Credit Notes (Alt+F6)', 'Debit Notes (Alt+F5)', 'Branch Cost Centres']],
          ['Banking & BRS', ['Voucher Instrument Dates', 'Auto Bank Import', 'Unclear Cheques List']],
          ['Audit & GSTR', ['Uncertain Fixes', 'Stock Aging', 'JSON Export Prep']]
        ],
        realLife: [
          'Issuing a GST Credit Note when a wholesale buyer returns 10 damaged cartons so Output GST liability drops cleanly.',
          'Splitting ₹1,20,000 shared office utilities 60/40 across Retail vs Online Cost Centres.',
          'Clearing 5 uncleared March cheques inside Tally BRS in under 5 minutes.'
        ],
        mistakes: [
          'Recording a Sales Return via F7 Journal instead of Alt+F6 Credit Note (which leaves Stock and GSTR-1 out of sync!).',
          'Leaving Party Registration Type as "Unknown" instead of "Regular" with 15-digit GSTIN.'
        ],
        practicalGoals: [
          'Configure a Trading Company in Tally Educational Mode with 2 Stock Groups, GST slabs, and 2 Branch Cost Centres.',
          'Pass Purchase, Sales, Sales Return Credit Note (Alt+F6), and Purchase Return Debit Note (Alt+F5).',
          'Run Tally Bank Reconciliation entering realization dates for 4 sample bank transactions.'
        ],
        expectedOutputs: [
          'Clean Tally company with accurate Stock Summary & Cost Centre P&L.',
          'Properly linked Sales/Purchase returns reflected in GSTR-1 / GSTR-3B tables.',
          'Zero-difference Tally Bank Reconciliation statement.'
        ],
        quizzes: [
          {
            q: 'Which Tally Prime voucher cleanly records goods returned BY a customer along with Output GST reversal?',
            opts: ['F4 Contra', 'Alt+F6 Credit Note', 'F5 Payment', 'F9 Purchase'],
            ans: 'B',
            exp: 'Credit Note updates customer balance, adds returned stock back, and adjusts GSTR-1 Output GST.',
            hint: 'Sales return voucher.'
          },
          {
            q: 'Why use Alt+F5 Debit Note instead of F7 Journal when returning faulty inventory to a supplier?',
            opts: ['Faster font', 'Updates physical Stock Summary AND GSTR-3B Input Tax reversal automatically', 'Hides vendor name', 'Zero effect on ledger'],
            ans: 'B',
            exp: 'Inventory-linked Debit Notes keep accounts, stock, and GST statutory reports synchronized.',
            hint: 'Keeps stock & GST synced.'
          },
          {
            q: 'What do Tally "Cost Centres" enable for a business running 3 retail branches?',
            opts: ['Separate 3 Tally companies', 'Track branch-wise expenses and profitability inside a single company file', 'Print barcodes', 'Calculate TDS only'],
            ans: 'B',
            exp: 'Cost Centres tag expenses/revenues to departments or branches cleanly.',
            hint: 'Departmental tracking inside one company.'
          },
          {
            q: 'Inside Tally’s Bank Reconciliation screen, what date makes a cheque move from Unreconciled to Cleared?',
            opts: ['Invoice Date', 'Bank Date (actual clearing date on bank statement)', 'Company start date', 'FY close date'],
            ans: 'B',
            exp: 'Entering the Bank Date tells Tally the date funds cleared the bank.',
            hint: 'Actual statement realization date.'
          },
          {
            q: 'Why define HSN codes and GST rates at the Stock Group level whenever items share a slab?',
            opts: ['Reduces repetitive setup work and avoids missing tax rates on new SKUs', 'Blocked by GST law', 'Deletes units', 'Changes currency'],
            ans: 'A',
            exp: 'Stock Items inherit GST configuration cleanly from parent Stock Groups.',
            hint: 'Inheritance saves time and errors.'
          },
          {
            q: 'What does Party Registration Type = "Unregistered / Consumer" do to sales in GSTR-1?',
            opts: ['Places them in B2B table', 'Routes them cleanly into B2C tables rather than requiring a buyer GSTIN', 'Marks tax 0%', 'Deletes invoice'],
            ans: 'B',
            exp: 'B2C retail buyers go under B2C Small/Large without needing GSTINs.',
            hint: 'B2B vs B2C routing.'
          },
          {
            q: 'Which Tally shortcut toggles Item Invoice vs Accounting Invoice vs As Voucher modes?',
            opts: ['Ctrl+H (Change Mode)', 'F4', 'Alt+P', 'Esc'],
            ans: 'A',
            exp: 'Ctrl+H switches seamlessly between Item Invoice, Accounting Service Invoice, and Voucher mode.',
            hint: 'Change Mode shortcut.'
          },
          {
            q: 'What happens if you ignore "Mismatch in Nature of Transaction" inside Tally GST Uncertain Transactions?',
            opts: ['Tally fixes it on portal', 'Those invoices are excluded from GSTR-1/3B totals, causing wrong tax filing', 'Stock doubles', 'Profit triples'],
            ans: 'B',
            exp: 'Uncertain transactions stay parked outside statutory totals until corrected.',
            hint: 'Excluded until fixed.'
          },
          {
            q: 'What is "Zero-Valued Transaction" setting used for in Tally Inventory?',
            opts: ['Zero profit', 'Recording free promotional samples or replacement warranty items cleanly in stock without billing ₹', 'Deleting bills', 'Banking BRS'],
            ans: 'B',
            exp: 'Allows tracking inventory movement for free warranty/sample stock.',
            hint: 'Free sample stock tracking.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s3_gst_practical',
        title: 'GST Practical Workflows, ITC & Return Filing',
        category: 'Taxation & Compliance',
        description: 'Practical GST compliance: B2B vs B2C invoicing, E-Way Bills, RCM, GSTR-2B reconciliation & GSTR-3B set-off.',
        iconName: 'FileText',
        tools: ['Excel GSTR-2B Recon Sheet', 'GST Rules Matrix'],
        whereUsed: ['Tax Practice', 'Corporate GST Compliance', 'Accounts Payable'],
        englishChannel: 'ClearTax / CA Rachana Ranade',
        hindiChannel: 'Accounting Masterclass / Accounting Expert',
        searchTopic: 'GST Practical Filing GSTR1 GSTR2B Reconciliation RCM E-Way Bill',
        lessonIds: ['bcom_s3_gst1', 'bcom_s3_gst2', 'bcom_s3_gst3'],
        lessonTitles: [
          'Tax Invoices, RCM (Reverse Charge) & E-Way Bill Triggers',
          'Practical GSTR-2B vs Purchase Register Reconciliation in Excel',
          'GSTR-3B Computation: Set-Off Order, Blocked ITC & Late Fees'
        ],
        summaries: [
          'Identify Reverse Charge (RCM) services like GTA freight/legal fees and verify ₹50,000 E-Way Bill movement rules.',
          'Match Books vs GSTR-2B categorizing Exact Match, Value Mismatch, In Books Only, and In Portal Only.',
          'Compute exact Electronic Credit Ledger utilization (IGST -> CGST -> SGST) and net Electronic Cash Ledger payment.'
        ],
        concepts: [
          'Under Reverse Charge Mechanism (RCM), the BUYER (not the transporter/GTA or advocate) pays GST in cash first—and then claims eligible RCM ITC.',
          'Every month before filing GSTR-3B, B.Com executives reconcile Books vs GSTR-2B: you can ONLY claim ITC appearing in GSTR-2B (and eligible under Sec 16/17(5)).',
          'Remember Rule 88A set-off: exhaust IGST ITC completely (first against IGST, then flexibly against CGST/SGST) before touching CGST or SGST credits.'
        ],
        whyImportant: 'GST reconciliation and GSTR-1/3B preparation are the single most in-demand practical skills for commerce freshers.',
        codeOrFormula: [
          'Rule 88A ITC Set-Off Priority:\n1. Use IGST Credit -> pay IGST, then CGST / SGST\n2. Use CGST Credit -> pay CGST, then IGST (NEVER SGST)\n3. Use SGST Credit -> pay SGST, then IGST (NEVER CGST)',
          '2B Recon Status:\nMatched | Rounding Diff <= ₹2 | In Books Only (Hold Vendor Payment!) | In 2B Only (Unbooked Bill)',
          'RCM Rule: Pay Output RCM in CASH Ledger -> Then claim eligible Input RCM Credit'
        ],
        keyTerms: [
          ['RCM (Reverse Charge Mechanism)', 'Buyer directly pays GST to government on notified services (e.g., GTA transport, advocate fees).'],
          ['E-Way Bill', 'Mandatory electronic transit permit for goods movement exceeding ₹50,000 value.'],
          ['Section 17(5) Blocked Credit', 'Purchases where GST paid cannot be claimed as ITC (e.g., food/catering, personal motor cars).'],
          ['Electronic Cash vs Credit Ledger', 'Cash deposit wallet vs accumulated Input Tax Credit wallet on the GST portal.']
        ],
        branches: [
          ['Invoicing & E-Way', ['B2B / B2C / Export', '₹50k E-Way Threshold', 'HSN Digit Rules']],
          ['Reverse Charge (RCM)', ['GTA Freight Services', 'Advocate Legal Fees', 'Cash First Rule']],
          ['2B Reconciliation', ['Exact Match', 'Books Only (Hold Pay)', '2B Only (Missing Bill)']],
          ['3B Return & Set-Off', ['Rule 88A Priority', 'Blocked ITC 17(5)', 'Cash Tax Payable']]
        ],
        realLife: [
          'Reconciling 25 monthly supplier invoices against GSTR-2B and putting ₹14,400 hold on a non-compliant vendor’s payment.',
          'Paying 5% RCM GST in cash on ₹40,000 Goods Transport Agency (GTA) freight and claiming corresponding ITC.',
          'Disallowing ₹9,000 GST on team restaurant dinner bills under Section 17(5) blocked credits.'
        ],
        mistakes: [
          'Paying RCM liability using Electronic Credit Ledger (RCM output MUST be paid in Cash!).',
          'Claiming ITC on office lunch catering or employee cab rentals blocked under Section 17(5).'
        ],
        practicalGoals: [
          'Classify 6 business expenses into Eligible ITC, Section 17(5) Blocked Credit, or RCM Payable.',
          'Reconcile an 8-invoice Purchase Register against a mock GSTR-2B export in Excel.',
          'Solve a GSTR-3B Set-Off Grid (IGST/CGST/SGST Output vs Input) minimizing net cash outflow legally.'
        ],
        expectedOutputs: [
          'ITC Eligibility & RCM classification schedule.',
          'Color-coded GSTR-2B Variance Report flagging action per invoice.',
          'Balanced GSTR-3B Set-Off & Electronic Cash Payable sheet.'
        ],
        quizzes: [
          {
            q: 'Which Electronic Ledger MUST be used to pay Reverse Charge (RCM) GST liability?',
            opts: ['Electronic Credit Ledger', 'Electronic Cash Ledger (paid in cash first)', 'Savings Bank directly', 'TDS Ledger'],
            ans: 'B',
            exp: 'RCM output tax cannot be set off using existing ITC—it must be paid in cash.',
            hint: 'Cash before credit.'
          },
          {
            q: 'Generally, above what consignment value is an E-Way Bill mandatory for moving goods?',
            opts: ['₹5,000', '₹50,000', '₹5,00,000', '₹1,000'],
            ans: 'B',
            exp: 'Consignments exceeding ₹50,000 trigger mandatory E-Way Bill generation.',
            hint: 'Fifty thousand rupees.'
          },
          {
            q: 'A firm pays ₹18,000 GST on annual staff picnic catering. Under Section 17(5), can it claim ITC?',
            opts: ['Yes, 100%', 'No, food/beverages/catering (unless mandatory under law/resale) is Blocked Credit', '50% only', 'Only IGST'],
            ans: 'B',
            exp: 'Section 17(5) specifically blocks ITC on personal consumption/food & beverages.',
            hint: 'Blocked credit under Sec 17(5).'
          },
          {
            q: 'During GSTR-2B reconciliation, Invoice #77 appears in YOUR Purchase Register but NOT in GSTR-2B. What happened?',
            opts: ['Extra profit', 'Supplier didn’t file/upload Invoice #77 in their GSTR-1 yet (or wrong GSTIN used)', 'You paid twice', 'Bank bounced'],
            ans: 'B',
            exp: 'Contact the supplier to upload/amend GSTR-1; hold ITC until reflected in GSTR-2B.',
            hint: 'Supplier hasn’t reported it in GSTR-1.'
          },
          {
            q: 'What if Invoice #91 appears in GSTR-2B ONLY and NOT in your Purchase Register?',
            opts: ['Ignore free money', 'Check if your accounts team forgot to book an unrecorded vendor invoice or if vendor keyed wrong GSTIN', 'Claim ITC without goods', 'Delete 2B'],
            ans: 'B',
            exp: 'Either an unbooked company expense needs recording, or a stranger mis-entered your GSTIN.',
            hint: 'Verify if goods/services were actually received.'
          },
          {
            q: 'IGST Input Credit = ₹40,000. IGST Output = ₹25,000, CGST Output = ₹15,000, SGST Output = ₹15,000. Where MUST the remaining ₹15,000 IGST Credit go?',
            opts: ['Lost forever', 'Used to pay CGST Output (₹15,000) or split across CGST/SGST before using CGST/SGST credits', 'Used for Income Tax', 'Paid in cash'],
            ans: 'B',
            exp: 'Rule 88A mandates exhausting IGST credit against CGST/SGST flexibly before local credits.',
            hint: 'IGST credit covers CGST/SGST cleanly.'
          },
          {
            q: 'Why can’t a taxpayer set off Output SGST using Input CGST credit?',
            opts: ['Portal bug', 'Central and State tax pools are statutorily ring-fenced against cross-utilization', 'IGST forbids it', 'Only allowed in Q4'],
            ans: 'B',
            exp: 'CGST belongs to Centre, SGST belongs to State—no cross-set-off.',
            hint: 'Centre vs State pool separation.'
          },
          {
            q: 'When must a buyer reverse already-claimed Input Tax Credit under the 180-day rule?',
            opts: ['Never', 'If supplier invoice remains unpaid beyond 180 days from invoice date', 'If paid early', 'If exported'],
            ans: 'B',
            exp: 'Section 16(2) requires paying supplier within 180 days or reversing ITC with interest.',
            hint: '180-day supplier payment rule.'
          },
          {
            q: 'What does an "In-Books-Only" vendor invoice require before releasing vendor retention payment?',
            opts: ['Bonus check', 'Proof of GSTR-1 filing by vendor so invoice reflects cleanly in next GSTR-2B', 'New bank account', 'Lower price'],
            ans: 'B',
            exp: 'Many corporates withhold GST portion of vendor bills until GSTR-2B reflection.',
            hint: 'Protect company ITC eligibility.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s3_power_bi',
        title: 'Power BI for Financial & Sales Dashboards',
        category: 'Business Intelligence',
        description: 'Build interactive Power BI P&L waterfalls, Budget-vs-Actual scorecards, Aging visuals & DAX financial measures.',
        iconName: 'BarChart3',
        tools: ['Microsoft Power BI Desktop', 'DAX'],
        whereUsed: ['Corporate FP&A', 'Management Reporting', 'Audit Analytics'],
        englishChannel: 'Chandoo / Guy in a Cube',
        hindiChannel: 'Codebasics / The Coding Box',
        searchTopic: 'Power BI Financial Dashboard Profit Loss Budget Actual DAX',
        lessonIds: ['bcom_s3_pbi1', 'bcom_s3_pbi2', 'bcom_s3_pbi3'],
        lessonTitles: [
          'Connecting Chart of Accounts & Ledger Tables in Power BI',
          'Writing Financial DAX: Revenue, Gross Margin %, YTD & Variance',
          'Building Executive Financial Dashboards (P&L Matrix & Waterfall)'
        ],
        summaries: [
          'Model Fact General Ledger transactions linked cleanly to Chart of Accounts and Calendar Date tables.',
          'Write TOTALYTD(), DIVIDE(), and Budget Variance % DAX measures updating across branch/month slicers.',
          'Assemble an interactive Financial Performance Dashboard with KPI cards, Matrix P&L, and Margin Waterfall.'
        ],
        concepts: [
          'Power BI turns static monthly PDF accounts into clickable exploration: CFOs click "Q3" or "South Branch" and instantly inspect expense drivers.',
          'Joining Fact_GL to Dim_AccountGroup lets one clean Matrix visual organize Revenue, COGS, OpEx, and EBITDA in exact financial statement order using a Sort-By-Column index!',
          'Using TOTALYTD([Net Profit], DimDate[Date]) tracks Fiscal Year-to-Date (April–March) accurately when you specify "3/31" as fiscal year-end.'
        ],
        whyImportant: 'Finance teams increasingly replace static 30-tab monthly packs with automated Power BI CFO dashboards.',
        codeOrFormula: [
          'Actual_Amount = SUM(FactGL[Amount])\nYTD_Revenue = TOTALYTD([Total_Revenue], DimDate[Date], "3/31")',
          'Variance_₹ = [Actual_Amount] - [Budget_Amount]\nVariance_% = DIVIDE([Variance_₹], [Budget_Amount], 0)',
          'Sort Order Fix:\nSelect Account_Group -> Sort by Column -> Group_Sort_Index (10=Revenue, 20=COGS, 30=OpEx)'
        ],
        keyTerms: [
          ['Dim_ChartOfAccounts', 'Lookup table mapping raw ledger codes to P&L headings (Revenue, COGS, OpEx) + sort order.'],
          ['Fiscal Year-End ("3/31")', 'Optional TOTALYTD parameter aligning Indian April–March financial year accumulation cleanly.'],
          ['Matrix Visual', 'Power BI expandable hierarchy table mimicking formatted Excel Pivot P&L statements.'],
          ['Waterfall Visual', 'Bridge chart showing positive & negative contributions from Gross Revenue down to Net Profit.']
        ],
        branches: [
          ['GL Data Model', ['Fact_GL Transactions', 'Dim_COA Mapping', 'Apr-Mar Fiscal Date']],
          ['Financial DAX', ['DIVIDE Margin %', 'TOTALYTD ("3/31")', 'BvA Variance']],
          ['Matrix P&L Order', ['Sort-By-Index Fix', 'Drill-Down Hierarchy', 'Conditional Arrows']],
          ['CFO Dashboards', ['KPI Cards', 'EBITDA Waterfall', 'Branch Slicers']]
        ],
        realLife: [
          'Fixing why Power BI sorted "COGS" alphabetically before "Revenue" using Sort-By-Column index!',
          'Giving branch heads an interactive YTD Budget vs Actual scorecard refreshed from Tally/Excel exports.',
          'Visualizing how ₹80L Gross Revenue bridges down to ₹11L Net Profit via a clean Waterfall chart.'
        ],
        mistakes: [
          'Leaving P&L headings sorted alphabetically ("Admin, COGS, Revenue") instead of statement order.',
          'Using default January–December YTD instead of "3/31" for Indian April–March corporate reporting.'
        ],
        practicalGoals: [
          'Build a 3-table Star Schema (Fact_GL, Dim_COA, Dim_Date) with Group Sort Index in Power BI.',
          'Write 3 DAX measures: Total Revenue, Gross Margin %, and Fiscal YTD ("3/31") Revenue.',
          'Assemble a 1-page CFO P&L Dashboard with Matrix visual, Waterfall, and Branch slicer.'
        ],
        expectedOutputs: [
          'Properly ordered Matrix P&L (Revenue -> COGS -> Gross Profit -> OpEx -> Net Profit).',
          'Accurate April–March Fiscal YTD DAX metrics.',
          'Interactive executive Finance dashboard.'
        ],
        quizzes: [
          {
            q: 'Why does Power BI display "COGS" above "Revenue" in a P&L Matrix by default, and how do you fix it?',
            opts: ['Rename Revenue to A_Revenue', 'Use "Sort by Column" tied to a numeric Display_Order column in Dim_COA', 'Delete COGS', 'Use Pie chart'],
            ans: 'B',
            exp: 'Sort by Column preserves clean human labels ("Revenue", "COGS") in exact financial statement sequence.',
            hint: 'Numeric sort index column.'
          },
          {
            q: 'In India (April–March FY), what 3rd argument inside TOTALYTD([Sales], DimDate[Date], ___) sets March 31 year-end?',
            opts: ['"12/31"', '"3/31"', '"4/1"', '"6/30"'],
            ans: 'B',
            exp: '"3/31" tells Power BI the fiscal year ends March 31 and resets April 1.',
            hint: 'March 31 month/day.'
          },
          {
            q: 'Which visual best illustrates step-by-step additions and deductions from Revenue down to Net Profit?',
            opts: ['Pie chart', 'Waterfall chart', 'Gauge', 'Map'],
            ans: 'B',
            exp: 'Waterfall bridges show cumulative build-up and cost deductions clearly.',
            hint: 'Profit bridge chart.'
          },
          {
            q: 'Why keep actuals and budgets in clean Fact tables linked to shared Dim_COA and Dim_Date tables?',
            opts: ['Looks complex', 'Allows single branch/month slicers to filter both Actual and Budget measures simultaneously', 'Saves disk only', 'Removes DAX'],
            ans: 'B',
            exp: 'Conformed dimensions enable clean side-by-side Budget vs Actual slicing.',
            hint: 'Shared dimensions filter both.'
          },
          {
            q: 'What DAX formula safely prevents Infinity error when a newly opened branch has ₹0 Budget?',
            opts: ['[Actual] / [Budget]', 'DIVIDE([Actual] - [Budget], [Budget], 0)', 'SUM([Budget])', 'ABS([Actual])'],
            ans: 'B',
            exp: 'DIVIDE handles zero denominators safely.',
            hint: 'Safe DAX division.'
          },
          {
            q: 'What does a Power BI "Matrix" visual add over a plain flat Table visual?',
            opts: ['3D glow', 'Expand/collapse (+/-) drill-down hierarchies (e.g., OpEx -> Rent, Salaries, Travel)', 'Sends emails', 'Runs macros'],
            ans: 'B',
            exp: 'Matrix visuals behave like Pivot Tables supporting category-to-ledger drill-down.',
            hint: 'Hierarchical +/- drill-down.'
          },
          {
            q: 'When modeling Credit revenues alongside Debit expenses in one GL Amount column, what sign convention avoids DAX confusion?',
            opts: ['All positive numbers everywhere', 'Store Revenue/Credits positive (+) and Expenses/Debits negative (−) OR multiply by Account Sign (+1/−1)', 'Random signs', 'Text strings'],
            ans: 'B',
            exp: 'Consistent sign convention lets simple SUM() compute Net Profit accurately.',
            hint: 'Sign-aware GL aggregation.'
          },
          {
            q: 'Where should Expense Variance coloring mark +15% Over-Budget?',
            opts: ['Bright green', 'Warning red/rose (costs above budget hurt profit, opposite of sales above budget!)', 'Invisible', 'Blue'],
            ans: 'B',
            exp: 'Financial conditional formatting must invert colors for Cost vs Revenue.',
            hint: 'Higher cost = unfavorable.'
          },
          {
            q: 'Why add a Refresh Timestamp card onto executive finance dashboards?',
            opts: ['Fills space', 'Assures CFOs exactly which closing date’s Tally/ERP extract they are viewing', 'Slows queries', 'Hides errors'],
            ans: 'B',
            exp: 'Data freshness transparency prevents acting on stale reports.',
            hint: 'Data currency verification.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s3_tds_tax',
        title: 'Income Tax & TDS Practical Computation',
        category: 'Taxation & Compliance',
        description: 'Apply TDS sections (194C, 194J, 194I, 194H), deduction thresholds, Challan 281 & Old vs New Tax Regime basics.',
        iconName: 'ShieldCheck',
        tools: ['Excel TDS Calculator', 'Income Tax Slabs'],
        whereUsed: ['Vendor Accounts Payable', 'Payroll Compliance', 'Tax Advisory'],
        englishChannel: 'ClearTax / TaxGuru',
        hindiChannel: 'Accounting Masterclass / CA Rachana Ranade',
        searchTopic: 'TDS Sections 194C 194J 194I Practical Calculation Excel Hindi',
        lessonIds: ['bcom_s3_td1', 'bcom_s3_td2', 'bcom_s3_td3'],
        lessonTitles: [
          'Core Vendor TDS Sections (194C, 194J, 194I, 194H) & Thresholds',
          'Booking TDS Entries on Base Value (Excluding GST) & Net Payouts',
          'Monthly Challan 281 Deposit, Quarterly 26Q & Section 40(a)(ia) Risk'
        ],
        summaries: [
          'Identify contractor (194C 1%/2%), professional fee (194J 10%/2%), rent (194I 2%/10%), and commission (194H) obligations.',
          'Deduct TDS strictly on Taxable Base Value excluding GST—and handle 20% penalty rate (Sec 206AA) when PAN is missing!',
          'Track the 7th-of-next-month TDS deposit deadline and avoid 30% expense disallowance under Section 40(a)(ia).'
        ],
        concepts: [
          'The golden TDS rule in commercial accounting: TDS applies on the BASE Service Value ONLY, never on the GST tax component when GST is shown separately!',
          'Missing vendor PAN triggers punitive 20% TDS deduction under Section 206AA—catching missing PANs before paying saves massive compliance headaches.',
          'Failing to deduct/deposit TDS triggers 1%–1.5%/month interest PLUS 30% of that entire vendor expense gets disallowed in Income Tax!'
        ],
        whyImportant: 'Almost every Accounts Payable desk in India tests 194C vs 194J and GST-exclusion TDS math in B.Com interviews.',
        codeOrFormula: [
          'Example (194J Professional Fee):\nAudit Fee = ₹50,000 + 18% GST ₹9,000 = Gross ₹59,000\nTDS @ 10% on ₹50,000 = ₹5,000 | Net Paid to CA = ₹54,000 | TDS Payable = ₹5,000',
          'Common Rates:\n194C Contractor: 1% (Ind/HUF) / 2% (Co.) | 194J Prof: 10% (Tech: 2%) | 194I Rent: 10% (Building)',
          'Missing PAN (Sec 206AA) = Higher of Section Rate OR 20%'
        ],
        keyTerms: [
          ['TDS (Tax Deducted at Source)', 'Withholding income tax directly from vendor/salary payouts and depositing to government by the 7th.'],
          ['Base-Value Rule', 'Computing TDS solely on taxable service/rent amount excluding separately billed GST.'],
          ['Section 206AA', 'Mandates 20% punitive TDS deduction whenever payee fails to furnish valid PAN.'],
          ['Form 26Q / 26AS', 'Quarterly non-salary TDS return (26Q) reflecting credits in payee’s tax statement (26AS/AIS).']
        ],
        branches: [
          ['TDS Sections', ['194C Contractors (1%/2%)', '194J Prof/Tech (10%/2%)', '194I Rent & 194H Comm']],
          ['Invoice Accounting', ['Exclude GST Base', '20% No-PAN Penalty', 'Net Vendor Payout']],
          ['Deadlines & Forms', ['7th Monthly Challan', 'Quarterly 24Q/26Q', 'Form 16 / 16A Certs']],
          ['Non-Compliance Risk', ['1.5%/mo Interest', '30% Expense Disallowance', 'Late Fee ₹200/day']]
        ],
        realLife: [
          'Paying a ₹50,000 + ₹9,000 GST statutory audit bill cleanly: ₹54,000 NEFT to CA + ₹5,000 TDS Challan 281.',
          'Spotting whether an IT software maintenance vendor qualifies under 194J Technical (2%) vs 194C Contractor (2%).',
          'Depositing March TDS by April 30 (special March rule) vs 7th of every other month.'
        ],
        mistakes: [
          'Calculating 10% TDS on the GST-inclusive ₹59,000 gross bill instead of ₹50,000 base value.',
          'Confusing 1% Individual vs 2% Company TDS rates under Section 194C.'
        ],
        practicalGoals: [
          'Build an Excel Vendor TDS Deduction Sheet covering 5 bills (194C Ind, 194C Co, 194J Prof, 194I Rent, Missing PAN).',
          'Draft the complete Journal Entry for booking a GST + TDS vendor invoice and its subsequent payment.',
          'Compute monthly interest penalty on a 2-month late TDS deposit to see why 7th-day compliance matters.'
        ],
        expectedOutputs: [
          'Automated Excel TDS & Net Payable calculator excluding GST properly.',
          'Balanced double-entry TDS journal vouchers.',
          'Monthly TDS compliance calendar & interest penalty summary.'
        ],
        quizzes: [
          {
            q: 'A company receives a ₹1,00,000 Legal Advisory invoice + ₹18,000 GST (Total ₹1,18,000). Under Sec 194J (10%), TDS deducted is:',
            opts: ['₹11,800', '₹10,000 (on ₹1,00,000 base excluding GST)', '₹1,800', '₹2,000'],
            ans: 'B',
            exp: 'When GST is shown separately, TDS is deducted on the base value (₹1,00,000) only.',
            hint: 'Never deduct TDS on GST component.'
          },
          {
            q: 'Under Section 194C, what TDS rate applies when paying an Individual/Proprietor contractor vs a Pvt Ltd Company?',
            opts: ['10% for both', '1% for Individual/HUF; 2% for Company/Firm', '5% for both', '0%'],
            ans: 'B',
            exp: '194C splits contractor rate cleanly: 1% Ind/HUF, 2% Others.',
            hint: '1% Individual vs 2% Company.'
          },
          {
            q: 'If a vendor fails to furnish a valid PAN, what rate generally applies under Section 206AA?',
            opts: ['0%', '5%', '20% (or section rate if higher)', '1%'],
            ans: 'C',
            exp: 'Missing PAN triggers 20% withholding penalty under Sec 206AA.',
            hint: 'Twenty percent penalty.'
          },
          {
            q: 'By what date of the following month must April–February TDS normally be deposited via Challan 281?',
            opts: ['31st', '7th of the following month', '15th', '20th'],
            ans: 'B',
            exp: 'Standard monthly TDS deposit due date is the 7th of next month (March gets till April 30).',
            hint: '7th of next month.'
          },
          {
            q: 'What tax penalty hits a business’s P&L under Section 40(a)(ia) if it pays a ₹10L resident contractor without deducting required TDS?',
            opts: ['Bonus deduction', '30% of the expense (₹3L) is disallowed in taxable income computation', '100% refund', 'Zero impact'],
            ans: 'B',
            exp: 'Non-deduction of resident TDS causes 30% disallowance of the expense.',
            hint: '30% expense disallowance.'
          },
          {
            q: 'Which section governs TDS on Building/Office Rent paid by a business?',
            opts: ['194C', '194I (10% for land/building)', '194H', '192'],
            ans: 'B',
            exp: 'Sec 194I covers rent (2% plant/machinery, 10% land/building).',
            hint: 'I for Immovable property/Rent.'
          },
          {
            q: 'Which quarterly TDS return reports non-salary vendor deductions (194C, 194J, 194I)?',
            opts: ['Form 24Q', 'Form 26Q', 'GSTR-1', 'ITR-4'],
            ans: 'B',
            exp: '24Q is Salary TDS; 26Q is non-salary resident vendor TDS.',
            hint: '24Q Salary vs 26Q Vendors.'
          },
          {
            q: 'After filing Form 26Q, which TDS certificate do you issue to your vendors so they verify tax credit?',
            opts: ['Form 16', 'Form 16A', 'Form 15G', 'Challan 280'],
            ans: 'B',
            exp: 'Form 16 is for Salaries; Form 16A is for non-salary TDS deductions.',
            hint: '16A for non-salary.'
          },
          {
            q: 'Why verify vendor PAN status BEFORE finalizing invoice payout?',
            opts: ['Looks neat', 'Prevents failing to deduct 20% under Sec 206AA or facing disallowance', 'Changes GST rate', 'Lowers rent'],
            ans: 'B',
            exp: 'Pre-payout PAN verification avoids post-payment tax recovery disputes with vendors.',
            hint: 'Catch missing PANs before paying cash.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s3_ap_ar',
        title: 'Accounts Payable, Receivable & Working Capital Control',
        category: 'Finance & Accounting',
        description: 'Master 3-Way PO-GRN-Invoice matching, Cash Conversion Cycle (CCC), DSO/DPO optimization & credit limits.',
        iconName: 'Layers',
        tools: ['Excel Working Capital Tracker'],
        whereUsed: ['Procure-to-Pay (P2P)', 'Order-to-Cash (O2C)', 'Corporate Shared Services'],
        englishChannel: 'Corporate Finance Institute / Accounting Stuff',
        hindiChannel: 'Accounting Masterclass / Finance Ops Hindi',
        searchTopic: '3 Way Matching P2P O2C Cash Conversion Cycle Working Capital',
        lessonIds: ['bcom_s3_ap1', 'bcom_s3_ap2', 'bcom_s3_ap3'],
        lessonTitles: [
          'Procure-to-Pay (P2P): 3-Way Matching (PO + GRN + Vendor Invoice)',
          'Order-to-Cash (O2C): Credit Limits, Credit Holds & DSO Reduction',
          'Cash Conversion Cycle (CCC = DIO + DSO − DPO) Optimization'
        ],
        summaries: [
          'Stop overbilling and phantom invoices by matching Purchase Order, Goods Receipt Note (GRN), and Vendor Invoice.',
          'Enforce customer credit limits, automate reminders, and reconcile short-payments in O2C workflows.',
          'Calculate Cash Conversion Cycle days and understand how extending supplier terms vs faster collections frees cash.'
        ],
        concepts: [
          'Paying a vendor bill without checking GRN (warehouse Goods Receipt Note) means paying for 100 boxes when only 70 arrived! 3-Way Matching prevents leakage.',
          'Order-to-Cash (O2C) protects liquidity: never ship ₹5L fresh credit stock to a buyer already 60 days overdue above their credit limit.',
          'Cash Conversion Cycle = Days Inventory (DIO) + Days Receivables (DSO) − Days Payables (DPO). Shorter (or even negative!) CCC funds growth organically.'
        ],
        whyImportant: 'Global Capability Centers (Deloitte, EY, Accenture, Genpact) recruit thousands of B.Com freshers straight into P2P and O2C desks.',
        codeOrFormula: [
          '3-Way Match Check:\nPO_Qty == GRN_Received_Qty == Invoice_Billed_Qty AND PO_Price == Invoice_Price',
          'DIO = (Avg_Inventory / COGS) * 365\nDSO = (Avg_Receivables / Credit_Sales) * 365\nDPO = (Avg_Payables / COGS) * 365',
          'Cash Conversion Cycle (CCC) = DIO + DSO - DPO'
        ],
        keyTerms: [
          ['3-Way Matching', 'Verifying Purchase Order (authorized), GRN (received at dock), and Invoice (billed) agree before payout.'],
          ['GRN (Goods Receipt Note)', 'Warehouse dock proof confirming exact quantity and intact quality physically arrived.'],
          ['Cash Conversion Cycle (CCC)', 'Net days cash stays locked between paying suppliers and collecting from customers.'],
          ['Credit Hold', 'Automated ERP block pausing new dispatches when a customer exceeds credit days or limit.']
        ],
        branches: [
          ['P2P Controls', ['PO Authorization', 'GRN Dock Proof', '3-Way Variance Check']],
          ['O2C Collections', ['Credit Limit Scoring', 'Auto Credit Hold', 'Short-Pay Resolution']],
          ['Working Capital Math', ['DIO Inventory Days', 'DSO Debtor Days', 'DPO Creditor Days']],
          ['Cash Optimization', ['Early-Pay Discounts', 'Zero Idle Stock', 'Negative CCC Strategy']]
        ],
        realLife: [
          'Blocking a ₹2,40,000 invoice where vendor billed 120 units against a 100-unit PO and 95-unit GRN.',
          'Shortening DSO from 48 days to 32 days to unlock ₹18 Lakhs cash without taking a bank loan.',
          'Explaining how Amazon achieves negative CCC by collecting checkout UPI today while paying suppliers 45 days later.'
        ],
        mistakes: [
          'Authorizing vendor payments purely on email requests without a matched GRN.',
          'Stretching DPO aggressively past agreed terms and losing reliable supplier deliveries or early-pay discounts.'
        ],
        practicalGoals: [
          'Audit 5 sample P2P invoice packets for 3-Way PO-GRN-Invoice price/quantity variances in Excel.',
          'Apply Customer Credit Limit & Overdue Hold formulas on a 6-buyer O2C order queue.',
          'Calculate DIO, DSO, DPO, and Cash Conversion Cycle across 2 years and diagnose cash flow improvement.'
        ],
        expectedOutputs: [
          '3-Way Match Exception Sheet flagging qty/rate discrepancies.',
          'O2C Credit Hold approval queue.',
          'CCC comparison model quantifying rupee cash unlocked by cutting 10 DSO days.'
        ],
        quizzes: [
          {
            q: 'What are the 3 documents verified during Procure-to-Pay "3-Way Matching"?',
            opts: ['PAN, Aadhaar, GSTIN', 'Purchase Order (PO), Goods Receipt Note (GRN), and Vendor Invoice', 'Cheque, Cash, Draft', 'P&L, BS, Trial Balance'],
            ans: 'B',
            exp: 'Matches what was ordered (PO), physically received (GRN), and billed (Invoice).',
            hint: 'Ordered + Received + Billed.'
          },
          {
            q: 'PO was for 100 units @ ₹500. Warehouse GRN received 80 intact units. Vendor billed 100 units @ ₹500. What should AP do?',
            opts: ['Pay full ₹50,000 immediately', 'Hold payment / pay only 80 received units and raise Debit Note for 20 short-supplied units', 'Delete PO', 'Double quantity'],
            ans: 'B',
            exp: 'Never pay for unreceived goods lacking GRN proof.',
            hint: 'Pay only confirmed GRN receipt.'
          },
          {
            q: 'DIO = 40 days, DSO = 35 days, DPO = 30 days. What is the Cash Conversion Cycle (CCC)?',
            opts: ['105 days', '45 days (40 + 35 − 30)', '5 days', '35 days'],
            ans: 'B',
            exp: 'CCC = DIO + DSO − DPO = 40 + 35 − 30 = 45 days.',
            hint: 'Add inventory & debtor days, subtract payable days.'
          },
          {
            q: 'What does a NEGATIVE Cash Conversion Cycle (e.g., −15 days) mean?',
            opts: ['Company is bankrupt', 'Company collects cash from customers 15 days BEFORE having to pay suppliers', 'Zero sales', 'High losses'],
            ans: 'B',
            exp: 'Negative CCC creates supplier-funded positive cash float as revenue scales.',
            hint: 'Cash arrives before supplier payment is due.'
          },
          {
            q: 'In Order-to-Cash (O2C), what happens when a buyer hits Credit Hold?',
            opts: ['Free discount issued', 'New credit orders pause until overdue balances clear or finance grants override', 'Invoice deleted', 'Bank closed'],
            ans: 'B',
            exp: 'Prevents throwing good inventory after uncollected bad debts.',
            hint: 'Stops further credit exposure.'
          },
          {
            q: 'Which P2P fraud does 3-Way Matching stop immediately?',
            opts: ['Fake/phantom service or goods bills where nothing was ordered or delivered', 'Customer cash discount', 'Bank interest', 'Depreciation'],
            ans: 'A',
            exp: 'Phantom invoices lack authorized POs and physical dock GRNs.',
            hint: 'Blocks fictitious billing.'
          },
          {
            q: 'How does cutting DSO (Debtor Days) from 50 to 35 impact company cash?',
            opts: ['Drains cash', 'Unlocks 15 days worth of credit sales directly into the bank', 'Raises debt', 'Slows sales'],
            ans: 'B',
            exp: 'Faster collections directly lower working capital borrowing need.',
            hint: 'Cash comes in 15 days sooner.'
          },
          {
            q: 'A supplier offers "2/10 Net 30" (2% discount if paid in 10 days vs 30 days). Paying on Day 10 earns roughly what annualized return?',
            opts: ['2% p.a.', '~37% annualized (worth taking if borrowing costs 10%!)', '0.5% p.a.', '100%'],
            ans: 'B',
            exp: '(2 / 98) × (365 / 20) ≈ 37.2% annualized return—far cheaper than 10% CC/OD interest!',
            hint: '2% saved for paying 20 days early.'
          },
          {
            q: 'Why check "Unapplied Cash" before escalating O2C customer short-payments?',
            opts: ['Customer may have paid via NEFT omitting invoice reference, leaving money unallocated', 'Saves electricity', 'Changes GST rate', 'Deletes ledger'],
            ans: 'A',
            exp: 'Matching unallocated receipts avoids embarrassing disputes with paying buyers.',
            hint: 'Verify unallocated bank receipts.'
          }
        ]
      }),
      buildCompactCourse({
        id: 'bcom_s3_payroll',
        title: 'Payroll Processing & Statutory Deductions (PF, ESI, PT)',
        category: 'Finance & Accounting',
        description: 'Build Excel Payroll sheets covering CTC vs Gross, Basic/HRA splits, PF (12%), ESI (0.75%/3.25%), Prof. Tax & Payslips.',
        iconName: 'Users',
        tools: ['Excel Payroll Engine'],
        whereUsed: ['SME Payroll Desks', 'HR-Finance Ops', 'Compliance Outsourcing'],
        englishChannel: 'ClearTax / HR Payroll Basics',
        hindiChannel: 'Accounting Masterclass / Payroll Excel Hindi',
        searchTopic: 'Payroll Calculation Excel PF ESI PT Salary Sheet Hindi',
        lessonIds: ['bcom_s3_pr1', 'bcom_s3_pr2', 'bcom_s3_pr3'],
        lessonTitles: [
          'Salary Components: CTC, Basic, HRA, Allowances & Attendance LOP',
          'Statutory Payroll Rules: EPF (12%), ESI (≤₹21k) & Professional Tax',
          'Monthly Salary Register Reconciliation & Payroll Journal Posting'
        ],
        summaries: [
          'Break annual CTC cleanly into Monthly Basic (40–50%), HRA, Special Allowance, and Loss-of-Pay (LOP) attendance pro-rating.',
          'Compute Employee/Employer PF (12% capped at ₹15k wage option), ESI (0.75% Emp / 3.25% Er if Gross ≤₹21k), and state PT.',
          'Pass accurate consolidated Monthly Payroll Journal Entries tying Net Salary Payable, PF/ESI/TDS Payable, and CTC Expense.'
        ],
        concepts: [
          'Gross Salary != CTC: CTC includes Employer PF + Gratuity/Bonus on top of Gross Salary, whereas In-Hand Net Pay subtracts Employee PF, ESI, PT, and TDS from Earned Gross!',
          'ESI applies strictly when Gross Monthly Salary ≤ ₹21,000 (0.75% deducted from employee, 3.25% paid by employer). Above ₹21,000, ESI drops to ₹0.',
          'Booking Net Cash Paid directly to "Salary Expense" omits statutory liabilities—proper Payroll Journals credit Net Salary Payable + PF Payable + TDS Payable separately.'
        ],
        whyImportant: 'Every SME and corporate accounting team runs monthly payroll by the 1st–7th; Excel payroll fluency makes commerce graduates immediately deployable.',
        codeOrFormula: [
          'Earned_Basic = Basic * (Paid_Days / Month_Days)\nEmployee_PF = MIN(Earned_Basic, 15000) * 0.12',
          'ESI_Employee = IF(Earned_Gross <= 21000, ROUNDUP(Earned_Gross * 0.0075, 0), 0)\nESI_Employer = IF(Earned_Gross <= 21000, ROUNDUP(Earned_Gross * 0.0325, 0), 0)',
          'Payroll Journal:\nDr. Salary Expense (Gross) + Dr. Employer PF/ESI\n  Cr. Net Salary Payable | Cr. PF Payable (Emp+Er) | Cr. ESI/PT/TDS Payable'
        ],
        keyTerms: [
          ['Loss of Pay (LOP)', 'Pro-rata deduction from monthly salary for unpaid leave days beyond eligible leave.'],
          ['EPF (Provident Fund)', '12% employee + 12% employer retirement contribution (with ₹15,000 statutory wage ceiling option).'],
          ['ESI Threshold (₹21,000)', 'Employee State Insurance medical cover mandatory when monthly Gross ≤ ₹21,000 (0.75% + 3.25%).'],
          ['ECR Challan', 'Monthly Electronic Challan-cum-Return filed on EPFO portal by 15th of following month.']
        ],
        branches: [
          ['Earnings Structure', ['CTC vs Gross', 'Basic + HRA + Spec', 'LOP Pro-Rata Math']],
          ['Statutory Rules', ['PF 12% + Admin', 'ESI ≤₹21k Rule', 'State Prof. Tax (PT)']],
          ['Payroll Register', ['Excel IF Formulas', 'Net In-Hand Check', 'Bank Upload Sheet']],
          ['Payroll Accounting', ['Salary Expense Dr', 'Payables Split Cr', '15th Challan Due Date']]
        ],
        realLife: [
          'Computing April salary for an employee earning ₹18,000 Gross with 2 LOP days (including exact ESI and PF).',
          'Booking consolidated monthly Payroll Journal so Balance Sheet tracks exact PF Payable due on the 15th.',
          'Fixing why an employee’s ESI deduction stayed active after an appraisal pushed Gross from ₹20,000 to ₹24,000 (contribution period rule).'
        ],
        mistakes: [
          'Applying 0.75% ESI on an employee earning ₹45,000 Gross/month.',
          'Recording only Net In-Hand bank transfer as Salary Expense while forgetting Employee PF/TDS liabilities.'
        ],
        practicalGoals: [
          'Build a 5-employee Excel Salary Register calculating Earned Gross after LOP days.',
          'Add automated PF (12%), ESI (=IF(Gross<=21000,...)), and Net In-Hand formulas.',
          'Draft the complete monthly Payroll Accounting Journal Entry from your register totals.'
        ],
        expectedOutputs: [
          'Error-free 5-staff Payroll Excel Register with dynamic IF/MIN statutory formulas.',
          'Clean Bank Payout summary matching Net In-Hand total.',
          'Balanced Monthly Payroll Journal Entry.'
        ],
        quizzes: [
          {
            q: 'What is the monthly Gross Salary eligibility ceiling for mandatory ESI coverage in India?',
            opts: ['₹10,000', '₹21,000', '₹50,000', '₹1,00,000'],
            ans: 'B',
            exp: 'Employees earning Gross ≤ ₹21,000/month are covered under ESI.',
            hint: 'Twenty-one thousand rupees.'
          },
          {
            q: 'An eligible employee earns ₹16,000 Gross in a month. What are the standard Employee vs Employer ESI rates?',
            opts: ['12% / 12%', '0.75% Employee / 3.25% Employer', '2% / 5%', '10% / 10%'],
            ans: 'B',
            exp: 'Employee contributes 0.75% and Employer contributes 3.25% of Gross.',
            hint: '0.75% vs 3.25%.'
          },
          {
            q: 'By what date next month must monthly EPF & ESI challans normally be paid?',
            opts: ['7th', '15th of the following month', '30th', '1st'],
            ans: 'B',
            exp: 'PF and ESI monthly dues fall on the 15th (unlike TDS on the 7th).',
            hint: 'Fifteenth of next month.'
          },
          {
            q: 'If Monthly Gross is ₹30,000 in a 30-day month and an employee takes 2 LOP days, Earned Gross is:',
            opts: ['₹30,000', '₹28,000', '₹29,000', '₹26,000'],
            ans: 'B',
            exp: '30,000 × (28 / 30) = ₹28,000.',
            hint: 'Pro-rate for 28 paid days.'
          },
          {
            q: 'Why does Gross Salary Expense in P&L EXCEED the Net Cash wired to employee bank accounts?',
            opts: ['Accounting error', 'Gross Salary includes Employee PF, ESI, PT & TDS withheld and payable to statutory authorities', 'Bank steals money', 'HRA is negative'],
            ans: 'B',
            exp: 'Total salary cost equals Net Payout + Statutory Employee Deductions (+ Employer PF/ESI).',
            hint: 'Deductions are still part of employee cost.'
          },
          {
            q: 'Which component forms the mandatory calculation base for standard 12% EPF?',
            opts: ['Basic Pay (+ DA where applicable)', 'Travel reimbursement', 'Bonus only', 'Laptop allowance'],
            ans: 'A',
            exp: 'PF applies on Basic + Dearness Allowance + retaining allowances (not true HRA).',
            hint: 'Basic wage base.'
          },
          {
            q: 'In Excel, which formula enforces the ₹15,000 statutory Basic PF cap?',
            opts: ['=MAX(Basic, 15000)*0.12', '=MIN(Basic, 15000)*0.12', '=AVERAGE(Basic, 15000)', '=SUM(Basic, 15000)'],
            ans: 'B',
            exp: 'MIN(Basic, 15000) caps the calculation wage at ₹15,000 when Basic exceeds ₹15k.',
            hint: 'Take smaller of Basic or 15,000.'
          },
          {
            q: 'Who receives Employee Professional Tax (PT) deductions?',
            opts: ['Central Income Tax Dept', 'Respective State Government municipal/commercial tax authority', 'PF Office', 'Company CEO'],
            ans: 'B',
            exp: 'Professional Tax is a state-level levy (capped at ₹2,500/year constitutionally).',
            hint: 'State-level tax.'
          },
          {
            q: 'What should trigger an immediate Payroll Audit check before releasing salaries?',
            opts: ['Negative Net Pay, missing Bank IFSC, or duplicated Employee IDs', 'Clean attendance', 'Weekend birthday', 'Standard Basic %'],
            ans: 'A',
            exp: 'Pre-payout validation catches negative/duplicate pay before bank files run.',
            hint: 'Exceptions before bank upload.'
          }
        ]
      })
    ]
  }
];
