# Curriculum Map — Beginner to Advanced

**Audience:** Complete beginner. No accounting or SAP experience assumed.
**Languages:** English + Telugu explanations.
**Edition scope:** S/4HANA On-Premise, Private Cloud, and Public Cloud. Every edition-specific lesson must label its applicability and release scope.

This is a syllabus map, not a claim that lessons are already written. Each topic must be expanded into a complete lesson before being marked available.

## Learning path

### 1. Accounting foundations
- What accounting is; business transactions; accounting equation.
- Assets, liabilities, equity, income, expenses.
- Double-entry bookkeeping; debit and credit rules.
- Journal entries, general ledger, subsidiary ledgers, trial balance.
- Cash vs accrual accounting; prepaid/accrued items.
- Accounts payable and receivable concepts.
- Bank reconciliation; fixed assets; depreciation.
- Financial statements: balance sheet, P&L, cash flow.
- GST/TDS awareness for Indian business examples.
- Practice: classify transactions and prepare journal entries.

### 2. ERP and SAP foundations
- ERP concepts, business process integration, master vs transaction data.
- SAP product landscape and S/4HANA overview.
- SAP GUI and SAP Fiori concepts; navigation and roles.
- Client, company, company code, business area/segment concepts.
- Chart of accounts, fiscal year variant, posting period variant.
- Currency, document types, number ranges, field status.
- Organizational assignments and configuration dependencies.
- Difference between implementation, rollout, support and upgrade projects.

### 3. Financial Accounting — General Ledger (FI-GL)
- G/L master data, account groups, reconciliation accounts.
- Posting, document principles, parked/held documents where applicable.
- Open item management, clearing, recurring and accrual postings.
- Ledgers, currencies, parallel accounting and document splitting.
- Financial statement versions and reporting.
- Period-end close, foreign currency valuation, balance carryforward.
- Error analysis and reconciliation.

### 4. Accounts Payable (FI-AP)
- Supplier master and Business Partner model.
- Invoice, credit memo, down payment, outgoing payment.
- Automatic payment process concepts and payment methods.
- Payment terms, cash discounts, withholding tax.
- Vendor open items, clearing, dunning context.
- AP reconciliation and common errors.

### 5. Accounts Receivable (FI-AR)
- Customer master and Business Partner model.
- Customer invoice, credit memo, incoming payment.
- Dunning, disputes/collections concepts, residual and partial payments.
- Credit management integration overview.
- AR reconciliation and common errors.

### 6. Asset Accounting (FI-AA)
- Asset classes, master records and account determination.
- Acquisition, capitalization, transfer, retirement and sale.
- Depreciation areas, keys, useful life and depreciation run.
- Asset under construction and investment measures.
- Asset history sheet and FI integration.
- S/4HANA asset accounting considerations and migration.

### 7. Bank Accounting and cash
- House banks, bank accounts, account symbols and payment methods.
- Electronic bank statement concepts and posting rules.
- Bank reconciliation, cash journal concepts, cash positioning overview.
- Bank fees, returns, clearing and troubleshooting.

### 8. India tax concepts
- GST fundamentals and input/output tax concepts.
- TDS/withholding tax fundamentals and process overview.
- Tax codes, condition/tax procedure concepts, reporting dependencies.
- India localization differences by release and deployment edition.
- Clearly identify where legal/tax advice or current statutory verification is required.

### 9. Controlling (CO)
- CO purpose, FI integration and controlling-area organisational structure.
- Cost centre master data, standard hierarchy, planning and actual-cost analysis.
- Activity types, activity prices, statistical key figures, distribution and assessment.
- Internal orders: order types, statuses, budget awareness, settlement rules and lifecycle.
- Profit centres, cost-centre assignments, segment reporting and reconciliation.
- Product costing: BOM/routing inputs, activity prices, overhead, cost component structures and standard cost estimates.
- Production-order actual costs, WIP, variance analysis and settlement.
- Profitability Analysis: market segments, account-based and costing-based CO-PA concepts, S/4HANA Margin Analysis.
- FI–CO integration, primary and secondary cost accounts, Universal Journal and ACDOCA.
- Planning, allocations, settlement, reconciliation and period-end controls.

### 10. S/4HANA advanced concepts
- Universal Journal and ACDOCA.
- Business Partner and customer/vendor integration.
- Ledgers, currencies, parallel valuation and document splitting.
- Material Ledger, standard versus periodic actual price and actual costing overview.
- Embedded analytics, CDS views, analytical queries, finance reporting, authorisations and performance.
- Data migration, simplification items and compatibility views.
- Central Finance and Group Reporting overview.
- Extensibility and integration concepts; avoid unsupported claims about internals.

### 11. Configuration Academy

**On-Premise / Private Cloud**
- IMG, SPRO, SAP Reference IMG, Customizing lifecycle and transport controls.
- Enterprise structure: company, company code and organisational assignments.
- FI foundations: chart of accounts, account groups, fiscal year, posting periods, document types, number ranges and field status.
- AP/AR: Business Partner, reconciliation accounts, payment controls, dunning and account determination concepts.
- Asset Accounting: asset classes, depreciation areas, account determination and lifecycle testing.
- Bank accounting, house banks, payment formats and electronic bank statement controls.
- India localisation awareness: GST, TDS/withholding and statutory integration; current tax/legal validation required.
- CO: controlling area, cost centres, activity types, allocations and FI integration.

**SAP S/4HANA Cloud Public Edition**
- Central Business Configuration (CBC), project experience and implementation workspaces.
- Scope items, country/region selection, core finance settings and organisational structure.
- Configuration activities, activity identifiers, business roles/catalogs and Implementation Activities app.
- Business configuration transports, 2-system/3-system landscape differences and release-aware verification.
- Fit-to-standard, released configuration, supported extensibility and clean-core awareness.

**Cross-edition consultant skills**
- Requirements workshops, fit-to-standard, gap classification and decision logs.
- FI/CO configuration blueprint, dependencies, integration matrix and ownership.
- Unit, integration, regression and UAT testing; test evidence and defect triage.
- Transport/change management, cutover, reconciliation, go-live and production support.
- Exact configuration paths, activity IDs, apps and settings must be verified for the named release, country and edition.

### 12. End-to-end process integration — Phase 6 authored
- Procure-to-Pay (P2P): requisition, PO, goods receipt, GR/IR, invoice verification, supplier payment and three-way match.
- Order-to-Cash (O2C): sales order, delivery, goods issue, COGS, billing, receivables, incoming payment and clearing.
- Record-to-Report (R2R): operational postings, journals, accruals, subledger reconciliation, trial balance and statements.
- Acquire-to-Retire (A2R): asset acquisition, capitalisation, depreciation, transfer and retirement.
- Bank-to-Book: statement import, matching, clearing, bank fees and reconciliation.
- FI-MM integration: material valuation, goods movements, GR/IR and invoice differences.
- FI-SD integration: goods issue, billing, revenue, tax and customer accounting.
- FI-CO integration: cost centres, internal orders, profit centres, allocations and settlement.
- Month-end/year-end close: close calendar, depreciation, currency valuation, accruals, reconciliations, review and carryforward.
- Integrated distributor case study connecting purchasing, sales, inventory, FI, CO and close controls.
- Phase 6 contains ten draft lessons; exact postings and activities require verification in the target SAP release and tenant.

### 13. Implementation and support skills
- SAP Activate, discovery, fit-to-standard and requirements workshops.
- Business process documents and functional specifications.
- Configuration rationale, unit testing, SIT, UAT and regression.
- Data migration, reconciliation, cutover, go-live and hypercare.
- Incident management, root-cause analysis, production support and SLA.
- Change requests, transports, documentation and stakeholder communication.
- Realistic project scenarios and ethical interview storytelling.

### 14. Source-informed Finance Configuration & Project Delivery — 14 lessons added\n- Project preparation, greenfield/brownfield approach and team governance.\n- Requirements analysis, fit-gap decisions and localization.\n- Global FI settings: organization, ledgers, currencies and taxes.\n- G/L master data, document splitting, automatic postings and financial close.\n- AP and AR Business Partner processes, invoices, payments and open-item management.\n- Asset Accounting structures, account determination, depreciation and lifecycle.\n- Bank Accounting, automatic payments and electronic bank statements.\n- CO cost elements, cost centres, allocations, internal orders and profit centres.\n- Profitability Analysis, product costing, Material Ledger and Group Reporting.\n- Finance migration, testing, cutover, go-live and hypercare.\n\nThese lessons are informed by Stoil Jotev, *Configuring SAP S/4HANA Finance* (SAP PRESS, 2019), with chapter/page citations. They are original educational summaries, not reproduced book content. All are marked review-needed because the source is from 2019; validate technical steps against the target S/4HANA release, deployment edition and country.\n\n## Lesson quality standard

A lesson is not complete unless it includes:
- Objectives, prerequisites and detailed English explanation.
- A realistic business example and worked steps.
- Journal entries when accounting impact exists.
- SAP execution/configuration context and deployment-edition label.
- Verified transaction codes/Fiori apps/tables with release caveats.
- Integration, common errors and troubleshooting.
- Practical exercise, knowledge check, interview questions and revision notes.
- Reliable sources, review date and verification state.

## Content status vocabulary

- `planned`: topic mapped, lesson not authored.
- `draft`: lesson content being written.
- `review-needed`: drafted but technical review pending.
- `verified`: checked against cited authoritative sources for stated edition/release.
- `deprecated`: no longer recommended for the stated release; retain explanatory history if useful.

Never mark a topic complete solely because an AI generated an answer.
