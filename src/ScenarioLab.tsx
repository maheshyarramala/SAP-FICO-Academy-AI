import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, ShieldCheck, Target } from 'lucide-react'
import { readLocalValue, writeLocalValue } from './storage'
type Case = {id:string;title:string;te:string;brief:string;briefTe:string;impact:string[];impactTe:string[];q:[string,string[],number,string][]}
const cases: Case[] = [
  {
    "id": "vendor",
    "title": "Vendor invoice and payment",
    "te": "Vendor Invoice మరియు Payment",
    "brief": "Supplier invoice for office supplies is ₹12,000 on credit, approved and paid later by bank transfer.",
    "briefTe": "Office Supplies కోసం ₹12,000 Supplier Invoice Credit పై వచ్చింది; Approve చేసి తర్వాత Bank Transfer ద్వారా చెల్లించారు.",
    "impact": [
      "Invoice: Dr Office Supplies Expense ₹12,000; Cr Supplier Payable ₹12,000.",
      "Payment: Dr Supplier Payable ₹12,000; Cr Bank ₹12,000."
    ],
    "impactTe": [
      "Invoice: Office Supplies Expense Debit ₹12,000; Supplier Payable Credit ₹12,000.",
      "Payment: Supplier Payable Debit ₹12,000; Bank Credit ₹12,000."
    ],
    "q": [
      [
        "Which event first creates the supplier liability?",
        [
          "Supplier invoice posting",
          "Bank payment",
          "Purchase requisition",
          "Bank statement import"
        ],
        0,
        "The approved supplier invoice recognises the payable."
      ],
      [
        "What is the simplified invoice entry?",
        [
          "Dr Bank / Cr Revenue",
          "Dr Expense / Cr Supplier Payable",
          "Dr Supplier Payable / Cr Bank",
          "Dr Customer / Cr Sales"
        ],
        1,
        "The expense is recognised and a supplier liability is created."
      ],
      [
        "What does the later payment do?",
        [
          "Creates the expense again",
          "Clears payable and reduces bank",
          "Increases revenue",
          "Creates a receivable"
        ],
        1,
        "Payment settles the liability; it should not record the expense twice."
      ]
    ]
  },
  {
    "id": "customer",
    "title": "Customer invoice and partial receipt",
    "te": "Customer Invoice మరియు Partial Receipt",
    "brief": "A customer is billed ₹50,000 for services and pays ₹30,000. Ignore tax for this exercise.",
    "briefTe": "Services కోసం Customer కు ₹50,000 Invoice ఇచ్చారు; ₹30,000 అందింది. Tax పక్కనపెట్టండి.",
    "impact": [
      "Billing: Dr Customer Receivable ₹50,000; Cr Service Revenue ₹50,000.",
      "Receipt clears ₹30,000; ₹20,000 remains open."
    ],
    "impactTe": [
      "Billing: Customer Receivable Debit ₹50,000; Service Revenue Credit ₹50,000.",
      "₹30,000 Receipt Clear అవుతుంది; ₹20,000 Open గా ఉంటుంది."
    ],
    "q": [
      [
        "Which event normally creates the receivable?",
        [
          "Sales order",
          "Billing posting",
          "Picking",
          "Supplier payment"
        ],
        1,
        "Billing normally posts the customer open item and revenue/tax lines."
      ],
      [
        "How much remains due?",
        [
          "₹80,000",
          "₹50,000",
          "₹30,000",
          "₹20,000"
        ],
        3,
        "₹50,000 less ₹30,000 received leaves ₹20,000."
      ],
      [
        "What should be checked before clearing?",
        [
          "Customer, currency, amount and invoice reference",
          "Only salesperson",
          "Only warehouse",
          "Employee leave"
        ],
        0,
        "Correct matching prevents clearing the wrong customer item."
      ]
    ]
  },
  {
    "id": "asset",
    "title": "Asset acquisition and depreciation",
    "te": "Asset Acquisition మరియు Depreciation",
    "brief": "Equipment costs ₹2,40,000, residual value ₹20,000 and useful life five years. Assume straight-line depreciation.",
    "briefTe": "Equipment Cost ₹2,40,000; Residual Value ₹20,000; Useful Life 5 Years. Straight-line Depreciation అనుకోండి.",
    "impact": [
      "Capitalisation: Dr Fixed Asset ₹2,40,000; Cr vendor/bank as applicable.",
      "Annual depreciation: (₹2,40,000 − ₹20,000) ÷ 5 = ₹44,000."
    ],
    "impactTe": [
      "Capitalisation: Fixed Asset Debit ₹2,40,000; తగిన విధంగా Vendor/Bank Credit.",
      "Annual Depreciation: (₹2,40,000 − ₹20,000) ÷ 5 = ₹44,000."
    ],
    "q": [
      [
        "What is annual depreciation?",
        [
          "₹48,000",
          "₹44,000",
          "₹40,000",
          "₹20,000"
        ],
        1,
        "Depreciable amount ₹2,20,000 divided by five years is ₹44,000."
      ],
      [
        "Does depreciation itself represent cash payment?",
        [
          "Yes, always",
          "No, it allocates depreciable cost",
          "Only on sale",
          "Only on supplier payment"
        ],
        1,
        "Depreciation is an accounting allocation, not a cash outflow."
      ],
      [
        "Which evidence supports capitalisation?",
        [
          "Approved invoice and acceptance evidence",
          "Verbal estimate only",
          "Bank screenshot only",
          "Customer quotation"
        ],
        0,
        "Capitalisation needs evidence and policy-based assessment."
      ]
    ]
  },
  {
    "id": "bank",
    "title": "Bank statement reconciliation",
    "te": "Bank Statement Reconciliation",
    "brief": "Bank statement shows an unrecorded ₹590 fee and an unmatched customer receipt of ₹25,000.",
    "briefTe": "Bank Statement లో నమోదు కాని ₹590 Fee, Match కాని ₹25,000 Customer Receipt ఉన్నాయి.",
    "impact": [
      "Verified fee: Dr Bank Charges Expense ₹590; Cr Bank ₹590.",
      "Investigate payer, reference, date and remittance evidence before clearing the ₹25,000 receipt."
    ],
    "impactTe": [
      "Verified Fee: Bank Charges Expense Debit ₹590; Bank Credit ₹590.",
      "₹25,000 Receipt Clear చేసే ముందు Payer, Reference, Date, Remittance Evidence పరిశీలించండి."
    ],
    "q": [
      [
        "Why can bank and G/L balances differ temporarily?",
        [
          "Timing differences and unrecorded items",
          "G/L is never updated",
          "Debits are ignored",
          "Reconciliation is optional"
        ],
        0,
        "Outstanding payments, deposits in transit and unrecorded fees create timing differences."
      ],
      [
        "What is safe for an unmatched receipt?",
        [
          "Clear oldest invoice",
          "Investigate payer and remittance reference",
          "Post as revenue immediately",
          "Delete statement line"
        ],
        1,
        "Identify payer and intended invoice before posting or clearing."
      ],
      [
        "How is a verified bank fee recorded?",
        [
          "Dr Bank Charges / Cr Bank",
          "Dr Bank / Cr Revenue",
          "Dr Supplier / Cr Inventory",
          "Dr Customer / Cr Bank"
        ],
        0,
        "Expense is recognised and bank asset is reduced."
      ]
    ]
  },
  {
    "id": "inventory",
    "title": "Goods receipt and GR/IR",
    "te": "Goods Receipt మరియు GR/IR",
    "brief": "80 units of stock material at standard price ₹100 each are received. Supplier invoice has not arrived.",
    "briefTe": "Standard Price ₹100 ఉన్న Stock Material 80 Units అందాయి. Supplier Invoice ఇంకా రాలేదు.",
    "impact": [
      "Illustrative receipt: Dr Inventory ₹8,000; Cr GR/IR ₹8,000.",
      "Matching invoice later clears GR/IR and recognises supplier payable; exact postings depend on configuration."
    ],
    "impactTe": [
      "Illustrative Receipt: Inventory Debit ₹8,000; GR/IR Credit ₹8,000.",
      "Matching Invoice GR/IR Clear చేసి Supplier Payable గుర్తిస్తుంది; ఖచ్చితమైన Posting Configuration పై ఆధారపడుతుంది."
    ],
    "q": [
      [
        "What is the receipt value?",
        [
          "₹800",
          "₹8,000",
          "₹80,000",
          "₹100"
        ],
        1,
        "80 × ₹100 = ₹8,000."
      ],
      [
        "What does GR/IR do?",
        [
          "Customer deposit",
          "Temporary clearing between goods and invoice receipt",
          "Depreciation reserve",
          "Revenue account"
        ],
        1,
        "GR/IR bridges timing between goods receipt and invoice receipt."
      ],
      [
        "How should old unmatched GR/IR items be handled?",
        [
          "Force zero",
          "Investigate ageing, quantities, invoices and reversals",
          "Delete account",
          "Ignore permanently"
        ],
        1,
        "Ageing analysis and evidence-based resolution are safer."
      ]
    ]
  },
  {
    "id": "cost",
    "title": "Cost centre allocation and period close",
    "te": "Cost Centre Allocation మరియు Period Close",
    "brief": "A ₹12,000 electricity invoice is assigned to Administration. An approved rule allocates 25% to another department.",
    "briefTe": "₹12,000 Electricity Invoice Administration కు Assign అయింది. Approved Rule ప్రకారం 25% మరో Department కు Allocate చేస్తారు.",
    "impact": [
      "Initial expense: Dr Utilities Expense ₹12,000 with Administration cost centre; Cr payable/bank.",
      "Allocation: ₹12,000 × 25% = ₹3,000; it changes management cost assignment, not the external supplier invoice."
    ],
    "impactTe": [
      "Initial Expense: Utilities Expense Debit ₹12,000 తో Administration Cost Centre; Payable/Bank Credit.",
      "Allocation: ₹12,000 × 25% = ₹3,000; Management Cost Assignment మారుతుంది, Supplier Invoice రెండోసారి నమోదు కాదు."
    ],
    "q": [
      [
        "How much cost is allocated?",
        [
          "₹300",
          "₹1,200",
          "₹3,000",
          "₹12,000"
        ],
        2,
        "₹12,000 × 25% = ₹3,000."
      ],
      [
        "What does a cost centre represent?",
        [
          "Responsibility area for cost collection and analysis",
          "Bank account",
          "Customer invoice",
          "Company code replacement"
        ],
        0,
        "Cost centres support responsibility-based cost planning and analysis."
      ],
      [
        "What should happen before period close?",
        [
          "Reconcile balances and investigate material open items",
          "Post unexplained entries",
          "Delete audit evidence",
          "Disable controls"
        ],
        0,
        "Reconciliation and documented review are important close controls."
      ]
    ]
  }
]
type Props = {language:'en'|'te'}
export default function ScenarioLab({language}:Props) {
 const te=language==='te'; const [active,setActive]=useState<string|null>(null); const [step,setStep]=useState(0); const [answers,setAnswers]=useState<Record<number,number>>({}); const [checked,setChecked]=useState(false); const [finished,setFinished]=useState(false)
 const [results,setResults]=useState<Record<string,number>>(()=>{try{return JSON.parse(readLocalValue('sap-fico-scenario-results-v1')||'{}') as Record<string,number>}catch{return {}}})
 const item=cases.find(x=>x.id===active); const q=item?.q[step]; const score=useMemo(()=>item?item.q.reduce((n,x,i)=>n+(answers[i]===x[2]?1:0),0):0,[item,answers])
 const start=(id:string)=>{setActive(id);setStep(0);setAnswers({});setChecked(false);setFinished(false)}
 const finish=()=>{if(!item)return;const next={...results,[item.id]:Math.max(results[item.id]??0,score)};setResults(next);writeLocalValue('sap-fico-scenario-results-v1',JSON.stringify(next));setFinished(true)}
 return <div className="scenario-lab-page"><div className="page-intro"><div className="eyebrow">{te?'ప్రాక్టికల్ ప్రాక్టీస్':'HANDS-ON PRACTICE'}</div><h1>Practical Scenario Lab</h1><p>{te?'వ్యాపార పరిస్థితులను పరిష్కరించి అకౌంటింగ్ ప్రభావం తెలుసుకోండి.':'Solve realistic business situations, choose the accounting treatment and review the reasoning.'}</p></div>
 {!item?<><div className="scenario-summary"><Target size={18}/><span>{te?'పూర్తి చేసిన Scenarios':'Completed scenarios'}</span><strong>{Object.keys(results).length} / {cases.length}</strong></div><div className="scenario-grid">{cases.map((c,i)=><article className="scenario-card" key={c.id}><div className="scenario-card-top"><span>CASE {String(i+1).padStart(2,'0')}</span><span>{c.q.length} QUESTIONS</span></div><h3>{te?c.te:c.title}</h3><p>{te?c.briefTe:c.brief}</p><div className="scenario-card-bottom"><small>{results[c.id]!==undefined?'Best score '+results[c.id]+'/'+c.q.length:'Not attempted'}</small><button className="primary-button" onClick={()=>start(c.id)}>{te?'ప్రారంభించండి':'Start scenario'} <ArrowRight size={14}/></button></div></article>)}</div></>:<section className="scenario-workspace"><button className="scenario-back" onClick={()=>setActive(null)}><ArrowLeft size={15}/>{te?'అన్ని Scenarios':'All scenarios'}</button><div className="scenario-work-header"><h2>{te?item.te:item.title}</h2><span>{finished?item.q.length:step+1} / {item.q.length}</span></div><div className="scenario-brief"><strong>{te?'CASE వివరాలు':'CASE BRIEF'}</strong><p>{te?item.briefTe:item.brief}</p></div>
 {!finished?<div className="scenario-question"><div className="scenario-progress"><span style={{width:((step+1)/item.q.length*100)+'%'}}/></div><div className="eyebrow">{te?'ప్రశ్న':'QUESTION'} {step+1}</div><h3>{q?.[0]}</h3><div className="scenario-options">{q?.[1].map((option,i)=><button key={option} disabled={checked} className={'scenario-option '+(answers[step]===i?'selected ':'')+(checked&&i===q[2]?'answer-correct ':'')+(checked&&answers[step]===i&&i!==q[2]?'answer-wrong':'')} onClick={()=>setAnswers(v=>({...v,[step]:i}))}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>{checked&&q&&<div className={'scenario-feedback '+(answers[step]===q[2]?'good':'bad')}><strong>{answers[step]===q[2]?(te?'సరైన సమాధానం':'Correct'):(te?'మళ్లీ ప్రయత్నించండి':'Not quite')}</strong><p>{q[3]}</p></div>}<div className="scenario-controls">{!checked?<button className="primary-button" disabled={answers[step]===undefined} onClick={()=>setChecked(true)}>{te?'సమాధానం తనిఖీ':'Check answer'}</button>:<button className="primary-button" onClick={()=>{if(step===item.q.length-1)finish();else{setStep(x=>x+1);setChecked(false)}}}>{step===item.q.length-1?(te?'ముగించండి':'Finish scenario'):(te?'తదుపరి ప్రశ్న':'Next question')} <ArrowRight size={14}/></button>}</div></div>:<div className="scenario-result"><CheckCircle2 size={30}/><div className="eyebrow">{te?'మీ ఫలితం':'YOUR RESULT'}</div><strong>{score} / {item.q.length}</strong><p>{Math.round(score/item.q.length*100)}% score</p><h3>{te?'అంచనా అకౌంటింగ్ ప్రభావం':'Expected learning impact'}</h3><ul>{(te?item.impactTe:item.impact).map(x=><li key={x}>{x}</li>)}</ul><button className="primary-button" onClick={()=>start(item.id)}><RotateCcw size={14}/>{te?'మళ్లీ ప్రయత్నించండి':'Try again'}</button></div>}</section>}
 <div className="scenario-safety"><ShieldCheck size={15}/>{te?'ఇది విద్యా Simulation మాత్రమే. SAP System అనుసంధానం లేదు; నిజమైన Transaction Post చేయబడదు.':'Educational simulation only. No SAP system is connected and no real transaction is posted.'}</div></div>
}