import type { Lesson, LessonSection, QuizQuestion } from './lessons'

// Original teaching summaries informed by Stoil Jotev, Configuring SAP S/4HANA Finance
// (SAP PRESS / Rheinwerk, 2019). These are not reproductions of the book.
type Topic = {
  id: string; title: string; subtitle: string; minutes: number; level: string;
  objectives: string[]; sections: { heading: string; points: string[] }[];
  takeaways: string[]; exercise: string;
  quiz: { question: string; options: string[]; answer: number; explanation: string }[];
  chapter: string; pages: string;
  edition?: string;
}
const book = 'https://www.sap-press.com/4857'
const defaultEdition = 'SAP S/4HANA Finance concepts based on a 2019 On-Premise-oriented configuration guide. Validate every configuration step against the target release, country and deployment edition. Public Cloud configuration differs materially.'
const topics: Topic[] = [
{
 id:'book-project-preparation',title:'Finance implementation: project preparation and approach',subtitle:'Turn business goals into a controlled SAP S/4HANA Finance implementation plan.',minutes:18,level:'Beginner → Intermediate',
 objectives:['Explain why project objectives and scope must be explicit','Compare greenfield and brownfield approaches at a high level','Identify the core finance project roles and planning decisions'],
 sections:[
 {heading:'1. Start with business outcomes',points:['Define measurable outcomes before discussing configuration: reporting needs, close-cycle targets, control requirements, legal entities, currencies and process pain points.','Agree the project scope, exclusions, assumptions, success measures, timeline, decision owners and escalation path.','A finance implementation is a business change programme, not only a technical installation. Finance leaders and process owners must participate in design decisions.']},
 {heading:'2. Greenfield and brownfield',points:['A greenfield approach designs a new solution and migrates selected data and processes. It can support process redesign but requires careful data conversion, adoption planning and historical-data decisions.','A brownfield conversion starts from an existing SAP system and must assess custom code, data quality, add-ons, process compatibility and simplification impacts. It preserves more existing configuration but does not remove the need for redesign decisions.','The choice depends on business goals, system condition, compliance, time, cost, appetite for change and the supported conversion path—not on a universal rule.']},
 {heading:'3. Build the delivery team',points:['Typical stakeholders include finance process owners, FI and CO leads, integration specialists, data migration, testing, security/authorisations, technical platform teams and business key users.','Create a decision log, RAID register (risks, assumptions, issues and dependencies), scope baseline, communication plan and responsibility matrix.','Reserve time for design reviews, testing, reconciliation, training, cutover rehearsal and hypercare.']}
 ],
 takeaways:['Agree business outcomes and scope before configuring SAP.','Greenfield and brownfield have different data, process and change risks.','Finance process owners must own business decisions and sign-offs.'],
 exercise:'For a company with three legal entities, two currencies and a slow month-end close, write three measurable project objectives and list the stakeholders who must approve the design.',
 quiz:[
 {question:'What should guide the project scope?',options:['Only the number of SAP screens','Agreed business outcomes, requirements and constraints','A consultant’s preferred template alone','The shortest possible timeline'],answer:1,explanation:'Scope should trace to business requirements, outcomes, constraints and explicit decisions.'},
 {question:'Which statement about greenfield and brownfield is most accurate?',options:['They are identical technical upgrades','Greenfield always costs less','They represent different implementation/conversion approaches with different risks','Brownfield removes the need for testing'],answer:2,explanation:'Each approach has distinct process, data, customisation and change considerations.'}
 ],chapter:'1',pages:'47–57'
},
{
 id:'book-requirements-fit-gap',title:'Requirements analysis and localization fit-gap',subtitle:'Translate finance requirements into standard-process decisions and documented gaps.',minutes:20,level:'Intermediate',
 objectives:['Structure FI, CO and logistics integration requirements','Explain fit-to-standard and fit-gap analysis','Identify localization areas requiring country-specific validation'],
 sections:[
 {heading:'1. Analyse end-to-end requirements',points:['Collect requirements across General Ledger, AP, AR, Asset Accounting, Bank Accounting, Controlling, reporting, close and integration with purchasing, inventory and sales.','For each requirement capture the business owner, trigger, input data, accounting result, controls, volume, frequency, reporting need and exception path.','Trace the process across modules. For example, a supplier invoice may depend on purchase order, goods receipt, tax determination, GR/IR and payment settings.']},
 {heading:'2. Fit-gap decisions',points:['Compare the requirement with standard SAP capability and the target edition/release. Classify it as fit, configuration need, process change, supported extension/integration, or genuine gap requiring further assessment.','Prefer standard processes when they meet the requirement. Record the reason and business owner for every deviation; avoid customising merely to copy an old screen or habit.','Maintain a requirements traceability matrix linking requirement → design decision → configuration object → test case → evidence → approval.']},
 {heading:'3. Localization and statutory scope',points:['Assess local accounting standards, tax, withholding, payment formats, bank connectivity, language, legal reporting and country-specific business practices.','For India, treat GST, TDS/withholding, e-invoicing, statutory reports and bank formats as separate validation workstreams. Requirements change over time and must be confirmed against current official guidance and the target SAP release.','Do not assume a global template or a 2019 example is valid for every country or current statutory period.']}
 ],
 takeaways:['Requirements should describe business outcomes and controls, not just desired screens.','Record fit-gap decisions and link them to tests.','Localization must be validated for country, date, edition and release.'],
 exercise:'Create a fit-gap entry for a requirement to pay suppliers through two Indian banks with different file formats. Identify the business questions and test evidence needed.',
 quiz:[
 {question:'A fit-gap assessment compares:',options:['User names with job titles','Business requirements with standard product capability','Only two company codes','The number of invoices with the number of vendors'],answer:1,explanation:'Fit-gap determines whether standard capability meets the requirement and how any gap should be addressed.'},
 {question:'Why must localization be checked separately?',options:['Tax and statutory rules vary by country and change over time','All countries use identical tax rules','Localization is only a user-interface setting','It eliminates integration testing'],answer:0,explanation:'Country-specific tax, accounting, reporting and payment requirements require current validation.'}
 ],chapter:'2',pages:'59–71'
},
{
 id:'book-global-finance-settings',title:'Global Finance settings: organization, ledgers and currencies',subtitle:'Understand the foundational structures that shape accounting and reporting.',minutes:24,level:'Intermediate',
 objectives:['Distinguish company, company code, controlling area and operating concern','Explain leading and non-leading ledger concepts','Describe currency types, exchange rates and tax configuration dependencies'],
 sections:[
 {heading:'1. Organizational structure',points:['A company represents a corporate group or legal consolidation context; a company code is the core FI organizational unit for which a complete set of accounts can be produced.','A controlling area provides the organisational framework for management accounting. Its relationship to company codes must support the intended controlling and currency design.','An operating concern is an organisational structure used in Profitability Analysis. Its design depends on the chosen CO-PA approach and reporting needs.','Document the assignments and validate fiscal year, chart of accounts, currencies, country and reporting requirements before downstream configuration.']},
 {heading:'2. Ledgers and accounting principles',points:['Ledgers support parallel accounting and reporting requirements. A leading ledger is central to the standard ledger design; additional ledgers can represent other accounting principles or valuation views.','Plan ledger groups, accounting principles, currencies and fiscal-year requirements together. Asset valuation and other finance processes may depend on these assignments.','Do not copy ledger designs from another company without checking statutory and group-reporting requirements.']},
 {heading:'3. Currencies and exchange rates',points:['S/4HANA finance can represent company-code, group and other currency views. Currency types determine how amounts are stored and reported for the relevant ledger and scenario.','Exchange-rate types distinguish purposes such as average, closing or planning rates. Rate maintenance and conversion rules affect valuation and reporting.','Test foreign-currency postings, exchange-rate differences, valuation and financial statements using realistic business cases.']},
 {heading:'4. Tax foundation',points:['Tax procedures organise tax calculation logic; tax codes represent tax treatments selected in business transactions. Tax configuration interacts with country, condition logic and account determination.','The exact tax procedure, code setup and supported localisation vary by country and release. For India, validate GST/TDS requirements with current official guidance and an implementation specialist.']}
 ],
 takeaways:['Company code is the core FI legal reporting unit.','Ledger, accounting principle and currency design must be planned together.','Tax procedures and tax codes are country- and release-sensitive.'],
 exercise:'A group reports under group and local accounting principles and operates in INR and USD. List the design questions to resolve before configuring ledgers and currencies.',
 quiz:[
 {question:'Which organizational unit is the core FI unit for a complete set of accounts?',options:['Company code','Cost centre','Operating concern','Purchasing group'],answer:0,explanation:'The company code is the central FI organizational unit for legal financial statements.'},
 {question:'Why should ledger and currency design be planned together?',options:['They determine only screen colours','Ledger reporting views and currency valuation requirements are connected','Currencies are unrelated to accounting principles','It avoids defining company codes'],answer:1,explanation:'Ledger, accounting principle, currency type and valuation requirements influence each other.'}
 ],chapter:'3',pages:'73–111'
},
{
 id:'book-gl-master-document-splitting',title:'General Ledger design: chart of accounts and document splitting',subtitle:'Build a controlled G/L structure and understand balanced reporting by dimensions.',minutes:24,level:'Intermediate',
 objectives:['Explain chart of accounts and account groups','Describe G/L account master-data design','Explain document splitting and zero-balance logic'],
 sections:[
 {heading:'1. Chart of accounts and account groups',points:['A chart of accounts organises G/L accounts into a consistent structure for recording and reporting. Design account numbering and naming around business reporting, statutory needs and governance.','Account groups help classify accounts and control aspects of master-data maintenance such as number intervals and field behaviour, depending on the system design.','G/L account design includes account type, balance-sheet or P&L classification, reconciliation/open-item settings where relevant, field status and company-code-specific controls.']},
 {heading:'2. Reconciliation and operational accounts',points:['Reconciliation accounts connect subledger postings (such as customer and supplier balances) to the General Ledger. Direct manual posting restrictions help preserve subledger integrity.','Separate operational accounts where meaningful for reporting and controls, but avoid unnecessary account proliferation. Document the business owner and reporting purpose for each account group.']},
 {heading:'3. Document splitting',points:['Document splitting distributes accounting line items across dimensions such as profit centre or segment so that balanced financial statements can be produced for those dimensions.','The design involves choosing splitting characteristics, classifying G/L accounts and document types, defining rules and considering a zero-balance clearing account.','Test normal postings, cross-dimensional transactions, clearing, tax, payments, reversals and exceptional documents. Incorrect splitting design can cause posting failures or misleading segment reporting.']}
 ],
 takeaways:['A chart of accounts is a governed reporting structure, not just a list of numbers.','Reconciliation accounts preserve the link between subledgers and G/L.','Document splitting must be designed and tested across complete business processes.'],
 exercise:'A company needs balanced profit-centre reporting. Describe the master-data and document-splitting decisions required before enabling the design.',
 quiz:[
 {question:'What is the purpose of a reconciliation account?',options:['Store user passwords','Connect subledger balances with the General Ledger','Replace all customer master data','Calculate exchange rates'],answer:1,explanation:'Subledger postings update the assigned reconciliation account so that the G/L reflects customer or supplier balances.'},
 {question:'Document splitting is primarily used to:',options:['Split one invoice PDF into pages','Derive balanced financial line items for selected dimensions','Create duplicate vendor accounts','Change the company code currency'],answer:1,explanation:'It supports balanced reporting by dimensions such as profit centre or segment when configured appropriately.'}
 ],chapter:'4',pages:'113–130'
},
{
 id:'book-gl-automation-closing',title:'G/L automatic postings, period-end and financial reporting',subtitle:'Connect account determination, open periods, valuation, clearing and close controls.',minutes:23,level:'Intermediate → Advanced',
 objectives:['Explain automatic account determination in integrated processes','Describe key G/L period-end activities','Identify core financial reporting and reconciliation controls'],
 sections:[
 {heading:'1. Automatic account determination',points:['Integrated processes can create FI postings automatically. Purchasing flows may post inventory, consumption, GR/IR and vendor liabilities; sales flows may post receivables, revenue, tax and cost of goods sold.','Account determination links business conditions and transaction keys to the G/L accounts that receive the postings. Design it with process owners and test the complete business flow.','When an account is missing or incorrect, trace the originating process, valuation class or account assignment, transaction key and relevant configuration—not only the FI document.']},
 {heading:'2. Periodic processing',points:['Posting-period controls determine when transactions may be posted. Define who can open or close periods, which account types are permitted and how emergency postings are governed.','Foreign-currency valuation remeasures relevant open items and balances using the configured valuation approach and exchange rates. Differences may generate unrealised gain/loss and adjustment postings.','Open-item clearing matches eligible debit and credit items. Balance carryforward transfers closing balances into the new fiscal year according to the ledger and account rules.','Intercompany reconciliation compares reciprocal balances and investigates timing, currency, mapping and missing-document differences.']},
 {heading:'3. Reporting and review',points:['Financial statements, balance reports, tax reports and line-item/drilldown analysis provide different views of the same accounting data. Reconcile totals to supporting ledgers and operational subledgers.','Build a close checklist with ownership, prerequisite status, execution evidence, exception review and sign-off. Do not treat a successful job completion as proof that the result is correct.','Available Fiori apps and classic transactions vary by release and deployment edition. Confirm current app names and authorisations in the target system.']}
 ],
 takeaways:['Automatic postings depend on correct integration and account determination.','Close includes period controls, valuation, clearing, reconciliation and carryforward.','Review results and exceptions; a completed job alone is not sufficient evidence.'],
 exercise:'A foreign-currency supplier invoice remains unpaid at month-end. Outline the checks and accounting impacts to consider during valuation and close.',
 quiz:[
 {question:'GR/IR is commonly used to manage:',options:['The timing difference between goods receipt and supplier invoice','Employee attendance','Customer credit limits only','Depreciation keys'],answer:0,explanation:'GR/IR helps account for goods received before the corresponding invoice, and vice versa.'},
 {question:'What should happen after a foreign-currency valuation run?',options:['Ignore all generated differences','Review valuation results, postings and exceptions','Delete the supplier invoice','Close every period automatically'],answer:1,explanation:'The result must be reviewed and reconciled according to the configured accounting policy.'}
 ],chapter:'4',pages:'131–155'
},
{
 id:'book-ap-business-partner',title:'Accounts Payable: Business Partner, invoices and GR/IR',subtitle:'Follow supplier master data and invoice processing through the accounting impact.',minutes:22,level:'Intermediate',
 objectives:['Explain supplier Business Partner roles and views','Compare FI and MM invoice entry contexts','Describe GR/IR, payment terms and AP reporting'],
 sections:[
 {heading:'1. Business Partner foundation',points:['In S/4HANA, supplier master data is managed through the Business Partner approach. General data is shared, while company-code-specific finance data supports reconciliation accounts, payment controls and other finance settings.','Purchasing-related views and partner functions may be required for integrated procurement. Maintain clear ownership of supplier creation, change approvals and duplicate checks.','The exact roles, screens and apps differ between On-Premise/Private Cloud and Public Cloud.']},
 {heading:'2. Invoice and credit memo processing',points:['A supplier invoice entered directly in FI typically recognises an expense or asset, applicable input tax and a supplier liability. The debit/credit treatment depends on the transaction and tax configuration.','An invoice matched to a purchase order and goods receipt follows the MM invoice-verification process and can use quantity/price tolerances and GR/IR clearing.','GR/IR is a timing-clearing mechanism: goods receipt and invoice receipt may occur at different times. Investigate aged balances, quantity differences, price variances and missing documents.']},
 {heading:'3. Payment terms and controls',points:['Payment terms determine due dates and may define cash-discount conditions. Payment blocks and approval controls help prevent unauthorised or premature payment.','Payment execution depends on payment methods, bank determination, supplier bank data, company-code settings and payment-run parameters.','AP reports should support supplier balances, open items, due dates, payment status and reconciliation to the G/L.']}
 ],
 takeaways:['Business Partner is the S/4HANA master-data foundation for suppliers.','FI invoices and MM-integrated invoices follow different process paths.','GR/IR and payment controls need active reconciliation and exception review.'],
 exercise:'A purchase order is received in full, but the supplier invoice is for a higher quantity and price. Identify the documents and checks to investigate before payment.',
 quiz:[
 {question:'Which master-data approach is central to S/4HANA supplier management?',options:['Business Partner','Material Ledger','Profit centre group','Operating concern'],answer:0,explanation:'Supplier data is represented through the Business Partner model with relevant supplier roles and views.'},
 {question:'What does an uncleared GR/IR balance often indicate?',options:['A possible timing or quantity/price mismatch between receipt and invoice','A completed bank reconciliation','A customer credit memo','A depreciation method'],answer:0,explanation:'GR/IR differences can arise when goods and invoices are recorded at different times or with differing quantities/values.'}
 ],chapter:'5',pages:'157–195'
},
{
 id:'book-ar-business-partner',title:'Accounts Receivable: customer master, billing and collections',subtitle:'Understand customer Business Partner data and the route from billing to cleared cash.',minutes:22,level:'Intermediate',
 objectives:['Explain customer Business Partner data','Trace FI and SD billing into receivables','Describe incoming payment, payment terms and AR reporting'],
 sections:[
 {heading:'1. Customer Business Partner',points:['Customer master data is managed using Business Partner roles and views. General data is shared; company-code data supports reconciliation, payment terms, dunning and correspondence; sales-area data supports the SD process.','Keep credit, payment, tax and partner data aligned with the business process and authorisation model. Avoid duplicate customer records and uncontrolled changes to bank or payment data.']},
 {heading:'2. Customer invoices and credit memos',points:['An FI customer invoice generally debits receivables and credits revenue and applicable tax accounts. A credit memo adjusts the customer balance and the relevant revenue/tax treatment.','When billing originates in Sales and Distribution, pricing, delivery, goods issue, revenue account determination and tax determination can contribute to the resulting FI document.','Reconcile billing documents to accounting documents and investigate account-determination, tax, pricing or interface errors.']},
 {heading:'3. Incoming payments and open items',points:['Incoming payments can clear invoices fully, partially or through residual-item handling depending on policy and configuration. Unapplied cash should be investigated and assigned using approved procedures.','Payment terms affect due dates and cash discounts. Dunning and collections processes help manage overdue receivables but depend on configured rules and business policy.','AR reporting should cover customer balances, open items, ageing, disputed items and reconciliation to the G/L.']}
 ],
 takeaways:['Customer Business Partner data supports FI and SD processes.','SD billing can generate accounting entries through pricing and account determination.','Cash application and open-item clearing are essential to reliable receivables.'],
 exercise:'A customer pays ₹60,000 against an invoice of ₹1,00,000. Explain the accounting effect and what remains open, assuming a simple partial-payment process with no other adjustments.',
 quiz:[
 {question:'Which data view supports customer sales processing?',options:['Sales-area data','Depreciation area','Costing variant','Bank statement posting rule'],answer:0,explanation:'Sales-area data supports the customer’s sales and distribution context.'},
 {question:'A partial receipt against an invoice normally means:',options:['The entire invoice is automatically written off','Cash is recorded and an unpaid balance remains or is handled by configured residual-item logic','Revenue is recognised a second time','The customer master is deleted'],answer:1,explanation:'The treatment of the remaining amount depends on whether the process uses partial payment or residual-item handling.'}
 ],chapter:'6',pages:'197–238'
},
{
 id:'book-asset-accounting-configuration',title:'Asset Accounting: structures, account determination and depreciation',subtitle:'Connect asset classes, depreciation areas and asset lifecycle postings.',minutes:25,level:'Intermediate → Advanced',
 objectives:['Explain chart of depreciation and depreciation areas','Describe asset class and account determination roles','Trace acquisition, depreciation and retirement at a high level'],
 sections:[
 {heading:'1. Organisational and master-data design',points:['A chart of depreciation groups depreciation areas and valuation rules for a relevant organisational context. Depreciation areas can represent different accounting or tax valuation views.','Asset classes group similar assets and influence master-data layout, number assignment and account determination. Screen layout and number-range decisions should support governance and asset reporting.','Account determination maps asset transactions and depreciation values to the relevant G/L accounts. Validate acquisition, accumulated depreciation, expense, retirement gain/loss and clearing accounts.']},
 {heading:'2. Asset lifecycle',points:['Acquisition can be integrated with Accounts Payable or other procurement processes. Capitalisation recognises an asset according to the applicable policy and evidence.','Transfers change asset assignment or location; retirement removes an asset through sale, scrapping or other approved disposal. The accounting result depends on acquisition cost, accumulated depreciation and proceeds.','Asset under construction and settlement processes may be required for projects that accumulate costs before final capitalisation.']},
 {heading:'3. Valuation and depreciation',points:['Depreciation keys combine calculation methods and time-control rules. Useful life, start date, residual value and convention influence the periodic expense.','Different depreciation areas may support local, group or tax valuations. Their ledger/accounting-principle relationship must be designed consistently with parallel accounting.','Run depreciation in a controlled sequence, review logs and posted values, reconcile asset subledger totals to the G/L and complete year-end checks.']}
 ],
 takeaways:['Asset classes, depreciation areas and account determination form the core design.','Acquisition, transfer, depreciation and retirement must reconcile to G/L.','Multiple valuation views require explicit accounting-principle and ledger design.'],
 exercise:'A machine is acquired for ₹12,00,000 and has an estimated useful life of five years. List the master-data and policy decisions needed before a depreciation plan can be configured. Do not assume a statutory rate.',
 quiz:[
 {question:'What is the purpose of a depreciation area?',options:['Represent a valuation view or accounting principle','Store supplier bank accounts','Define customer payment terms','Create a sales pricing condition'],answer:0,explanation:'Depreciation areas can represent different valuation views such as group, local or tax requirements.'},
 {question:'What does account determination do in Asset Accounting?',options:['Maps asset transactions to G/L accounts','Sets employee roles','Creates purchase orders','Defines exchange-rate types'],answer:0,explanation:'It determines which G/L accounts receive asset acquisition, depreciation and retirement postings.'}
 ],chapter:'7',pages:'239–297'
},
{
 id:'book-bank-accounting-payment-ebs',title:'Bank Accounting: house banks, payment program and bank statements',subtitle:'Understand how SAP selects payment banks and processes statement transactions.',minutes:25,level:'Intermediate → Advanced',
 objectives:['Explain bank key, house bank and bank account concepts','Describe automatic payment proposal and payment run','Explain account symbols, posting rules and electronic bank statement matching'],
 sections:[
 {heading:'1. Bank master and house banks',points:['A bank key identifies a bank in the relevant country context. A house bank represents the organisation’s relationship with a bank for a company code; bank account IDs identify individual accounts.','Map bank accounts to the relevant G/L accounts and define controls for account ownership, currency, payment use and reconciliation.','Bank account management capabilities and apps vary by deployment edition and release.']},
 {heading:'2. Automatic Payment Program (APP)',points:['The payment process selects due open items using parameters such as run date, company code, payment method, due date and account range.','A payment proposal is a review stage: inspect selected items, exceptions, blocked invoices, missing bank data and bank-selection results before execution.','The payment run posts payment documents, clears eligible open items and may create payment media. Payment methods and bank determination control how and from where funds are sent.','Segregate proposal review, approval and payment execution. Test rejected, blocked, duplicate and foreign-currency cases.']},
 {heading:'3. Electronic bank statements',points:['Electronic bank statements import bank-reported transactions and help match external cash movements with SAP open items or configured posting logic.','Account symbols group bank transaction types; posting rules define the debit/credit behaviour and account assignment; external transaction codes map bank statement codes to SAP processing.','Reconcile statement opening/closing balances, matched items, posting errors and unexplained differences. Formats and field interpretation depend on the bank and country.']}
 ],
 takeaways:['House banks and bank account IDs connect company-code payments to actual bank accounts.','Always review and approve a payment proposal before the payment run.','Electronic bank statement configuration relies on account symbols, posting rules and transaction mapping.'],
 exercise:'A payment proposal excludes one overdue supplier invoice because bank data is missing. Describe the checks and approvals required before rerunning the proposal.',
 quiz:[
 {question:'What is the main purpose of the payment proposal?',options:['Preview and analyse proposed payments and exceptions before execution','Close the fiscal year','Create asset classes','Post all invoices a second time'],answer:0,explanation:'The proposal is a control stage for reviewing selection, bank determination and errors before payment execution.'},
 {question:'In electronic bank statement processing, posting rules define:',options:['How statement transactions are posted and assigned','The employee leave calendar','The company code currency','The customer sales area'],answer:0,explanation:'Posting rules determine the posting logic and account assignment for bank statement transactions.'}
 ],chapter:'8',pages:'299–338'
},
{
 id:'book-co-cost-centre-allocations',title:'Controlling: cost elements, cost centres and allocations',subtitle:'Design overhead cost tracking and understand planning and periodic allocation cycles.',minutes:25,level:'Intermediate → Advanced',
 objectives:['Explain the controlling area and integrated cost accounts','Describe cost centre and activity type master data','Compare distribution, assessment and activity allocation'],
 sections:[
 {heading:'1. General Controlling foundation',points:['The controlling area is the organisational framework for management accounting. Confirm company-code assignments, currencies, fiscal-year settings and operational reporting needs.','In S/4HANA, cost elements are integrated with G/L accounts rather than maintained as a separate classic master-data concept. Account type and related settings determine whether an account can carry primary or secondary cost behaviour.','Versions support different planning or reporting views. Number ranges and master-data governance should be documented.']},
 {heading:'2. Cost centre master data',points:['A cost centre represents an organisational responsibility area where costs are collected, analysed and managed. It commonly has validity dates, responsible person, hierarchy assignment and standard attributes.','Activity types represent measurable services provided by a cost centre, such as machine hours or labour hours. Statistical key figures provide allocation drivers such as headcount, floor area or number of transactions.','Automatic account assignment and substitution can derive CO objects, but rules must be transparent and tested for exceptions.']},
 {heading:'3. Actual postings and periodic allocations',points:['Actual costs may originate from FI postings, procurement, payroll interfaces or other integrated processes. Validate that the receiving cost object and cost account are correct.','Distribution reallocates primary costs while preserving the original cost element; assessment reallocates costs using an assessment cost element. Choose the method based on reporting and traceability requirements.','Activity allocation charges receiving cost objects for measured internal services using activity quantities and prices.','Planning should cover cost values, activity quantities/prices and statistical key figures. Compare actuals to plan and investigate unusual variances.']}
 ],
 takeaways:['Cost centres collect overhead costs for responsibility and performance analysis.','Activity types and statistical key figures provide allocation quantities and drivers.','Distribution, assessment and activity allocation have different accounting/reporting purposes.'],
 exercise:'The IT cost centre must allocate monthly support cost to three departments using employee headcount. Explain which master data, statistical key figure and allocation approach you would assess.',
 quiz:[
 {question:'In S/4HANA, primary and secondary cost elements are represented through:',options:['G/L accounts with relevant account types','Only vendor master records','Bank statement formats','Asset number ranges'],answer:0,explanation:'Cost elements are integrated into the G/L account model in S/4HANA.'},
 {question:'Which allocation method retains the original primary cost element?',options:['Distribution','Assessment','Asset retirement','Foreign currency valuation'],answer:0,explanation:'Distribution reallocates primary costs while retaining the original primary cost element.'}
 ],chapter:'9–10',pages:'341–423'
},
{
 id:'book-internal-orders-profit-centres',title:'Internal Orders and Profit Centre Accounting',subtitle:'Track temporary cost objects and produce responsibility-based profitability views.',minutes:24,level:'Advanced',
 objectives:['Explain internal order lifecycle and settlement','Describe profit centre master data and derivation','Explain document splitting and reporting dependencies'],
 sections:[
 {heading:'1. Internal order lifecycle',points:['Internal orders collect costs and, where applicable, revenues for a defined activity such as a campaign, event, repair or investment. Order types influence number ranges, master-data controls and business purpose.','Budget availability control can prevent or warn about spending beyond approved limits, depending on configuration. Planning, actual postings and settlement rules should be designed together.','Settlement transfers collected balances to appropriate receivers such as cost centres, assets or other objects. Validate settlement profiles, receiver rules, periods and reconciliation.']},
 {heading:'2. Profit centre design',points:['Profit centres represent internal responsibility or business areas for which management wants to measure revenues, costs, assets or results. Define a standard hierarchy and governance for master-data assignments.','Profit centre derivation can use assigned objects, substitution or other configured logic. Test the derivation on representative postings and document override controls.','Document splitting can support balanced financial reporting by profit centre or segment. Its design must align with the G/L, document types and business transactions.']},
 {heading:'3. Reporting and controls',points:['Use internal order reports to monitor budget, actuals, commitments and settlement status. Use profit-centre reports to compare performance and investigate unassigned or incorrectly derived values.','Reconcile FI and CO views, review period-end open balances and ensure settlement and derivation jobs complete with acceptable exceptions.']}
 ],
 takeaways:['Internal orders collect costs for defined activities and settle them to receivers.','Profit centres support responsibility-based performance reporting.','Derivation and document splitting require end-to-end testing.'],
 exercise:'A company tracks a marketing campaign using an internal order and wants campaign costs settled to a cost centre. Outline the order setup, budget checks, postings and settlement review.',
 quiz:[
 {question:'What is the purpose of an internal order?',options:['Collect costs/revenues for a defined activity','Replace the company code','Maintain exchange rates','Create a customer tax code'],answer:0,explanation:'Internal orders provide a focused cost object for activities, projects or other defined purposes.'},
 {question:'Profit centre derivation should be tested because:',options:['It determines the management dimension assigned to postings','It changes the bank statement format','It replaces G/L account groups','It automatically approves supplier payments'],answer:0,explanation:'Incorrect derivation can misstate responsibility reporting and segment-level results.'}
 ],chapter:'11–12',pages:'425–507'
},
{
 id:'book-copa-product-costing',title:'Profitability Analysis and Product Costing',subtitle:'Connect market-segment margins with planned and actual product costs.',minutes:26,level:'Advanced',
 objectives:['Distinguish account-based and costing-based CO-PA at a high level','Explain characteristics and derivation in profitability analysis','Describe key inputs to product cost planning and actual costing'],
 sections:[
 {heading:'1. Profitability Analysis',points:['Profitability Analysis evaluates results by market segments such as customer, product, region or sales organisation. The chosen characteristics should support decisions and be consistently derived from source transactions.','Account-based profitability analysis is integrated with financial accounting and the Universal Journal approach. Costing-based CO-PA uses value fields and a distinct data model; the two approaches have different capabilities and design considerations.','Characteristic derivation and data flow determine whether billing, overhead and production costs reach the intended market segment. Validate the result from source document to profitability report.']},
 {heading:'2. Product cost planning',points:['Product cost estimates depend on material master data, bill of materials, routing, work centres, activity prices, costing variant, valuation strategy, overhead and cost component structure.','A costing variant brings together control settings that govern how a cost estimate is calculated. The cost component structure groups the result into meaningful categories such as material, labour and overhead.','Review quantity structure, validity dates, lot size, procurement assumptions and price sources before releasing a standard cost estimate.']},
 {heading:'3. Material Ledger and actual costing',points:['Material Ledger supports material valuation across currencies and valuation views in relevant S/4HANA scenarios. Activation and design have system-wide consequences and should be planned early.','Actual costing can calculate periodic actual prices and distribute price differences through inventory and consumption according to the configured approach.','Reconcile price differences, inventory values and consumption postings. Do not assume all Material Ledger functions or activation options are identical across releases and editions.']}
 ],
 takeaways:['CO-PA design depends on market-segment characteristics and derivation.','Product cost estimates depend on reliable quantity structures and valuation settings.','Material Ledger and actual costing require careful design and period-end reconciliation.'],
 exercise:'A manufacturer wants margin by product and customer and a standard cost estimate for a finished product. List the master data and integration flows required.',
 quiz:[
 {question:'Which data helps build a quantity-structure-based product cost estimate?',options:['BOM and routing','Customer dunning area only','Bank statement rules','Vendor payment block'],answer:0,explanation:'The BOM supplies component quantities and routing/work centres supply operation and activity information.'},
 {question:'What does characteristic derivation support in CO-PA?',options:['Assigning market-segment values to profitability records','Creating bank keys','Changing depreciation conventions','Closing vendor accounts'],answer:0,explanation:'Derivation fills or determines profitability characteristics from source data and configured rules.'}
 ],chapter:'13–14',pages:'509–629'
},
{
 id:'book-group-reporting',title:'Group Reporting and consolidation configuration concepts',subtitle:'Understand the building blocks used to collect and consolidate group financial data.',minutes:19,level:'Advanced',
 objectives:['Explain the purpose of group consolidation','Identify consolidation ledger, version and dimension concepts','Describe financial statement items and data collection tasks'],
 sections:[
 {heading:'1. Consolidation purpose',points:['Group Reporting combines financial information from consolidation units to produce group-level statements and support consolidation adjustments. It addresses a different reporting layer from an individual company code’s local books.','Define consolidation scope, group structure, reporting currency, consolidation units, periods and accounting policies before designing configuration.']},
 {heading:'2. Configuration building blocks',points:['A consolidation ledger and consolidation version help define the data and reporting context. Dimensions identify relevant organisational or reporting attributes.','Financial statement items provide the consolidation account structure. Subitem categories and subitems add detail for selected movements or disclosures.','Document types and number ranges classify consolidation postings. Data collection tasks and task groups organise the collection and processing sequence.']},
 {heading:'3. Governance and validation',points:['Design intercompany matching, ownership and consolidation-of-investments requirements with group accounting specialists.','Reconcile source financial data to collected balances, validate mappings, review eliminations and document consolidation adjustments.','The source guide describes an SAP S/4HANA 1809-era Group Reporting solution. Confirm current product architecture, capabilities and configuration in the target release before using this as an implementation blueprint.']}
 ],
 takeaways:['Group Reporting serves consolidated group reporting, beyond individual company-code accounting.','Ledger, version, dimensions and financial statement items form key design elements.','Validate the current Group Reporting product and release before implementation.'],
 exercise:'A group has four subsidiaries and needs consolidated reporting in a group currency. List the scope, mapping and reconciliation decisions required.',
 quiz:[
 {question:'What is the primary purpose of Group Reporting?',options:['Consolidate financial information for group reporting','Create supplier bank accounts','Calculate employee overtime','Replace all local company codes'],answer:0,explanation:'Group Reporting supports consolidation across the defined group structure.'},
 {question:'Why must this chapter’s technical guidance be checked against a current release?',options:['The guide describes an older product generation and features can evolve','Configuration never changes','Group reporting is not part of finance','Only screen colours change'],answer:0,explanation:'The book was published in 2019 and refers to an earlier Group Reporting generation; current architecture must be verified.'}
 ],chapter:'15',pages:'631–661'
},
{
 id:'book-migration-testing-cutover',title:'Finance data migration, testing and go-live support',subtitle:'Prepare reliable opening balances, prove business processes and control the transition to production.',minutes:27,level:'Advanced',
 objectives:['Compare greenfield and brownfield finance migration concerns','Describe unit, integration and user acceptance testing','Build a finance cutover and hypercare control checklist'],
 sections:[
 {heading:'1. Migration planning',points:['Separate master data, open items, balances, asset values, controlling objects and historical information. Decide what is migrated, archived, transformed or retained outside the new system.','For conversion projects, assess readiness, custom code, data consistency and the impact of changed data models. For new implementations, define migration objects, mapping, cleansing and load sequence.','Run multiple mock migrations. Reconcile record counts, control totals, subledger-to-G/L balances, asset values, open items and currency totals. Retain evidence and resolve exceptions before production.']},
 {heading:'2. Testing strategy',points:['Unit testing checks a configuration or process component in isolation. Integration testing validates connected processes such as procurement-to-payment and order-to-cash. User acceptance testing confirms the solution supports real business work.','Create test cases from requirements and include normal, negative, boundary, authorisation, volume and period-end scenarios. Assign owners, expected results, test data, evidence and defect severity.','Retest fixes and run regression tests for impacted processes. Business users should formally approve critical scenarios and unresolved defects should be assessed before go-live.']},
 {heading:'3. Cutover and go-live',points:['Prepare a sequenced cutover plan with owners, dependencies, start/end criteria, communication, fallback steps and business blackout windows. Rehearse the plan and keep a decision log.','Typical finance checks include migrated G/L balances and open items, customer/vendor balances, asset values, tax codes, number ranges, posting periods, bank settings, controlling structures and key reports.','After go-live, validate critical end-to-end transactions and reconcile results. Hypercare needs incident triage, named process owners, job monitoring, daily review and a controlled handover to long-term support.']}
 ],
 takeaways:['Migration success is measured by reconciled and usable data, not just a completed load.','Testing must cover isolated configuration and end-to-end business processes.','Cutover, sign-off and hypercare require named owners and evidence.'],
 exercise:'Draft a cutover checklist for a finance go-live covering AP, AR, GL, assets, bank accounting and CO. Include one reconciliation and one sign-off for each area.',
 quiz:[
 {question:'What is the strongest evidence that a finance migration is ready?',options:['The upload job ended without a technical error','Reconciled balances, open items and business validation evidence','The number of files uploaded','A screenshot of the login screen'],answer:1,explanation:'Technical success must be followed by financial reconciliation and business validation.'},
 {question:'Integration testing should validate:',options:['Only one configuration screen','Connected end-to-end processes across modules','Only user passwords','Only the colour theme'],answer:1,explanation:'Integration testing checks whether connected business processes and their accounting impacts work together.'}
 ],chapter:'16–18',pages:'663–736'
}
]

const toSection = (section: Topic['sections'][number]): LessonSection => ({ heading: section.heading, english: section.points, telugu: [] })
const toQuestion = (question: Topic['quiz'][number]): QuizQuestion => ({
 question: question.question, questionTe: '', options: question.options, optionsTe: [],
 answer: question.answer, explanation: question.explanation, explanationTe: ''
})
export const bookGuideLessons: Lesson[] = topics.map((topic) => ({
 id: topic.id,
 module: 'S/4HANA Finance Configuration & Project Delivery',
 moduleId: 'book-guide',
 title: topic.title,
 titleTe: '',
 subtitle: topic.subtitle,
 minutes: topic.minutes,
 level: topic.level,
 objectives: topic.objectives,
 objectivesTe: [],
 sections: topic.sections.map(toSection),
 keyTakeaways: topic.takeaways,
 keyTakeawaysTe: [],
 exercise: topic.exercise,
 exerciseTe: '',
 quiz: topic.quiz.map(toQuestion),
 edition: topic.edition ?? defaultEdition,
 status: 'review-needed',
 sources: [{ label: `Stoil Jotev, Configuring SAP S/4HANA Finance (SAP PRESS, 2019), Chapter ${topic.chapter}, printed pages ${topic.pages}`, url: book }]
}))

export const bookGuideModule = {
 id: 'book-guide',
 title: 'S/4HANA Finance Configuration & Project Delivery',
 titleTe: '',
 description: 'Source-informed lessons on finance configuration, controlling, migration, testing and go-live, with release-aware caveats.',
 descriptionTe: ''
}
