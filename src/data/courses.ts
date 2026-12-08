export type Language = 'en' | 'te'

export interface BilingualText { en: string; te: string }
export interface LessonSection { heading: BilingualText; paragraphs: BilingualText[]; bullets?: BilingualText[] }
export interface QuizQuestion { prompt: BilingualText; options: BilingualText[]; answer: number; explanation: BilingualText }
export interface Lesson {
  id: string
  courseId: string
  order: number
  title: BilingualText
  summary: BilingualText
  level: 'Beginner' | 'Foundation'
  duration: number
  objectives: BilingualText[]
  sections: LessonSection[]
  example: { title: BilingualText; steps: BilingualText[] }
  entries?: { description: BilingualText; debit: string; credit: string; amount: string }[]
  practice: BilingualText[]
  interview: { question: BilingualText; answer: BilingualText }[]
  quiz: QuizQuestion[]
  editionNote?: BilingualText
  sources: { label: string; url: string }[]
}

export const courses = [
  { id: 'accounting', title: { en: 'Accounting Fundamentals', te: 'అకౌంటింగ్ పునాదులు' }, subtitle: { en: 'Learn the language of business before learning SAP.', te: 'SAP నేర్చుకునే ముందు వ్యాపార అకౌంటింగ్ భాషను అర్థం చేసుకోండి.' }, lessons: 6, color: 'blue' },
  { id: 'sap-foundations', title: { en: 'SAP & ERP Foundations', te: 'SAP మరియు ERP పునాదులు' }, subtitle: { en: 'Understand ERP, SAP S/4HANA and the structure behind business processes.', te: 'ERP, SAP S/4HANA మరియు వ్యాపార ప్రక్రియల నిర్మాణాన్ని అర్థం చేసుకోండి.' }, lessons: 5, color: 'violet' },
] as const

export const lessons: Lesson[] = [
{
 id:'acc-01', courseId:'accounting', order:1, level:'Beginner', duration:12,
 title:{en:'What is Accounting?',te:'అకౌంటింగ్ అంటే ఏమిటి?'},
 summary:{en:'Understand why businesses record transactions and how accounting turns activity into useful information.',te:'వ్యాపారాలు లావాదేవీలను ఎందుకు నమోదు చేస్తాయి, అకౌంటింగ్ ఆ సమాచారాన్ని ఎలా ఉపయోగకరంగా మారుస్తుందో తెలుసుకోండి.'},
 objectives:[
  {en:'Explain accounting in simple words.',te:'అకౌంటింగ్‌ను సులభమైన మాటల్లో వివరించగలగాలి.'},
  {en:'Identify a business transaction and source document.',te:'వ్యాపార లావాదేవీ మరియు దానికి ఆధారమైన పత్రాన్ని గుర్తించగలగాలి.'},
  {en:'Distinguish bookkeeping from accounting.',te:'బుక్‌కీపింగ్ మరియు అకౌంటింగ్ మధ్య తేడా తెలుసుకోవాలి.'}
 ],
 sections:[
  {heading:{en:'1. Meaning of accounting',te:'1. అకౌంటింగ్ అర్థం'},paragraphs:[
   {en:'Accounting is the systematic process of identifying, measuring, recording, classifying, summarising and communicating the financial effects of business transactions. It helps an owner understand what the business owns, what it owes, whether it earned a profit, and where cash went.',te:'వ్యాపార లావాదేవీల ఆర్థిక ప్రభావాన్ని గుర్తించడం, కొలవడం, నమోదు చేయడం, వర్గీకరించడం, సారాంశం చేయడం మరియు తెలియజేయడం అనే క్రమబద్ధమైన ప్రక్రియే అకౌంటింగ్. వ్యాపారానికి ఏమి ఉంది, ఎంత అప్పు ఉంది, లాభం వచ్చిందా, నగదు ఎక్కడ ఖర్చయిందో తెలుసుకోవడానికి ఇది సహాయపడుతుంది.'},
   {en:'Think of a small clothing shop. It buys shirts, sells them, pays rent, receives customer payments and may owe money to a supplier. If these events are not recorded, the owner cannot reliably know the stock value, profit or outstanding dues.',te:'ఒక చిన్న బట్టల దుకాణాన్ని ఊహించండి. అది షర్ట్లు కొనుగోలు చేస్తుంది, అమ్ముతుంది, అద్దె చెల్లిస్తుంది, కస్టమర్ల నుంచి డబ్బు తీసుకుంటుంది, సరఫరాదారునికి బాకీ ఉండవచ్చు. ఈ సంఘటనలను నమోదు చేయకపోతే స్టాక్ విలువ, లాభం లేదా బాకీలను యజమాని నమ్మకంగా తెలుసుకోలేడు.'}
  ],bullets:[
   {en:'Identify: decide whether an event has a measurable financial effect.',te:'గుర్తింపు: ఒక సంఘటనకు కొలవగల ఆర్థిక ప్రభావం ఉందో లేదో నిర్ణయించడం.'},
   {en:'Record and classify: enter it in the right accounts.',te:'నమోదు మరియు వర్గీకరణ: సరైన ఖాతాల్లో నమోదు చేయడం.'},
   {en:'Summarise and communicate: prepare reports for decisions.',te:'సారాంశం మరియు సమాచారం: నిర్ణయాల కోసం నివేదికలు తయారు చేయడం.'}
  ]},
  {heading:{en:'2. Bookkeeping vs accounting',te:'2. బుక్‌కీపింగ్ మరియు అకౌంటింగ్'},paragraphs:[
   {en:'Bookkeeping focuses on the accurate day-to-day recording of transactions. Accounting includes bookkeeping and also interpretation, analysis, reporting and decision support. A bookkeeper records a rent payment; an accountant also analyses rent expense and explains its impact on profit.',te:'బుక్‌కీపింగ్ ప్రధానంగా రోజువారీ లావాదేవీలను ఖచ్చితంగా నమోదు చేస్తుంది. అకౌంటింగ్‌లో బుక్‌కీపింగ్‌తో పాటు విశ్లేషణ, నివేదికలు మరియు నిర్ణయాలకు సహాయం కూడా ఉంటాయి. బుక్‌కీపర్ అద్దె చెల్లింపును నమోదు చేస్తాడు; అకౌంటెంట్ ఆ ఖర్చు లాభంపై చూపే ప్రభావాన్ని కూడా వివరిస్తాడు.'}
  ]},
  {heading:{en:'3. Source documents and audit trail',te:'3. ఆధార పత్రాలు మరియు ఆడిట్ ట్రైల్'},paragraphs:[
   {en:'A source document is evidence supporting a transaction: supplier invoice, sales invoice, receipt, bank statement, debit note, credit note or payment confirmation. Keep a clear link between the document and the accounting entry. This makes review, reconciliation and audit easier.',te:'లావాదేవీకి ఆధారంగా ఉండే పత్రాన్ని సోర్స్ డాక్యుమెంట్ అంటారు. ఉదాహరణలు: సరఫరాదారు ఇన్వాయిస్, అమ్మకాల ఇన్వాయిస్, రసీదు, బ్యాంక్ స్టేట్‌మెంట్, డెబిట్ నోట్, క్రెడిట్ నోట్ లేదా చెల్లింపు నిర్ధారణ. పత్రం మరియు అకౌంటింగ్ ఎంట్రీ మధ్య సంబంధాన్ని స్పష్టంగా ఉంచాలి. దీనివల్ల తనిఖీ, రీకన్సిలియేషన్ మరియు ఆడిట్ సులభమవుతాయి.'}
  ]}
 ],
 example:{title:{en:'Example: a shop pays monthly rent',te:'ఉదాహరణ: దుకాణం నెలవారీ అద్దె చెల్లిస్తుంది'},steps:[
  {en:'The shop receives a rent bill for ₹12,000 and pays it from its bank account.',te:'దుకాణానికి ₹12,000 అద్దె బిల్లు వస్తుంది, దాన్ని బ్యాంక్ ఖాతా నుంచి చెల్లిస్తుంది.'},
  {en:'The bill and bank payment confirmation are source documents.',te:'అద్దె బిల్లు మరియు బ్యాంక్ చెల్లింపు నిర్ధారణ ఆధార పత్రాలు.'},
  {en:'Accounting records rent as an expense and reduces the bank balance. The detailed debit/credit logic is covered in the debit and credit lesson.',te:'అకౌంటింగ్‌లో అద్దెను ఖర్చుగా నమోదు చేసి బ్యాంక్ నిల్వను తగ్గిస్తారు. డెబిట్/క్రెడిట్ విధానం తరువాతి పాఠంలో వివరించబడుతుంది.'}
 ]},
 practice:[
  {en:'List five financial transactions that can happen in a clothing shop.',te:'బట్టల దుకాణంలో జరిగే ఐదు ఆర్థిక లావాదేవీలను రాయండి.'},
  {en:'For each transaction, name one document that could support it.',te:'ప్రతి లావాదేవీకి ఆధారంగా ఉండగల ఒక పత్రం పేరు రాయండి.'}
 ],
 interview:[{question:{en:'What is accounting and why is it important?',te:'అకౌంటింగ్ అంటే ఏమిటి? అది ఎందుకు ముఖ్యం?'},answer:{en:'Accounting systematically records and summarises financial transactions and communicates useful information. It helps measure performance, understand financial position, control resources, meet reporting obligations and make decisions.',te:'అకౌంటింగ్ ఆర్థిక లావాదేవీలను క్రమబద్ధంగా నమోదు చేసి సారాంశం చేసి ఉపయోగకరమైన సమాచారాన్ని అందిస్తుంది. పనితీరును కొలవడం, ఆర్థిక స్థితిని తెలుసుకోవడం, వనరులను నియంత్రించడం మరియు నిర్ణయాలు తీసుకోవడంలో సహాయపడుతుంది.'}}}],
 quiz:[
  {prompt:{en:'Which item is normally a source document?',te:'సాధారణంగా ఏది ఆధార పత్రం?'},options:[{en:'Supplier invoice',te:'సరఫరాదారు ఇన్వాయిస్'},{en:'Profit percentage',te:'లాభ శాతం'},{en:'Budget target',te:'బడ్జెట్ లక్ష్యం'},{en:'Account group',te:'ఖాతా గ్రూప్'}],answer:0,explanation:{en:'A supplier invoice provides evidence of a purchase and the amount payable.',te:'సరఫరాదారు ఇన్వాయిస్ కొనుగోలు మరియు చెల్లించాల్సిన మొత్తానికి ఆధారం.'}},
  {prompt:{en:'Bookkeeping mainly focuses on…',te:'బుక్‌కీపింగ్ ప్రధానంగా దేనిపై దృష్టి పెడుతుంది?'},options:[{en:'Recording transactions',te:'లావాదేవీల నమోదు'},{en:'Setting company strategy',te:'కంపెనీ వ్యూహం నిర్ణయించడం'},{en:'Hiring employees',te:'ఉద్యోగులను నియమించడం'},{en:'Designing products',te:'ఉత్పత్తుల రూపకల్పన'}],answer:0,explanation:{en:'Bookkeeping is the recording foundation; accounting also analyses and communicates the information.',te:'బుక్‌కీపింగ్ నమోదు పునాది; అకౌంటింగ్ ఆ సమాచారాన్ని విశ్లేషించి తెలియజేస్తుంది.'}}
 ],
 sources:[{label:'OpenStax — Principles of Accounting',url:'https://openstax.org/details/books/principles-financial-accounting'},{label:'IFRS — About the IFRS Foundation and accounting standards',url:'https://www.ifrs.org/'}]
},
{
 id:'acc-02',courseId:'accounting',order:2,level:'Beginner',duration:15,
 title:{en:'The Accounting Equation and Account Types',te:'అకౌంటింగ్ సమీకరణం మరియు ఖాతాల రకాలు'},
 summary:{en:'Learn assets, liabilities, equity, income and expenses through everyday business examples.',te:'రోజువారీ వ్యాపార ఉదాహరణలతో ఆస్తులు, అప్పులు, మూలధనం, ఆదాయం మరియు ఖర్చులను నేర్చుకోండి.'},
 objectives:[{en:'State the accounting equation.',te:'అకౌంటింగ్ సమీకరణాన్ని చెప్పగలగాలి.'},{en:'Classify common accounts into five categories.',te:'సాధారణ ఖాతాలను ఐదు వర్గాలుగా విభజించగలగాలి.'},{en:'Explain how a transaction affects the equation.',te:'ఒక లావాదేవీ సమీకరణంపై చూపే ప్రభావాన్ని వివరించగలగాలి.'}],
 sections:[
  {heading:{en:'1. The accounting equation',te:'1. అకౌంటింగ్ సమీకరణం'},paragraphs:[
   {en:'Assets = Liabilities + Equity. Assets are resources controlled by the business; liabilities are obligations to outsiders; equity is the residual interest of the owner after liabilities. The equation must remain balanced after every correctly recorded transaction.',te:'ఆస్తులు = అప్పులు + యజమాని మూలధనం. వ్యాపారం నియంత్రించే వనరులు ఆస్తులు; ఇతరులకు చెల్లించాల్సిన బాధ్యతలు అప్పులు; అప్పులను తీసివేసిన తర్వాత యజమానికి మిగిలే హక్కు మూలధనం. ప్రతి సరైన లావాదేవీ తర్వాత ఈ సమీకరణం సమతుల్యంగా ఉండాలి.'}
  ]},
  {heading:{en:'2. Five account categories',te:'2. ఐదు ఖాతా వర్గాలు'},paragraphs:[
   {en:'Assets: cash, bank, inventory, equipment and amounts customers owe. Liabilities: supplier dues, loans and taxes payable. Equity: owner capital and retained earnings. Income: sales and service revenue. Expenses: rent, salaries, utilities and depreciation.',te:'ఆస్తులు: నగదు, బ్యాంక్, స్టాక్, పరికరాలు, కస్టమర్ల నుంచి రావాల్సిన డబ్బు. అప్పులు: సరఫరాదారుల బాకీలు, రుణాలు, చెల్లించాల్సిన పన్నులు. మూలధనం: యజమాని పెట్టుబడి మరియు నిల్వ లాభాలు. ఆదాయం: అమ్మకాలు, సేవల ఆదాయం. ఖర్చులు: అద్దె, జీతాలు, విద్యుత్ మరియు తరుగుదల.'},
   {en:'Income generally increases equity; expenses generally reduce equity. In a profit-and-loss report, income and expenses are presented separately to calculate the period result.',te:'ఆదాయం సాధారణంగా మూలధనాన్ని పెంచుతుంది; ఖర్చులు సాధారణంగా మూలధనాన్ని తగ్గిస్తాయి. లాభనష్టాల నివేదికలో కాలానికి సంబంధించిన ఫలితాన్ని లెక్కించడానికి ఆదాయం మరియు ఖర్చులను వేరుగా చూపిస్తారు.'}
  ]},
  {heading:{en:'3. Current and non-current',te:'3. స్వల్పకాలిక మరియు దీర్ఘకాలిక'},paragraphs:[
   {en:'Current assets and liabilities are generally expected to be realised, consumed or settled in the normal operating cycle or within the applicable reporting period criteria. Non-current assets are held for longer-term use, such as shop equipment. Classification follows the applicable accounting framework and facts.',te:'ప్రస్తుత ఆస్తులు మరియు అప్పులు సాధారణ వ్యాపార చక్రంలో లేదా వర్తించే రిపోర్టింగ్ ప్రమాణాల ప్రకారం స్వల్పకాలంలో వినియోగం, వసూలు లేదా చెల్లింపుకు సంబంధించినవి. దుకాణపు పరికరాల వంటి దీర్ఘకాలిక వినియోగానికి ఉంచేవి నాన్-కరెంట్ ఆస్తులు. వర్గీకరణ వర్తించే అకౌంటింగ్ ప్రమాణాలు మరియు వాస్తవాలపై ఆధారపడి ఉంటుంది.'}
  ]}
 ],
 example:{title:{en:'Owner invests ₹1,00,000 in the shop bank account',te:'యజమాని దుకాణ బ్యాంక్ ఖాతాలో ₹1,00,000 పెట్టుబడి పెడతాడు'},steps:[
  {en:'Bank (asset) increases by ₹1,00,000.',te:'బ్యాంక్ (ఆస్తి) ₹1,00,000 పెరుగుతుంది.'},
  {en:'Owner capital (equity) increases by ₹1,00,000.',te:'యజమాని మూలధనం ₹1,00,000 పెరుగుతుంది.'},
  {en:'Assets ₹1,00,000 = Liabilities ₹0 + Equity ₹1,00,000. The equation balances.',te:'ఆస్తులు ₹1,00,000 = అప్పులు ₹0 + మూలధనం ₹1,00,000. సమీకరణం సమతుల్యంగా ఉంది.'}
 ]},
 practice:[{en:'Classify: cash, bank loan, owner capital, sales, electricity bill, inventory, supplier payable.',te:'వర్గీకరించండి: నగదు, బ్యాంక్ రుణం, యజమాని మూలధనం, అమ్మకాలు, విద్యుత్ బిల్లు, స్టాక్, సరఫరాదారు బాకీ.'}],
 interview:[{question:{en:'State the accounting equation and explain its logic.',te:'అకౌంటింగ్ సమీకరణాన్ని చెప్పి దాని తర్కాన్ని వివరించండి.'},answer:{en:'Assets = Liabilities + Equity. Business resources are financed either by creditors or by owners. Every transaction is recorded so the equation remains balanced.',te:'ఆస్తులు = అప్పులు + మూలధనం. వ్యాపార వనరులకు రుణదాతలు లేదా యజమానులు నిధులు సమకూరుస్తారు. ప్రతి లావాదేవీ ఈ సమీకరణం సమతుల్యంగా ఉండేలా నమోదు అవుతుంది.'}}],
 quiz:[
  {prompt:{en:'A bank loan is classified as:',te:'బ్యాంక్ రుణం ఏ వర్గానికి చెందుతుంది?'},options:[{en:'Asset',te:'ఆస్తి'},{en:'Liability',te:'అప్పు'},{en:'Income',te:'ఆదాయం'},{en:'Expense',te:'ఖర్చు'}],answer:1,explanation:{en:'A loan is an obligation to repay the lender, so it is a liability.',te:'రుణాన్ని తిరిగి చెల్లించాలి కాబట్టి అది అప్పు.'}},
  {prompt:{en:'Which equation is correct?',te:'ఏ సమీకరణం సరైనది?'},options:[{en:'Assets = Equity − Liabilities',te:'ఆస్తులు = మూలధనం − అప్పులు'},{en:'Assets = Liabilities + Equity',te:'ఆస్తులు = అప్పులు + మూలధనం'},{en:'Income = Assets + Expenses',te:'ఆదాయం = ఆస్తులు + ఖర్చులు'},{en:'Liabilities = Assets + Equity',te:'అప్పులు = ఆస్తులు + మూలధనం'}],answer:1,explanation:{en:'This is the fundamental accounting equation.',te:'ఇదే ప్రాథమిక అకౌంటింగ్ సమీకరణం.'}}
 ],
 sources:[{label:'OpenStax — Financial Accounting',url:'https://openstax.org/details/books/principles-financial-accounting'}]
},
{
 id:'acc-03',courseId:'accounting',order:3,level:'Beginner',duration:18,
 title:{en:'Debit and Credit — The Golden Foundation',te:'డెబిట్ మరియు క్రెడిట్ — ముఖ్యమైన పునాది'},
 summary:{en:'Understand debit and credit as left and right sides of an account, not as good and bad.',te:'డెబిట్ మరియు క్రెడిట్‌ను ఖాతాలో ఎడమ, కుడి వైపులుగా అర్థం చేసుకోండి; మంచి లేదా చెడు అని కాదు.'},
 objectives:[{en:'Explain debit and credit without confusing them with increase and decrease.',te:'డెబిట్, క్రెడిట్‌ను పెరుగుదల లేదా తగ్గుదలతో గందరగోళం లేకుండా వివరించాలి.'},{en:'Apply the normal balance rules for five account types.',te:'ఐదు ఖాతా రకాల సాధారణ బ్యాలెన్స్ నియమాలను ఉపయోగించాలి.'},{en:'Check that total debits equal total credits.',te:'మొత్తం డెబిట్‌లు మొత్తం క్రెడిట్‌లకు సమానమా చూడాలి.'}],
 sections:[
  {heading:{en:'1. What debit and credit mean',te:'1. డెబిట్ మరియు క్రెడిట్ అర్థం'},paragraphs:[
   {en:'Debit (Dr) is the left side of an account; credit (Cr) is the right side. Neither word automatically means increase, decrease, good, bad, money received or money paid. The effect depends on the account type.',te:'డెబిట్ (Dr) అనేది ఖాతా ఎడమ వైపు; క్రెడిట్ (Cr) కుడి వైపు. ఈ పదాలు స్వతహాగా పెరుగుదల, తగ్గుదల, మంచి, చెడు, డబ్బు రావడం లేదా చెల్లించడం అని అర్థం కాదు. ప్రభావం ఖాతా రకంపై ఆధారపడి ఉంటుంది.'}
  ]},
  {heading:{en:'2. Normal balance rules',te:'2. సాధారణ బ్యాలెన్స్ నియమాలు'},paragraphs:[
   {en:'Assets and expenses normally increase with a debit and decrease with a credit. Liabilities, equity and income normally increase with a credit and decrease with a debit. Contra accounts and special adjustments can have opposite normal balances; learn the account purpose before posting.',te:'ఆస్తులు మరియు ఖర్చులు సాధారణంగా డెబిట్‌తో పెరుగుతాయి, క్రెడిట్‌తో తగ్గుతాయి. అప్పులు, మూలధనం మరియు ఆదాయం సాధారణంగా క్రెడిట్‌తో పెరుగుతాయి, డెబిట్‌తో తగ్గుతాయి. కాంట్రా ఖాతాలు మరియు కొన్ని సర్దుబాట్లకు విరుద్ధమైన సాధారణ బ్యాలెన్స్ ఉండవచ్చు; పోస్ట్ చేసే ముందు ఖాతా ఉద్దేశాన్ని తెలుసుకోండి.'}
  ],bullets:[
   {en:'Assets: Debit increases; Credit decreases.',te:'ఆస్తులు: డెబిట్ పెంచుతుంది; క్రెడిట్ తగ్గిస్తుంది.'},
   {en:'Expenses: Debit increases; Credit decreases.',te:'ఖర్చులు: డెబిట్ పెంచుతుంది; క్రెడిట్ తగ్గిస్తుంది.'},
   {en:'Liabilities: Credit increases; Debit decreases.',te:'అప్పులు: క్రెడిట్ పెంచుతుంది; డెబిట్ తగ్గిస్తుంది.'},
   {en:'Equity: Credit increases; Debit decreases.',te:'మూలధనం: క్రెడిట్ పెంచుతుంది; డెబిట్ తగ్గిస్తుంది.'},
   {en:'Income: Credit increases; Debit decreases.',te:'ఆదాయం: క్రెడిట్ పెంచుతుంది; డెబిట్ తగ్గిస్తుంది.'}
  ]},
  {heading:{en:'3. The double-entry rule',te:'3. డబుల్ ఎంట్రీ నియమం'},paragraphs:[
   {en:'Each journal entry has at least one debit and one credit. The total debit amount must equal the total credit amount. This equality is a basic arithmetic control; it does not by itself prove that the accounts or business meaning are correct.',te:'ప్రతి జర్నల్ ఎంట్రీలో కనీసం ఒక డెబిట్ మరియు ఒక క్రెడిట్ ఉంటాయి. మొత్తం డెబిట్ మొత్తం, మొత్తం క్రెడిట్ మొత్తానికి సమానంగా ఉండాలి. ఈ సమానత్వం ప్రాథమిక గణిత నియంత్రణ మాత్రమే; ఖాతాలు లేదా లావాదేవీ అర్థం సరైనవని ఇది ఒక్కటే నిరూపించదు.'}
  ]}
 ],
 example:{title:{en:'Pay ₹2,000 electricity bill from bank',te:'బ్యాంక్ నుంచి ₹2,000 విద్యుత్ బిల్లు చెల్లించడం'},steps:[
  {en:'Electricity is an expense. Expenses increase on the debit side, so debit Electricity Expense ₹2,000.',te:'విద్యుత్ ఖర్చు ఒక ఖర్చు ఖాతా. ఖర్చులు డెబిట్ వైపు పెరుగుతాయి కాబట్టి విద్యుత్ ఖర్చును ₹2,000 డెబిట్ చేయాలి.'},
  {en:'Bank is an asset. Assets decrease on the credit side, so credit Bank ₹2,000.',te:'బ్యాంక్ ఒక ఆస్తి. ఆస్తులు క్రెడిట్ వైపు తగ్గుతాయి కాబట్టి బ్యాంక్‌ను ₹2,000 క్రెడిట్ చేయాలి.'},
  {en:'Debit ₹2,000 = Credit ₹2,000.',te:'డెబిట్ ₹2,000 = క్రెడిట్ ₹2,000.'}
 ]},
 entries:[{description:{en:'Electricity bill paid',te:'విద్యుత్ బిల్లు చెల్లింపు'},debit:'Electricity Expense',credit:'Bank',amount:'₹2,000'}],
 practice:[{en:'Decide debit and credit for: cash sale ₹5,000; rent paid by bank ₹8,000; goods purchased on supplier credit ₹12,000.',te:'డెబిట్ మరియు క్రెడిట్ నిర్ణయించండి: నగదు అమ్మకం ₹5,000; బ్యాంక్ ద్వారా అద్దె ₹8,000; సరఫరాదారు బాకీపై వస్తువుల కొనుగోలు ₹12,000.'}],
 interview:[{question:{en:'Does debit always mean increase?',te:'డెబిట్ అంటే ఎప్పుడూ పెరుగుదలేనా?'},answer:{en:'No. Debit is the left side of an account. It increases assets and expenses but decreases liabilities, equity and income under normal rules.',te:'కాదు. డెబిట్ ఖాతా ఎడమ వైపు. సాధారణ నియమాల ప్రకారం ఇది ఆస్తులు, ఖర్చులను పెంచుతుంది; అప్పులు, మూలధనం, ఆదాయాన్ని తగ్గిస్తుంది.'}}],
 quiz:[
  {prompt:{en:'Which account normally increases with a credit?',te:'క్రెడిట్‌తో సాధారణంగా ఏ ఖాతా పెరుగుతుంది?'},options:[{en:'Cash (asset)',te:'నగదు (ఆస్తి)'},{en:'Rent expense',te:'అద్దె ఖర్చు'},{en:'Sales income',te:'అమ్మకాల ఆదాయం'},{en:'Inventory (asset)',te:'స్టాక్ (ఆస్తి)'}],answer:2,explanation:{en:'Income normally increases on the credit side.',te:'ఆదాయం సాధారణంగా క్రెడిట్ వైపు పెరుగుతుంది.'}},
  {prompt:{en:'A valid balanced journal entry must have:',te:'సమతుల్య జర్నల్ ఎంట్రీలో తప్పనిసరిగా ఉండాల్సింది?'},options:[{en:'Debits greater than credits',te:'డెబిట్‌లు క్రెడిట్‌ల కంటే ఎక్కువ'},{en:'Credits greater than debits',te:'క్రెడిట్‌లు డెబిట్‌ల కంటే ఎక్కువ'},{en:'Equal total debits and credits',te:'మొత్తం డెబిట్‌లు మరియు క్రెడిట్‌లు సమానం'},{en:'Only one account',te:'ఒకే ఖాతా'}],answer:2,explanation:{en:'The total debit amount must equal total credit amount.',te:'మొత్తం డెబిట్ మొత్తం మొత్తం క్రెడిట్ మొత్తానికి సమానంగా ఉండాలి.'}}
 ],
 sources:[{label:'OpenStax — Debits and Credits',url:'https://openstax.org/details/books/principles-financial-accounting'}]
},
{
 id:'acc-04',courseId:'accounting',order:4,level:'Beginner',duration:20,
 title:{en:'Journal Entries and Double-Entry Bookkeeping',te:'జర్నల్ ఎంట్రీలు మరియు డబుల్ ఎంట్రీ బుక్‌కీపింగ్'},
 summary:{en:'Convert business events into balanced journal entries and learn a repeatable posting method.',te:'వ్యాపార సంఘటనలను సమతుల్య జర్నల్ ఎంట్రీలుగా మార్చే పద్ధతిని నేర్చుకోండి.'},
 objectives:[{en:'Follow a five-step method to analyse a transaction.',te:'లావాదేవీని విశ్లేషించడానికి ఐదు దశల పద్ధతిని అనుసరించాలి.'},{en:'Prepare basic cash, credit purchase, sales and expense entries.',te:'నగదు, క్రెడిట్ కొనుగోలు, అమ్మకాలు మరియు ఖర్చుల ఎంట్రీలు తయారు చేయాలి.'},{en:'Explain narration and supporting evidence.',te:'నేరేషన్ మరియు ఆధార పత్రాలను వివరించాలి.'}],
 sections:[
  {heading:{en:'1. Journal and journal entry',te:'1. జర్నల్ మరియు జర్నల్ ఎంట్రీ'},paragraphs:[
   {en:'A journal is a chronological record of transactions. A journal entry identifies the accounts affected, the debit and credit amounts, the date, reference and a short narration. In a manual system, entries are posted to ledger accounts; in an ERP, the posting creates an accounting document and updates relevant balances according to configuration.',te:'జర్నల్ అనేది తేదీ క్రమంలో లావాదేవీల రికార్డు. జర్నల్ ఎంట్రీలో ప్రభావిత ఖాతాలు, డెబిట్ మరియు క్రెడిట్ మొత్తాలు, తేదీ, రిఫరెన్స్ మరియు చిన్న వివరణ ఉంటాయి. మాన్యువల్ విధానంలో ఎంట్రీలు లెడ్జర్ ఖాతాలకు పోస్ట్ చేస్తారు; ERPలో పోస్ట్ చేసినప్పుడు కాన్ఫిగరేషన్ ప్రకారం అకౌంటింగ్ డాక్యుమెంట్ ఏర్పడి సంబంధిత బ్యాలెన్స్‌లు అప్‌డేట్ అవుతాయి.'}
  ]},
  {heading:{en:'2. Five-step transaction analysis',te:'2. లావాదేవీ విశ్లేషణకు ఐదు దశలు'},paragraphs:[
   {en:'Step 1: Read the evidence and identify what happened. Step 2: Identify the accounts affected. Step 3: Classify each account (asset, liability, equity, income or expense). Step 4: Apply debit/credit rules and determine amounts. Step 5: Check equal totals, date, narration and supporting reference.',te:'దశ 1: ఆధార పత్రాన్ని చదివి ఏమి జరిగిందో గుర్తించండి. దశ 2: ప్రభావిత ఖాతాలను గుర్తించండి. దశ 3: ప్రతి ఖాతా వర్గాన్ని నిర్ణయించండి. దశ 4: డెబిట్/క్రెడిట్ నియమాలు మరియు మొత్తాలను నిర్ణయించండి. దశ 5: మొత్తం సమానత్వం, తేదీ, వివరణ మరియు ఆధార రిఫరెన్స్ తనిఖీ చేయండి.'}
  ]},
  {heading:{en:'3. Common basic entries',te:'3. సాధారణ ప్రాథమిక ఎంట్రీలు'},paragraphs:[
   {en:'Owner capital introduced: Debit Bank/Cash; Credit Owner Capital. Rent paid: Debit Rent Expense; Credit Bank/Cash. Goods purchased on supplier credit: Debit Inventory/Purchases according to the accounting system; Credit Accounts Payable. A credit sale: Debit Accounts Receivable; Credit Sales Revenue. Inventory and cost-of-sales treatment depends on the inventory accounting method and ERP design.',te:'యజమాని పెట్టుబడి: బ్యాంక్/నగదు డెబిట్; యజమాని మూలధనం క్రెడిట్. అద్దె చెల్లింపు: అద్దె ఖర్చు డెబిట్; బ్యాంక్/నగదు క్రెడిట్. సరఫరాదారు బాకీపై కొనుగోలు: విధానం ప్రకారం స్టాక్/కొనుగోలు డెబిట్; చెల్లించాల్సిన సరఫరాదారు క్రెడిట్. క్రెడిట్ అమ్మకం: కస్టమర్ బాకీ డెబిట్; అమ్మకాల ఆదాయం క్రెడిట్. స్టాక్ మరియు అమ్మిన వస్తువుల ఖర్చు నమోదు విధానం ఇన్వెంటరీ అకౌంటింగ్ పద్ధతిపై ఆధారపడి ఉంటుంది.'}
  ]}
 ],
 example:{title:{en:'Purchase merchandise worth ₹20,000 on credit',te:'₹20,000 విలువైన సరుకును బాకీపై కొనుగోలు చేయడం'},steps:[
  {en:'The business receives goods and a supplier invoice; it has an inventory asset (or purchases account in a periodic system).',te:'వ్యాపారానికి సరుకు మరియు సరఫరాదారు ఇన్వాయిస్ వస్తాయి; స్టాక్ ఆస్తి (లేదా periodic విధానంలో purchases ఖాతా) పెరుగుతుంది.'},
  {en:'The supplier has not been paid, so Accounts Payable increases.',te:'సరఫరాదారునికి ఇంకా చెల్లించలేదు కాబట్టి Accounts Payable పెరుగుతుంది.'},
  {en:'Debit Inventory ₹20,000; Credit Accounts Payable ₹20,000. Tax and freight are omitted from this simplified example.',te:'Inventory ₹20,000 డెబిట్; Accounts Payable ₹20,000 క్రెడిట్. ఈ సరళ ఉదాహరణలో పన్ను మరియు రవాణా ఖర్చులు చేర్చలేదు.'}
 ]},
 entries:[{description:{en:'Goods purchased on credit',te:'బాకీపై సరుకుల కొనుగోలు'},debit:'Inventory',credit:'Accounts Payable',amount:'₹20,000'}],
 practice:[{en:'Prepare entries for: (a) owner deposits ₹50,000 into bank, (b) rent ₹7,500 paid by cash, (c) customer pays ₹10,000 against an earlier invoice.',te:'ఈ లావాదేవీలకు ఎంట్రీలు తయారు చేయండి: (a) యజమాని బ్యాంకులో ₹50,000 జమ, (b) నగదుతో ₹7,500 అద్దె చెల్లింపు, (c) పాత ఇన్వాయిస్‌కు కస్టమర్ ₹10,000 చెల్లింపు.'}],
 interview:[{question:{en:'What information should a journal entry contain?',te:'జర్నల్ ఎంట్రీలో ఏ సమాచారం ఉండాలి?'},answer:{en:'Date, affected accounts, debit and credit amounts, a clear narration, and a reference to supporting evidence. Organisations may also require company code, currency, tax, cost object and other fields.',te:'తేదీ, ప్రభావిత ఖాతాలు, డెబిట్/క్రెడిట్ మొత్తాలు, స్పష్టమైన వివరణ మరియు ఆధార పత్ర రిఫరెన్స్ ఉండాలి. సంస్థను బట్టి company code, currency, tax, cost object వంటి ఫీల్డ్‌లు కూడా అవసరం.'}}],
 quiz:[
  {prompt:{en:'Goods bought on supplier credit generally create which credit?',te:'సరఫరాదారు బాకీపై సరుకు కొనుగోలు చేసినప్పుడు సాధారణంగా ఏది క్రెడిట్ అవుతుంది?'},options:[{en:'Bank',te:'బ్యాంక్'},{en:'Accounts Payable',te:'చెల్లించాల్సిన సరఫరాదారు బాకీ'},{en:'Rent Expense',te:'అద్దె ఖర్చు'},{en:'Sales',te:'అమ్మకాలు'}],answer:1,explanation:{en:'The unpaid supplier obligation is a liability, which increases with a credit.',te:'చెల్లించని సరఫరాదారు బాకీ ఒక అప్పు; అది క్రెడిట్‌తో పెరుగుతుంది.'}},
  {prompt:{en:'Why add narration to a journal entry?',te:'జర్నల్ ఎంట్రీకి narration ఎందుకు జోడిస్తారు?'},options:[{en:'To explain the business reason',te:'వ్యాపార కారణాన్ని వివరించడానికి'},{en:'To replace debit and credit',te:'డెబిట్ క్రెడిట్‌ల స్థానంలో'},{en:'To change the currency',te:'కరెన్సీ మార్చడానికి'},{en:'To remove audit evidence',te:'ఆడిట్ ఆధారాన్ని తొలగించడానికి'}],answer:0,explanation:{en:'Narration provides a concise explanation and improves traceability.',te:'Narration చిన్న వివరణ ఇస్తుంది మరియు లావాదేవీని తిరిగి గుర్తించడం సులభం చేస్తుంది.'}}
 ],
 sources:[{label:'OpenStax — Journalizing Transactions',url:'https://openstax.org/details/books/principles-financial-accounting'}]
},
{
 id:'acc-05',courseId:'accounting',order:5,level:'Beginner',duration:16,
 title:{en:'Ledger, Trial Balance and Reconciliation',te:'లెడ్జర్, ట్రయల్ బ్యాలెన్స్ మరియు రీకన్సిలియేషన్'},
 summary:{en:'See how journal entries accumulate into account balances and how accountants check them.',te:'జర్నల్ ఎంట్రీలు ఖాతా బ్యాలెన్స్‌లుగా ఎలా మారతాయో, వాటిని ఎలా తనిఖీ చేస్తారో తెలుసుకోండి.'},
 objectives:[{en:'Explain journal-to-ledger posting.',te:'జర్నల్ నుంచి లెడ్జర్‌కు పోస్ట్ చేయడాన్ని వివరించాలి.'},{en:'Prepare a simple trial balance.',te:'సరళమైన ట్రయల్ బ్యాలెన్స్ తయారు చేయాలి.'},{en:'Understand why a balanced trial balance is not proof of zero errors.',te:'ట్రయల్ బ్యాలెన్స్ సమతుల్యంగా ఉన్నంత మాత్రాన అన్ని తప్పులు లేవని కాదు అని అర్థం చేసుకోవాలి.'}],
 sections:[
  {heading:{en:'1. General ledger',te:'1. జనరల్ లెడ్జర్'},paragraphs:[
   {en:'A ledger groups postings by account. Instead of reading every transaction in date order, you can inspect the Bank account, Rent Expense account or Accounts Payable account separately and see the movement and balance for each.',te:'లెడ్జర్ ప్రతి ఖాతా ప్రకారం పోస్ట్‌లను సమూహపరుస్తుంది. ప్రతి లావాదేవీని తేదీ క్రమంలో చూడటానికి బదులుగా Bank, Rent Expense లేదా Accounts Payable ఖాతాలను విడిగా పరిశీలించి వాటి మార్పులు మరియు బ్యాలెన్స్ తెలుసుకోవచ్చు.'}
  ]},
  {heading:{en:'2. Trial balance',te:'2. ట్రయల్ బ్యాలెన్స్'},paragraphs:[
   {en:'A trial balance lists ledger account balances at a point in time, usually in debit and credit columns. Total debits should equal total credits if postings are mathematically balanced. It is an internal check and a starting point for preparing financial statements.',te:'ఒక నిర్దిష్ట తేదీ నాటికి లెడ్జర్ ఖాతాల బ్యాలెన్స్‌లను డెబిట్ మరియు క్రెడిట్ కాలమ్‌లలో చూపించేది ట్రయల్ బ్యాలెన్స్. పోస్ట్‌లు గణితపరంగా సమతుల్యంగా ఉంటే మొత్తం డెబిట్‌లు, క్రెడిట్‌లకు సమానంగా ఉండాలి. ఇది అంతర్గత తనిఖీ మరియు ఆర్థిక నివేదికల తయారీకి ప్రారంభ దశ.'},
   {en:'A trial balance can still balance when a transaction is completely omitted, posted to the wrong account on both sides, or recorded at the wrong amount on both sides. Reconciliation and supporting-document review are still necessary.',te:'ఒక లావాదేవీ పూర్తిగా మిస్సయినా, రెండు వైపులా తప్పు ఖాతాల్లో పోస్ట్ చేసినా లేదా రెండు వైపులా తప్పు మొత్తంతో నమోదు చేసినా ట్రయల్ బ్యాలెన్స్ సమతుల్యంగా ఉండవచ్చు. కాబట్టి రీకన్సిలియేషన్ మరియు ఆధార పత్రాల తనిఖీ అవసరం.'}
  ]},
  {heading:{en:'3. Reconciliation',te:'3. రీకన్సిలియేషన్'},paragraphs:[
   {en:'Reconciliation compares two independent records and explains differences. Examples include bank statement versus Bank ledger, supplier statement versus Accounts Payable ledger, and customer statement versus Accounts Receivable ledger. Differences may arise from timing, missing entries, bank charges or errors.',te:'రెండు స్వతంత్ర రికార్డులను పోల్చి తేడాలను వివరించడమే రీకన్సిలియేషన్. ఉదాహరణలు: బ్యాంక్ స్టేట్‌మెంట్ vs Bank లెడ్జర్, సరఫరాదారు స్టేట్‌మెంట్ vs Accounts Payable లెడ్జర్, కస్టమర్ స్టేట్‌మెంట్ vs Accounts Receivable లెడ్జర్. సమయ తేడాలు, మిస్సైన ఎంట్రీలు, బ్యాంక్ ఛార్జీలు లేదా తప్పుల వల్ల తేడాలు రావచ్చు.'}
  ]}
 ],
 example:{title:{en:'A simple trial balance after two entries',te:'రెండు ఎంట్రీల తర్వాత సరళమైన ట్రయల్ బ్యాలెన్స్'},steps:[
  {en:'Owner invests ₹50,000: Bank debit ₹50,000; Capital credit ₹50,000.',te:'యజమాని ₹50,000 పెట్టుబడి: Bank డెబిట్ ₹50,000; Capital క్రెడిట్ ₹50,000.'},
  {en:'Rent paid ₹5,000: Rent Expense debit ₹5,000; Bank credit ₹5,000.',te:'₹5,000 అద్దె చెల్లింపు: Rent Expense డెబిట్ ₹5,000; Bank క్రెడిట్ ₹5,000.'},
  {en:'Balances: Bank debit ₹45,000; Rent Expense debit ₹5,000; Capital credit ₹50,000. Total debit ₹50,000 equals total credit ₹50,000.',te:'బ్యాలెన్స్‌లు: Bank డెబిట్ ₹45,000; Rent Expense డెబిట్ ₹5,000; Capital క్రెడిట్ ₹50,000. మొత్తం డెబిట్ ₹50,000 = మొత్తం క్రెడిట్ ₹50,000.'}
 ]},
 entries:[{description:{en:'Bank closing balance',te:'బ్యాంక్ ముగింపు బ్యాలెన్స్'},debit:'Bank ₹45,000',credit:'—',amount:'₹45,000'},{description:{en:'Rent expense',te:'అద్దె ఖర్చు'},debit:'Rent Expense ₹5,000',credit:'—',amount:'₹5,000'},{description:{en:'Owner capital',te:'యజమాని మూలధనం'},debit:'—',credit:'Capital ₹50,000',amount:'₹50,000'}],
 practice:[{en:'Why can a trial balance agree even when the wrong expense account was used? Give one reconciliation example.',te:'తప్పు ఖర్చు ఖాతా ఉపయోగించినా ట్రయల్ బ్యాలెన్స్ ఎందుకు సరిపోవచ్చు? ఒక రీకన్సిలియేషన్ ఉదాహరణ ఇవ్వండి.'}],
 interview:[{question:{en:'Does a balanced trial balance guarantee error-free books?',te:'ట్రయల్ బ్యాలెన్స్ సమతుల్యంగా ఉంటే అన్ని తప్పులు లేవని హామీనా?'},answer:{en:'No. It detects some arithmetic or one-sided posting errors but not complete omissions, compensating errors or wrong-account postings that still balance. Reconciliation and document checks remain essential.',te:'కాదు. ఇది కొన్ని గణిత లేదా ఒకవైపు పోస్ట్ తప్పులను గుర్తిస్తుంది. కానీ పూర్తిగా మిస్సైన లావాదేవీలు, పరస్పరం సమతుల్యమయ్యే తప్పులు లేదా తప్పు ఖాతాల్లో సమతుల్యంగా పోస్ట్ చేసిన వాటిని గుర్తించకపోవచ్చు. రీకన్సిలియేషన్ మరియు పత్రాల తనిఖీ అవసరం.'}}],
 quiz:[
  {prompt:{en:'A ledger organises transactions primarily by:',te:'లెడ్జర్ లావాదేవీలను ప్రధానంగా దేనిప్రకారం క్రమబద్ధీకరిస్తుంది?'},options:[{en:'Account',te:'ఖాతా'},{en:'Employee age',te:'ఉద్యోగి వయస్సు'},{en:'Product colour',te:'ఉత్పత్తి రంగు'},{en:'Office location only',te:'కేవలం కార్యాలయ స్థానం'}],answer:0,explanation:{en:'A ledger groups postings into individual accounts.',te:'లెడ్జర్ పోస్ట్‌లను వ్యక్తిగత ఖాతాలుగా సమూహపరుస్తుంది.'}},
  {prompt:{en:'Which statement about a trial balance is correct?',te:'ట్రయల్ బ్యాలెన్స్ గురించి సరైన వాక్యం ఏది?'},options:[{en:'It proves there are no errors',te:'తప్పులు లేవని నిరూపిస్తుంది'},{en:'It is an internal arithmetic check',te:'ఇది అంతర్గత గణిత తనిఖీ'},{en:'It replaces bank reconciliation',te:'బ్యాంక్ రీకన్సిలియేషన్‌ను భర్తీ చేస్తుంది'},{en:'It lists only cash transactions',te:'నగదు లావాదేవీలను మాత్రమే చూపిస్తుంది'}],answer:1,explanation:{en:'It checks debit/credit totals but cannot detect every type of accounting error.',te:'ఇది డెబిట్/క్రెడిట్ మొత్తాలను తనిఖీ చేస్తుంది; ప్రతి రకమైన అకౌంటింగ్ తప్పును గుర్తించదు.'}}
 ],
 sources:[{label:'OpenStax — Trial Balance and Adjustments',url:'https://openstax.org/details/books/principles-financial-accounting'}]
},
{
 id:'acc-06',courseId:'accounting',order:6,level:'Beginner',duration:18,
 title:{en:'Financial Statements: Balance Sheet and Profit & Loss',te:'ఆర్థిక నివేదికలు: బ్యాలెన్స్ షీట్ మరియు లాభనష్టాల ఖాతా'},
 summary:{en:'Connect account balances to the reports used to understand financial position and performance.',te:'ఆర్థిక స్థితి మరియు పనితీరును అర్థం చేసుకునే నివేదికలతో ఖాతా బ్యాలెన్స్‌లను అనుసంధానించండి.'},
 objectives:[{en:'Differentiate the balance sheet and profit and loss statement.',te:'బ్యాలెన్స్ షీట్ మరియు లాభనష్టాల నివేదిక మధ్య తేడా తెలుసుకోవాలి.'},{en:'Explain profit versus cash.',te:'లాభం మరియు నగదు మధ్య తేడా వివరించాలి.'},{en:'Identify the role of cash flow reporting.',te:'క్యాష్ ఫ్లో నివేదిక పాత్రను గుర్తించాలి.'}],
 sections:[
  {heading:{en:'1. Balance sheet / statement of financial position',te:'1. బ్యాలెన్స్ షీట్ / ఆర్థిక స్థితి నివేదిక'},paragraphs:[
   {en:'The balance sheet reports assets, liabilities and equity at a specific date. It is a snapshot, not a report of activity over the whole year. Its structure reflects the accounting equation: Assets = Liabilities + Equity.',te:'ఒక నిర్దిష్ట తేదీ నాటికి ఆస్తులు, అప్పులు మరియు మూలధనాన్ని చూపించేది బ్యాలెన్స్ షీట్. ఇది ఒక నిర్దిష్ట సమయపు చిత్రం; మొత్తం సంవత్సరపు కార్యకలాపాల నివేదిక కాదు. దీని నిర్మాణం అకౌంటింగ్ సమీకరణాన్ని ప్రతిబింబిస్తుంది: ఆస్తులు = అప్పులు + మూలధనం.'}
  ]},
  {heading:{en:'2. Profit and loss statement',te:'2. లాభనష్టాల నివేదిక'},paragraphs:[
   {en:'The profit and loss statement (income statement) reports income and expenses for a period. Revenue less expenses gives profit; expenses greater than income produce a loss. The exact presentation and required line items depend on the applicable reporting framework.',te:'ఒక కాలానికి సంబంధించిన ఆదాయం మరియు ఖర్చులను చూపించేది Profit and Loss (Income Statement). ఆదాయం నుంచి ఖర్చులను తీసివేస్తే లాభం; ఖర్చులు ఆదాయం కంటే ఎక్కువైతే నష్టం. ఖచ్చితమైన ప్రదర్శన వర్తించే రిపోర్టింగ్ ప్రమాణాలపై ఆధారపడి ఉంటుంది.'},
   {en:'Profit is not the same as cash. A credit sale may create revenue and a receivable before cash is collected. Depreciation is an expense but does not normally involve a cash payment in the period it is recorded.',te:'లాభం నగదుతో సమానం కాదు. క్రెడిట్ అమ్మకం ద్వారా నగదు రాకముందే ఆదాయం మరియు కస్టమర్ బాకీ ఏర్పడవచ్చు. తరుగుదల ఒక ఖర్చు అయినప్పటికీ అది నమోదు చేసిన కాలంలో సాధారణంగా నగదు చెల్లింపు ఉండదు.'}
  ]},
  {heading:{en:'3. Cash flow statement',te:'3. నగదు ప్రవాహ నివేదిక'},paragraphs:[
   {en:'The cash flow statement explains cash and cash-equivalent movements, commonly grouped into operating, investing and financing activities. It helps explain why cash changed even when the business reported a profit.',te:'నగదు మరియు నగదు సమానాల మార్పులను వివరించేది క్యాష్ ఫ్లో స్టేట్‌మెంట్. సాధారణంగా కార్యకలాపాలు, పెట్టుబడులు మరియు ఫైనాన్సింగ్ విభాగాలుగా చూపిస్తారు. లాభం వచ్చినప్పటికీ నగదు ఎందుకు మారిందో అర్థం చేసుకోవడానికి ఇది సహాయపడుతుంది.'}
  ]}
 ],
 example:{title:{en:'A simplified monthly result',te:'సరళమైన నెలవారీ ఫలితం'},steps:[
  {en:'Sales revenue for the month: ₹1,00,000.',te:'నెలలో అమ్మకాల ఆదాయం: ₹1,00,000.'},
  {en:'Expenses for the month: rent ₹10,000, salaries ₹20,000, utilities ₹5,000.',te:'నెల ఖర్చులు: అద్దె ₹10,000, జీతాలు ₹20,000, యుటిలిటీస్ ₹5,000.'},
  {en:'Simplified profit = ₹1,00,000 − ₹35,000 = ₹65,000. This does not mean the bank balance increased by ₹65,000; some sales may be unpaid and some expenses may be accrued or prepaid.',te:'సరళ లాభం = ₹1,00,000 − ₹35,000 = ₹65,000. అంటే బ్యాంక్ బ్యాలెన్స్ తప్పనిసరిగా ₹65,000 పెరిగిందని కాదు; కొన్ని అమ్మకాలకు డబ్బు రాకపోవచ్చు, కొన్ని ఖర్చులు బాకీగా లేదా ముందుగానే చెల్లించి ఉండవచ్చు.'}
 ]},
 practice:[{en:'Classify these as balance sheet or P&L items: bank, supplier payable, sales, rent expense, owner capital, equipment.',te:'వీటిని బ్యాలెన్స్ షీట్ లేదా P&L అంశాలుగా వర్గీకరించండి: బ్యాంక్, సరఫరాదారు బాకీ, అమ్మకాలు, అద్దె ఖర్చు, యజమాని మూలధనం, పరికరాలు.'}],
 interview:[{question:{en:'What is the difference between profit and cash flow?',te:'లాభం మరియు క్యాష్ ఫ్లో మధ్య తేడా ఏమిటి?'},answer:{en:'Profit is income less expenses under the applicable accounting basis. Cash flow tracks actual cash and cash-equivalent movements. Timing differences, credit sales, receivables, payables and non-cash expenses explain why they differ.',te:'వర్తించే అకౌంటింగ్ విధానం ప్రకారం ఆదాయం నుంచి ఖర్చులను తీసివేస్తే లాభం. క్యాష్ ఫ్లో నిజమైన నగదు మరియు నగదు సమానాల కదలికలను చూపిస్తుంది. క్రెడిట్ అమ్మకాలు, బాకీలు మరియు నగదు కాని ఖర్చుల సమయ తేడాల వల్ల ఇవి వేరుగా ఉంటాయి.'}}],
 quiz:[
  {prompt:{en:'Which report shows assets and liabilities at a particular date?',te:'ఒక నిర్దిష్ట తేదీ నాటికి ఆస్తులు మరియు అప్పులను ఏ నివేదిక చూపిస్తుంది?'},options:[{en:'Profit and loss',te:'లాభనష్టాల నివేదిక'},{en:'Balance sheet',te:'బ్యాలెన్స్ షీట్'},{en:'Sales order',te:'సేల్స్ ఆర్డర్'},{en:'Cash receipt',te:'నగదు రసీదు'}],answer:1,explanation:{en:'The balance sheet is a snapshot of financial position at a date.',te:'బ్యాలెన్స్ షీట్ ఒక తేదీ నాటి ఆర్థిక స్థితిని చూపిస్తుంది.'}},
  {prompt:{en:'A credit sale can increase profit before cash is received. True or false?',te:'క్రెడిట్ అమ్మకంలో నగదు రాకముందే లాభం పెరగవచ్చు. నిజమా లేదా అబద్ధమా?'},options:[{en:'True',te:'నిజం'},{en:'False',te:'అబద్ధం'}],answer:0,explanation:{en:'Under accrual accounting, revenue may be recognised when earned, subject to the applicable recognition criteria, not only when cash arrives.',te:'Accrual accountingలో వర్తించే ఆదాయ గుర్తింపు ప్రమాణాలు నెరవేరితే నగదు వచ్చినప్పుడే కాకుండా ఆదాయం సంపాదించినప్పుడు నమోదు కావచ్చు.'}}
 ],
 sources:[{label:'IFRS — IAS 1 Presentation of Financial Statements',url:'https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/'},{label:'IFRS — IAS 7 Statement of Cash Flows',url:'https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/'}]
},
{
 id:'sap-01',courseId:'sap-foundations',order:1,level:'Foundation',duration:14,
 title:{en:'What is ERP? Why Businesses Use SAP',te:'ERP అంటే ఏమిటి? వ్యాపారాలు SAP ఎందుకు ఉపయోగిస్తాయి?'},
 summary:{en:'Understand enterprise resource planning, integrated processes and the role of SAP in a business.',te:'ఎంటర్‌ప్రైజ్ రిసోర్స్ ప్లానింగ్, సమగ్ర ప్రక్రియలు మరియు వ్యాపారంలో SAP పాత్రను అర్థం చేసుకోండి.'},
 objectives:[{en:'Define ERP and explain why integration matters.',te:'ERP నిర్వచించి, సమగ్రత ఎందుకు ముఖ్యమో వివరించాలి.'},{en:'Distinguish master data from transaction data.',te:'మాస్టర్ డేటా మరియు ట్రాన్సాక్షన్ డేటా మధ్య తేడా తెలుసుకోవాలి.'},{en:'Explain how FI connects with other business functions.',te:'FI ఇతర వ్యాపార విభాగాలతో ఎలా అనుసంధానమవుతుందో వివరించాలి.'}],
 sections:[
  {heading:{en:'1. ERP in simple words',te:'1. సులభంగా ERP అర్థం'},paragraphs:[
   {en:'Enterprise Resource Planning (ERP) is an integrated way to manage business resources and processes using shared data and coordinated workflows. Instead of separate disconnected systems for purchasing, inventory, sales, finance and HR, an ERP helps authorised teams work from connected records.',te:'Enterprise Resource Planning (ERP) అనేది ఒకే అనుసంధానిత డేటా మరియు సమన్వయ ప్రక్రియలతో వ్యాపార వనరులు, పనులను నిర్వహించే విధానం. కొనుగోలు, స్టాక్, అమ్మకాలు, ఫైనాన్స్, HR కోసం వేర్వేరు సంబంధం లేని సిస్టమ్‌ల బదులుగా ERP అనుమతులు ఉన్న బృందాలు అనుసంధానిత రికార్డులతో పని చేయడానికి సహాయపడుతుంది.'},
   {en:'Integration reduces duplicate entry and improves visibility, but it also means a posting in one process can affect another area. For example, a goods receipt can update inventory and create an accounting impact depending on configuration.',te:'ఇంటిగ్రేషన్ వల్ల ఒకే డేటాను మళ్లీ మళ్లీ నమోదు చేయాల్సిన అవసరం తగ్గుతుంది, సమాచారం స్పష్టంగా కనిపిస్తుంది. అయితే ఒక ప్రక్రియలో చేసిన పోస్ట్ మరొక విభాగాన్ని ప్రభావితం చేయవచ్చు. ఉదాహరణకు, goods receipt వల్ల స్టాక్ అప్‌డేట్ అవ్వడంతో పాటు కాన్ఫిగరేషన్‌ను బట్టి అకౌంటింగ్ ప్రభావం ఏర్పడుతుంది.'}
  ]},
  {heading:{en:'2. What SAP does',te:'2. SAP ఏమి చేస్తుంది'},paragraphs:[
   {en:'SAP is an enterprise software company and its products support business processes such as finance, procurement, sales, manufacturing, supply chain and human resources. SAP S/4HANA is SAP’s ERP product line built around the SAP HANA platform. The exact capabilities and user experience vary by product edition and release.',te:'SAP ఒక ఎంటర్‌ప్రైజ్ సాఫ్ట్‌వేర్ సంస్థ. దాని ఉత్పత్తులు ఫైనాన్స్, కొనుగోలు, అమ్మకాలు, తయారీ, సరఫరా గొలుసు మరియు HR వంటి వ్యాపార ప్రక్రియలకు మద్దతు ఇస్తాయి. SAP S/4HANA అనేది SAP HANA ప్లాట్‌ఫారమ్ ఆధారంగా రూపొందించిన ERP ఉత్పత్తి శ్రేణి. ఖచ్చితమైన ఫీచర్లు మరియు యూజర్ అనుభవం ఎడిషన్, రిలీజ్‌ను బట్టి మారుతాయి.'}
  ]},
  {heading:{en:'3. Example of an integrated process',te:'3. సమగ్ర ప్రక్రియ ఉదాహరణ'},paragraphs:[
   {en:'A company orders materials from a supplier. Procurement creates the purchase order; warehouse staff record goods receipt; the supplier invoice is checked; Accounts Payable records the liability; payment clears the supplier item. Inventory, purchasing and finance share connected information, subject to process design and configuration.',te:'ఒక కంపెనీ సరఫరాదారుని నుంచి మెటీరియల్స్ ఆర్డర్ చేస్తుంది. కొనుగోలు విభాగం purchase order సృష్టిస్తుంది; గిడ్డంగి సిబ్బంది goods receipt నమోదు చేస్తారు; సరఫరాదారు ఇన్వాయిస్ తనిఖీ చేస్తారు; Accounts Payable బాకీని నమోదు చేస్తుంది; చెల్లింపు తర్వాత సరఫరాదారు ఓపెన్ ఐటమ్ క్లియర్ అవుతుంది. ప్రక్రియ రూపకల్పన, కాన్ఫిగరేషన్ ప్రకారం స్టాక్, కొనుగోలు మరియు ఫైనాన్స్ డేటా అనుసంధానమవుతుంది.'}
  ]}
 ],
 example:{title:{en:'Procure-to-Pay overview',te:'Procure-to-Pay అవలోకనం'},steps:[
  {en:'Request and approve a purchase; create the purchase order.',te:'కొనుగోలు అభ్యర్థించి ఆమోదించి purchase order సృష్టించండి.'},
  {en:'Receive goods or services and record the receipt.',te:'వస్తువులు లేదా సేవలు స్వీకరించి receipt నమోదు చేయండి.'},
  {en:'Verify supplier invoice and record the payable.',te:'సరఫరాదారు ఇన్వాయిస్ ధృవీకరించి చెల్లించాల్సిన బాకీ నమోదు చేయండి.'},
  {en:'Pay the supplier and clear the open payable item.',te:'సరఫరాదారునికి చెల్లించి ఓపెన్ బాకీ ఐటమ్ క్లియర్ చేయండి.'}
 ]},
 practice:[{en:'Draw a simple flow connecting purchasing, inventory, Accounts Payable and bank payment.',te:'కొనుగోలు, స్టాక్, Accounts Payable మరియు బ్యాంక్ చెల్లింపును కలిపే సరళమైన ఫ్లో గీయండి.'}],
 interview:[{question:{en:'What is the main benefit of an ERP system?',te:'ERP సిస్టమ్ ప్రధాన ప్రయోజనం ఏమిటి?'},answer:{en:'It connects business processes and shared data, improving consistency, visibility and control while reducing duplicate work. Good process design, data quality and access controls are still essential.',te:'ఇది వ్యాపార ప్రక్రియలు మరియు ఉమ్మడి డేటాను అనుసంధానించి స్థిరత్వం, స్పష్టత మరియు నియంత్రణను మెరుగుపరుస్తుంది; డూప్లికేట్ పని తగ్గిస్తుంది. అయినప్పటికీ మంచి ప్రక్రియ రూపకల్పన, డేటా నాణ్యత మరియు యాక్సెస్ నియంత్రణలు అవసరం.'}}],
 quiz:[
  {prompt:{en:'ERP primarily aims to:',te:'ERP ప్రధానంగా ఏ లక్ష్యంతో ఉంటుంది?'},options:[{en:'Integrate business processes and data',te:'వ్యాపార ప్రక్రియలు మరియు డేటాను అనుసంధానించడం'},{en:'Replace all business controls',te:'అన్ని వ్యాపార నియంత్రణలను తొలగించడం'},{en:'Only create presentations',te:'ప్రెజెంటేషన్లు మాత్రమే తయారు చేయడం'},{en:'Only store employee photos',te:'ఉద్యోగుల ఫోటోలు మాత్రమే నిల్వ చేయడం'}],answer:0,explanation:{en:'ERP coordinates processes and data across business functions.',te:'ERP వ్యాపార విభాగాల మధ్య ప్రక్రియలు మరియు డేటాను సమన్వయం చేస్తుంది.'}}
 ],
 sources:[{label:'SAP — ERP overview',url:'https://www.sap.com/products/erp/what-is-erp.html'},{label:'SAP — SAP S/4HANA',url:'https://www.sap.com/products/erp/s4hana.html'}]
},
{
 id:'sap-02',courseId:'sap-foundations',order:2,level:'Foundation',duration:16,
 title:{en:'SAP S/4HANA Overview and Deployment Editions',te:'SAP S/4HANA అవలోకనం మరియు డిప్లాయ్‌మెంట్ ఎడిషన్‌లు'},
 summary:{en:'Learn the high-level S/4HANA landscape and why Public Cloud differs from Private Cloud and On-Premise.',te:'S/4HANA నిర్మాణాన్ని, Public Cloud, Private Cloud మరియు On-Premise మధ్య తేడాలను తెలుసుకోండి.'},
 objectives:[{en:'Describe SAP S/4HANA at a high level.',te:'SAP S/4HANAను ఉన్నత స్థాయిలో వివరించాలి.'},{en:'Distinguish Public Cloud, Private Cloud and On-Premise.',te:'Public Cloud, Private Cloud మరియు On-Premise మధ్య తేడా తెలుసుకోవాలి.'},{en:'Understand why release-specific verification matters.',te:'రిలీజ్‌కు అనుగుణంగా ధృవీకరణ ఎందుకు అవసరమో అర్థం చేసుకోవాలి.'}],
 sections:[
  {heading:{en:'1. What S/4HANA is',te:'1. S/4HANA అంటే ఏమిటి'},paragraphs:[
   {en:'SAP S/4HANA is SAP’s current-generation ERP product family. It supports integrated operational and financial processes and uses SAP HANA as its database platform. Finance learners should understand both business outcomes and the accounting documents/data produced by processes.',te:'SAP S/4HANA అనేది SAP యొక్క ఆధునిక ERP ఉత్పత్తి శ్రేణి. ఇది కార్యకలాపాలు మరియు ఫైనాన్స్ ప్రక్రియలను అనుసంధానిస్తుంది; SAP HANAను డేటాబేస్ ప్లాట్‌ఫారమ్‌గా ఉపయోగిస్తుంది. ఫైనాన్స్ విద్యార్థులు వ్యాపార ఫలితాలతో పాటు ప్రక్రియల వల్ల ఏర్పడే అకౌంటింగ్ డాక్యుమెంట్లు/డేటాను కూడా అర్థం చేసుకోవాలి.'}
  ]},
  {heading:{en:'2. Deployment choices',te:'2. డిప్లాయ్‌మెంట్ ఎంపికలు'},paragraphs:[
   {en:'Public Cloud is a standardised SaaS offering with a controlled release cycle and configuration within supported extensibility boundaries. Private Cloud provides a cloud-hosted environment with more flexibility for customer-specific needs, subject to the service model. On-Premise is customer-operated in its own or managed infrastructure. Actual responsibilities, upgrade cadence and extensibility depend on contract and product release.',te:'Public Cloud అనేది నియంత్రిత రిలీజ్ చక్రం మరియు మద్దతు ఉన్న కాన్ఫిగరేషన్/ఎక్స్‌టెన్సిబిలిటీ పరిమితులతో అందించే standardised SaaS విధానం. Private Cloud కస్టమర్ అవసరాలకు అనుగుణంగా మరింత సౌలభ్యంతో cloud-hosted environment అందిస్తుంది; ఇది సేవా మోడల్‌పై ఆధారపడి ఉంటుంది. On-Premiseలో కస్టమర్ తన లేదా నిర్వహిత infrastructureలో సిస్టమ్‌ను నిర్వహిస్తాడు. బాధ్యతలు, అప్‌గ్రేడ్ సమయం మరియు ఎక్స్‌టెన్సిబిలిటీ ఒప్పందం, రిలీజ్‌ను బట్టి మారుతాయి.'}
  ]},
  {heading:{en:'3. Why consultants must ask the edition',te:'3. కన్సల్టెంట్ ఎడిషన్ ఎందుకు అడగాలి'},paragraphs:[
   {en:'A configuration path, app name, available scope item or extension option may differ by edition and release. Before giving a step-by-step answer, confirm product edition, release, country localisation and whether the system is a sandbox, development, quality or production tenant. Do not assume every GUI transaction is available in Public Cloud.',te:'కాన్ఫిగరేషన్ మార్గం, యాప్ పేరు, అందుబాటులో ఉన్న scope item లేదా extension ఎంపిక ఎడిషన్ మరియు రిలీజ్‌ను బట్టి మారవచ్చు. దశల వారీ సమాధానం ఇచ్చే ముందు product edition, release, దేశ localization మరియు system sandbox/development/quality/productionనా అని నిర్ధారించాలి. ప్రతి GUI transaction Public Cloudలో అందుబాటులో ఉంటుందని అనుకోకండి.'}
  ]}
 ],
 example:{title:{en:'A project asks for a configuration instruction',te:'ప్రాజెక్ట్‌లో కాన్ఫిగరేషన్ సూచన అడిగినప్పుడు'},steps:[
  {en:'Ask: Is the system SAP S/4HANA Cloud Public Edition, Private Edition or On-Premise?',te:'అడగండి: ఇది SAP S/4HANA Cloud Public Editionనా, Private Editionనా లేదా On-Premiseనా?'},
  {en:'Confirm the release and country localisation (for example, India).',te:'రిలీజ్ మరియు దేశ localization (ఉదాహరణకు India) నిర్ధారించండి.'},
  {en:'Use the matching SAP Help Portal documentation and configuration environment. Record the source and verification date.',te:'సరిపడే SAP Help Portal డాక్యుమెంటేషన్ మరియు కాన్ఫిగరేషన్ environment ఉపయోగించండి. మూలం మరియు ధృవీకరణ తేదీ నమోదు చేయండి.'}
 ]},
 practice:[{en:'Write three questions you would ask before advising a client on a configuration step.',te:'కాన్ఫిగరేషన్ దశపై సూచన ఇవ్వడానికి ముందు కస్టమర్‌ను అడిగే మూడు ప్రశ్నలు రాయండి.'}],
 interview:[{question:{en:'Can the same SAP configuration steps be used in every S/4HANA edition?',te:'ప్రతి S/4HANA ఎడిషన్‌లో ఒకే కాన్ఫిగరేషన్ దశలు ఉపయోగించవచ్చా?'},answer:{en:'No. Public Cloud, Private Cloud and On-Premise differ in configuration approach, extensibility, release management and available tools. Always confirm edition, release and localisation against current SAP documentation.',te:'కాదు. Public Cloud, Private Cloud మరియు On-Premiseలో కాన్ఫిగరేషన్ విధానం, ఎక్స్‌టెన్సిబిలిటీ, రిలీజ్ నిర్వహణ మరియు అందుబాటులో ఉన్న టూల్స్ వేర్వేరుగా ఉంటాయి. తాజా SAP డాక్యుమెంటేషన్ ఆధారంగా ఎడిషన్, రిలీజ్ మరియు localization నిర్ధారించాలి.'}}],
 quiz:[
  {prompt:{en:'Before explaining an SAP configuration path, what should you confirm first?',te:'SAP కాన్ఫిగరేషన్ మార్గం వివరించే ముందు మొదట ఏమి నిర్ధారించాలి?'},options:[{en:'User’s favourite colour',te:'యూజర్ ఇష్టమైన రంగు'},{en:'Edition, release and localisation',te:'ఎడిషన్, రిలీజ్ మరియు localization'},{en:'Laptop wallpaper',te:'ల్యాప్‌టాప్ వాల్‌పేపర్'},{en:'Office seating plan',te:'ఆఫీస్ సీటింగ్ ప్లాన్'}],answer:1,explanation:{en:'Configuration and app availability can vary by edition, release and country.',te:'కాన్ఫిగరేషన్ మరియు యాప్ లభ్యత ఎడిషన్, రిలీజ్ మరియు దేశాన్ని బట్టి మారవచ్చు.'}}
 ],
 editionNote:{en:'This lesson is conceptual. Always verify current feature availability, configuration activities and upgrade responsibilities in SAP Help for the exact edition and release in use.',te:'ఈ పాఠం భావనాత్మకమైనది. ఉపయోగిస్తున్న ఖచ్చితమైన ఎడిషన్ మరియు రిలీజ్ కోసం ఫీచర్లు, కాన్ఫిగరేషన్ కార్యకలాపాలు మరియు అప్‌గ్రేడ్ బాధ్యతలను SAP Helpలో ధృవీకరించండి.'},
 sources:[{label:'SAP Help Portal',url:'https://help.sap.com/'},{label:'SAP S/4HANA Cloud Public Edition',url:'https://www.sap.com/products/erp/s4hana.html'}]
},
{
 id:'sap-03',courseId:'sap-foundations',order:3,level:'Foundation',duration:18,
 title:{en:'SAP Organisational Structure for Finance',te:'ఫైనాన్స్ కోసం SAP ఆర్గనైజేషనల్ స్ట్రక్చర్'},
 summary:{en:'Understand client, company, company code, chart of accounts and the organisational building blocks used by FI.',te:'Client, Company, Company Code, Chart of Accounts మరియు FIలో ఉపయోగించే సంస్థాగత అంశాలను తెలుసుకోండి.'},
 objectives:[{en:'Explain client and company code at a conceptual level.',te:'Client మరియు Company Codeను భావనాత్మకంగా వివరించాలి.'},{en:'Explain chart of accounts and fiscal year variant.',te:'Chart of Accounts మరియు Fiscal Year Variantను వివరించాలి.'},{en:'Recognise that organisational assignments affect postings and reporting.',te:'సంస్థాగత కేటాయింపులు పోస్టింగ్‌లు మరియు రిపోర్టింగ్‌ను ప్రభావితం చేస్తాయని గుర్తించాలి.'}],
 sections:[
  {heading:{en:'1. Client and company code',te:'1. Client మరియు Company Code'},paragraphs:[
   {en:'A client is a top-level logical environment in many SAP ERP landscapes, with client-dependent data and settings. A company code is a key legal accounting unit for which a complete set of financial statements can be prepared. A client can contain multiple company codes, depending on the solution design.',te:'అనేక SAP ERP landscapeలలో Client అనేది ఉన్నత స్థాయి logical environment; అందులో client-dependent data మరియు settings ఉంటాయి. Company Code అనేది పూర్తి ఆర్థిక నివేదికలు తయారు చేయగల ముఖ్యమైన legal accounting unit. Solution designను బట్టి ఒక Clientలో అనేక Company Codes ఉండవచ్చు.'}
  ]},
  {heading:{en:'2. Company and other organisational objects',te:'2. Company మరియు ఇతర సంస్థాగత అంశాలు'},paragraphs:[
   {en:'A company can represent a consolidation grouping for company codes. Other organisational objects such as controlling area, profit center, segment, plant and purchasing organisation support different management or operational views. Their exact usage and mandatory assignments depend on scope and edition.',te:'Company అనేది company codesను consolidation కోసం సమూహపరచవచ్చు. Controlling Area, Profit Center, Segment, Plant మరియు Purchasing Organisation వంటి అంశాలు నిర్వహణ లేదా కార్యకలాపాల వేర్వేరు దృక్కోణాలకు ఉపయోగపడతాయి. వాటి వినియోగం మరియు తప్పనిసరి కేటాయింపులు scope, editionపై ఆధారపడి ఉంటాయి.'}
  ]},
  {heading:{en:'3. Chart of accounts and fiscal year',te:'3. Chart of Accounts మరియు Fiscal Year'},paragraphs:[
   {en:'A chart of accounts is the structured list of general ledger accounts used by an organisation or group. A fiscal year variant defines the financial year structure and posting periods. Posting period controls determine when postings are permitted. These settings must be designed carefully because they influence every FI posting.',te:'Chart of Accounts అనేది సంస్థ లేదా గ్రూప్ ఉపయోగించే General Ledger ఖాతాల క్రమబద్ధమైన జాబితా. Fiscal Year Variant ఆర్థిక సంవత్సరం నిర్మాణం మరియు posting periodsను నిర్వచిస్తుంది. Posting period controls ఏ సమయంలో పోస్టింగ్ అనుమతించాలో నియంత్రిస్తాయి. ఇవి ప్రతి FI postingను ప్రభావితం చేస్తాయి కాబట్టి జాగ్రత్తగా రూపొందించాలి.'}
  ]}
 ],
 example:{title:{en:'A group with two legal entities',te:'రెండు legal entities ఉన్న గ్రూప్'},steps:[
  {en:'A business group operates a retail company and a services company.',te:'ఒక వ్యాపార గ్రూప్‌లో రిటైల్ కంపెనీ మరియు సేవల కంపెనీ ఉన్నాయి.'},
  {en:'The solution may represent them as separate company codes so each can produce its own statutory financial statements.',te:'ప్రతి సంస్థకు స్వంత statutory financial statements ఉండేందుకు solutionలో వేర్వేరు Company Codesగా చూపవచ్చు.'},
  {en:'They may share a chart of accounts or use different charts depending on reporting and localisation requirements.',te:'రిపోర్టింగ్ మరియు localization అవసరాలను బట్టి ఒకే Chart of Accounts లేదా వేర్వేరు charts ఉపయోగించవచ్చు.'}
 ]},
 practice:[{en:'Create a simple diagram showing one client, two company codes and one shared chart of accounts. Label it as a learning example, not a universal template.',te:'ఒక Client, రెండు Company Codes మరియు ఒక shared Chart of Accountsతో సరళమైన diagram గీయండి. ఇది నేర్చుకునే ఉదాహరణ మాత్రమే; అన్ని కంపెనీలకు వర్తించే template కాదు అని గుర్తించండి.'}],
 interview:[{question:{en:'What is a company code in SAP FI?',te:'SAP FIలో Company Code అంటే ఏమిటి?'},answer:{en:'It is a key organisational unit for external accounting. A complete set of financial statements can be prepared for a company code. It is central to FI document posting and reporting.',te:'ఇది External Accounting కోసం ముఖ్యమైన సంస్థాగత యూనిట్. Company Code కోసం పూర్తి ఆర్థిక నివేదికలు తయారు చేయవచ్చు. FI డాక్యుమెంట్ పోస్టింగ్ మరియు రిపోర్టింగ్‌లో ఇది కీలకం.'}}],
 quiz:[
  {prompt:{en:'Which organisational unit is central to a complete set of legal financial statements in SAP FI?',te:'SAP FIలో పూర్తి legal financial statementsకు ప్రధానమైన యూనిట్ ఏది?'},options:[{en:'Company code',te:'Company Code'},{en:'Storage bin',te:'Storage Bin'},{en:'Work center',te:'Work Center'},{en:'Sales office',te:'Sales Office'}],answer:0,explanation:{en:'The company code is the key external accounting unit.',te:'Company Code ముఖ్యమైన External Accounting యూనిట్.'}}
 ],
 editionNote:{en:'Organisational concepts are foundational, but available objects, assignments and configuration steps must be checked for the selected S/4HANA edition and release.',te:'సంస్థాగత భావనలు పునాది అయినప్పటికీ అందుబాటులో ఉన్న objects, assignments మరియు configuration stepsను ఎంచుకున్న S/4HANA edition, releaseకు అనుగుణంగా తనిఖీ చేయాలి.'},
 sources:[{label:'SAP Help Portal — Enterprise Structure',url:'https://help.sap.com/'}]
},
{
 id:'sap-04',courseId:'sap-foundations',order:4,level:'Foundation',duration:15,
 title:{en:'Master Data vs Transaction Data in SAP',te:'SAPలో మాస్టర్ డేటా మరియు ట్రాన్సాక్షన్ డేటా'},
 summary:{en:'Separate relatively stable business records from documents created by daily operations.',te:'సాధారణంగా స్థిరంగా ఉండే వ్యాపార రికార్డులు మరియు రోజువారీ కార్యకలాపాల్లో ఏర్పడే డాక్యుమెంట్ల మధ్య తేడా తెలుసుకోండి.'},
 objectives:[{en:'Define master data and transaction data.',te:'మాస్టర్ డేటా మరియు ట్రాన్సాక్షన్ డేటాను నిర్వచించాలి.'},{en:'Give FI examples of G/L, supplier and customer master records.',te:'G/L, Supplier మరియు Customer Master ఉదాహరణలు ఇవ్వాలి.'},{en:'Explain why master-data quality matters.',te:'మాస్టర్ డేటా నాణ్యత ఎందుకు ముఖ్యమో వివరించాలి.'}],
 sections:[
  {heading:{en:'1. Master data',te:'1. మాస్టర్ డేటా'},paragraphs:[
   {en:'Master data describes business entities used repeatedly in processes. Examples include G/L accounts, business partners, materials, assets, cost centers and profit centers. Master data is maintained over time and referenced by transactions. It can change, but it is not recreated for every individual transaction.',te:'ప్రక్రియల్లో పదేపదే ఉపయోగించే వ్యాపార అంశాలను వివరించే డేటా Master Data. ఉదాహరణలు: G/L Accounts, Business Partners, Materials, Assets, Cost Centers మరియు Profit Centers. మాస్టర్ డేటా కాలక్రమంలో నిర్వహించబడుతుంది; లావాదేవీలు దానిని reference చేస్తాయి. ఇది మారవచ్చు కానీ ప్రతి లావాదేవీకి కొత్తగా సృష్టించరు.'}
  ]},
  {heading:{en:'2. Transaction data',te:'2. ట్రాన్సాక్షన్ డేటా'},paragraphs:[
   {en:'Transaction data records a business event: a supplier invoice, customer receipt, journal posting, goods movement or asset acquisition. It normally includes references to master data, dates, amounts, organisational assignments and document status.',te:'వ్యాపార సంఘటనను నమోదు చేసేది Transaction Data: సరఫరాదారు ఇన్వాయిస్, కస్టమర్ రసీదు, జర్నల్ పోస్టింగ్, goods movement లేదా asset acquisition. ఇందులో సాధారణంగా మాస్టర్ డేటా references, తేదీలు, మొత్తాలు, సంస్థాగత కేటాయింపులు మరియు document status ఉంటాయి.'}
  ]},
  {heading:{en:'3. Why data quality matters',te:'3. డేటా నాణ్యత ఎందుకు ముఖ్యం'},paragraphs:[
   {en:'Incorrect supplier bank details can cause payment problems; a wrong reconciliation account can affect financial reporting; an incorrect tax classification can produce tax errors. Master-data governance should include ownership, validation, approvals, duplicate checks and periodic review.',te:'తప్పు Supplier Bank Details వల్ల చెల్లింపుల్లో సమస్యలు రావచ్చు; తప్పు Reconciliation Account ఆర్థిక నివేదికలను ప్రభావితం చేయవచ్చు; తప్పు Tax Classification పన్ను తప్పులకు దారితీస్తుంది. Master Data నిర్వహణలో బాధ్యత, validation, approvals, duplicate checks మరియు క్రమానుగత సమీక్ష ఉండాలి.'}
  ]}
 ],
 example:{title:{en:'Supplier master and supplier invoice',te:'Supplier Master మరియు Supplier Invoice'},steps:[
  {en:'The supplier master stores reusable supplier identity and relevant control/payment information.',te:'Supplier Masterలో మళ్లీ ఉపయోగించే సరఫరాదారు గుర్తింపు, సంబంధిత నియంత్రణ/చెల్లింపు సమాచారం ఉంటుంది.'},
  {en:'Each supplier invoice is a separate transaction document that references that supplier.',te:'ప్రతి Supplier Invoice ఆ సరఫరాదారుని reference చేసే ప్రత్యేక Transaction Document.'},
  {en:'Changing a supplier address is a master-data maintenance activity; recording a new invoice is a transaction.',te:'సరఫరాదారు చిరునామా మార్చడం Master Data నిర్వహణ; కొత్త ఇన్వాయిస్ నమోదు Transaction.'}
 ]},
 practice:[{en:'Classify: G/L account, vendor invoice, asset master, incoming payment, cost center, bank statement item.',te:'వర్గీకరించండి: G/L Account, Vendor Invoice, Asset Master, Incoming Payment, Cost Center, Bank Statement Item.'}],
 interview:[{question:{en:'What is the difference between master data and transaction data?',te:'Master Data మరియు Transaction Data మధ్య తేడా ఏమిటి?'},answer:{en:'Master data describes reusable business entities such as a supplier or G/L account. Transaction data records a specific business event, such as an invoice or payment, and references relevant master data.',te:'Supplier లేదా G/L Account వంటి మళ్లీ ఉపయోగించే వ్యాపార అంశాలను Master Data వివరిస్తుంది. Invoice లేదా Payment వంటి నిర్దిష్ట వ్యాపార సంఘటనను Transaction Data నమోదు చేసి సంబంధిత Master Dataను reference చేస్తుంది.'}}],
 quiz:[
  {prompt:{en:'A supplier invoice is normally:',te:'Supplier Invoice సాధారణంగా ఏది?'},options:[{en:'Master data',te:'Master Data'},{en:'Transaction data',te:'Transaction Data'},{en:'Organisational unit',te:'Organisational Unit'},{en:'Configuration activity',te:'Configuration Activity'}],answer:1,explanation:{en:'It records one specific supplier billing event.',te:'ఇది ఒక నిర్దిష్ట సరఫరాదారు బిల్లింగ్ సంఘటనను నమోదు చేస్తుంది.'}}
 ],
 sources:[{label:'SAP Help Portal',url:'https://help.sap.com/'}]
},
{
 id:'sap-05',courseId:'sap-foundations',order:5,level:'Foundation',duration:18,
 title:{en:'SAP FI Overview and Integration with Other Modules',te:'SAP FI అవలోకనం మరియు ఇతర మాడ్యూల్స్‌తో అనుసంధానం'},
 summary:{en:'Map the FI subareas and understand how procurement, sales, assets and controlling create financial impact.',te:'FI ఉపవిభాగాలను తెలుసుకుని కొనుగోలు, అమ్మకాలు, ఆస్తులు మరియు Controlling ఆర్థిక ప్రభావాన్ని ఎలా సృష్టిస్తాయో అర్థం చేసుకోండి.'},
 objectives:[{en:'Name the major FI process areas.',te:'ప్రధాన FI ప్రక్రియ విభాగాలను చెప్పాలి.'},{en:'Explain FI integration with procurement and sales.',te:'Procurement మరియు Salesతో FI integration వివరించాలి.'},{en:'Describe the role of reconciliation and period close.',te:'Reconciliation మరియు Period Close పాత్ర వివరించాలి.'}],
 sections:[
  {heading:{en:'1. What Financial Accounting does',te:'1. Financial Accounting పని'},paragraphs:[
   {en:'SAP FI supports external financial accounting processes and reporting. Core learning areas include General Ledger (GL), Accounts Payable (AP), Accounts Receivable (AR), Asset Accounting (AA), bank/cash processes, tax-related postings and financial closing. The exact scope and app names depend on the product edition and release.',te:'SAP FI బాహ్య ఆర్థిక అకౌంటింగ్ ప్రక్రియలు మరియు రిపోర్టింగ్‌కు మద్దతు ఇస్తుంది. ప్రధాన విభాగాలు General Ledger (GL), Accounts Payable (AP), Accounts Receivable (AR), Asset Accounting (AA), Bank/Cash ప్రక్రియలు, Tax సంబంధిత పోస్టింగ్‌లు మరియు Financial Closing. ఖచ్చితమైన scope మరియు app పేర్లు product edition, releaseపై ఆధారపడి ఉంటాయి.'}
  ]},
  {heading:{en:'2. Integration with procurement (FI-MM)',te:'2. Procurementతో Integration (FI-MM)'},paragraphs:[
   {en:'A typical procurement flow includes purchase order, goods receipt and supplier invoice. Depending on valuation and configuration, goods receipt can debit inventory or an expense/consumption account and credit a GR/IR clearing account. Invoice receipt clears or adjusts GR/IR and records supplier liability, with differences handled according to configuration.',te:'సాధారణ కొనుగోలు ప్రక్రియలో Purchase Order, Goods Receipt మరియు Supplier Invoice ఉంటాయి. Valuation మరియు Configurationను బట్టి Goods Receiptలో Inventory లేదా Expense/Consumption ఖాతా డెబిట్ అవుతుంది; GR/IR Clearing ఖాతా క్రెడిట్ అవుతుంది. Invoice Receiptలో GR/IR సర్దుబాటు చేసి Supplier Liability నమోదు చేస్తారు; తేడాలను కాన్ఫిగరేషన్ ప్రకారం నిర్వహిస్తారు.'}
  ]},
  {heading:{en:'3. Integration with sales (FI-SD)',te:'3. Salesతో Integration (FI-SD)'},paragraphs:[
   {en:'A sales process may include sales order, delivery, goods issue and billing. Billing can create accounting postings such as customer receivable debit and revenue/tax credits, subject to pricing, account determination and localisation. Goods issue may also create inventory and cost-of-sales impact.',te:'Sales ప్రక్రియలో Sales Order, Delivery, Goods Issue మరియు Billing ఉండవచ్చు. Pricing, Account Determination మరియు Localizationను బట్టి Billingలో Customer Receivable డెబిట్, Revenue/Tax క్రెడిట్ వంటి అకౌంటింగ్ పోస్టింగ్‌లు ఏర్పడవచ్చు. Goods Issue వల్ల Inventory మరియు Cost of Sales ప్రభావం కూడా ఉండవచ్చు.'}
  ]},
  {heading:{en:'4. Integration with Controlling and closing',te:'4. Controlling మరియు Closingతో Integration'},paragraphs:[
   {en:'Cost objects such as cost centers and internal orders collect or analyse costs. FI postings may carry CO assignments, and allocations or settlements can move costs between objects. Period-end close brings together reconciliations, accruals, depreciation, valuation, open-item review and financial reporting.',te:'Cost Centers మరియు Internal Orders వంటి Cost Objects ఖర్చులను సేకరించడానికి లేదా విశ్లేషించడానికి ఉపయోగపడతాయి. FI పోస్టింగ్‌లలో CO assignments ఉండవచ్చు; Allocations లేదా Settlements ద్వారా ఖర్చులను Objects మధ్య మార్చవచ్చు. Period-End Closeలో Reconciliation, Accruals, Depreciation, Valuation, Open Item Review మరియు Financial Reporting ఉంటాయి.'}
  ]}
 ],
 example:{title:{en:'Supplier invoice from purchase-to-pay',te:'Purchase-to-Payలో Supplier Invoice'},steps:[
  {en:'Purchase order is created for materials; no supplier liability is normally posted merely by creating the order.',te:'మెటీరియల్స్ కోసం Purchase Order సృష్టిస్తారు; కేవలం ఆర్డర్ సృష్టించినందుకు సాధారణంగా Supplier Liability నమోదు కాదు.'},
  {en:'Goods receipt records receipt and may post inventory/consumption against GR/IR.',te:'Goods Receipt సరుకు స్వీకరణను నమోదు చేసి Inventory/Consumptionకు ఎదురుగా GR/IR పోస్టింగ్ చేయవచ్చు.'},
  {en:'Supplier invoice verification records the payable and clears/adjusts GR/IR based on the matched documents and tolerances.',te:'Supplier Invoice Verification బాకీని నమోదు చేసి సరిపోలిన డాక్యుమెంట్లు, tolerances ఆధారంగా GR/IR క్లియర్/సర్దుబాటు చేస్తుంది.'},
  {en:'Payment debits the supplier liability and credits the bank/clearing account; exact posting depends on payment setup.',te:'Paymentలో Supplier Liability డెబిట్ చేసి Bank/Clearing ఖాతా క్రెడిట్ చేస్తారు; ఖచ్చితమైన పోస్టింగ్ payment setupపై ఆధారపడి ఉంటుంది.'}
 ]},
 practice:[{en:'Draw the FI touchpoints in a simple procure-to-pay flow and mark where the supplier liability is recorded.',te:'సరళమైన Procure-to-Pay flowలో FI ప్రభావాలు గుర్తించి Supplier Liability ఎక్కడ నమోదు అవుతుందో గుర్తించండి.'}],
 interview:[{question:{en:'Explain FI integration with MM at a high level.',te:'MMతో FI integrationను ఉన్నత స్థాయిలో వివరించండి.'},answer:{en:'Procurement events such as goods receipt and invoice verification can create financial postings. GR/IR helps bridge the timing between receipt and invoice. Supplier liability is recognised at invoice posting, and payment later clears the payable, subject to process and configuration.',te:'Goods Receipt మరియు Invoice Verification వంటి Procurement సంఘటనలు Financial Postings సృష్టించవచ్చు. Receipt మరియు Invoice మధ్య సమయ తేడాను GR/IR అనుసంధానిస్తుంది. Invoice Postingలో Supplier Liability గుర్తించి, తరువాత Payment ద్వారా బాకీ క్లియర్ అవుతుంది; ఇది ప్రక్రియ, కాన్ఫిగరేషన్‌పై ఆధారపడి ఉంటుంది.'}}],
 quiz:[
  {prompt:{en:'Which FI area primarily manages supplier open items?',te:'Supplier Open Itemsను ప్రధానంగా ఏ FI విభాగం నిర్వహిస్తుంది?'},options:[{en:'Accounts Payable',te:'Accounts Payable'},{en:'Asset Accounting',te:'Asset Accounting'},{en:'Controlling',te:'Controlling'},{en:'Sales',te:'Sales'}],answer:0,explanation:{en:'Accounts Payable manages supplier liabilities, invoices, payments and open items.',te:'Accounts Payable సరఫరాదారు అప్పులు, ఇన్వాయిస్‌లు, చెల్లింపులు మరియు ఓపెన్ ఐటమ్‌లను నిర్వహిస్తుంది.'}},
  {prompt:{en:'GR/IR is commonly used to:',te:'GR/IR సాధారణంగా దేనికి ఉపయోగిస్తారు?'},options:[{en:'Bridge goods receipt and invoice receipt timing',te:'Goods Receipt మరియు Invoice Receipt మధ్య సమయ తేడాను అనుసంధానించడానికి'},{en:'Store employee attendance',te:'ఉద్యోగుల హాజరు నిల్వ చేయడానికి'},{en:'Create sales quotations',te:'Sales Quotations సృష్టించడానికి'},{en:'Calculate payroll tax only',te:'Payroll Tax మాత్రమే లెక్కించడానికి'}],answer:0,explanation:{en:'GR/IR is a clearing concept between receipt and supplier invoice posting.',te:'GR/IR అనేది Goods Receipt మరియు Supplier Invoice Posting మధ్య Clearing భావన.'}}
 ],
 editionNote:{en:'The posting logic here is a simplified conceptual example. Actual account determination, valuation, tax and app steps must be validated for the configured S/4HANA edition, release and localisation.',te:'ఇక్కడి పోస్టింగ్ లాజిక్ సరళమైన భావనాత్మక ఉదాహరణ. నిజమైన Account Determination, Valuation, Tax మరియు App Stepsను ఉపయోగించే S/4HANA Edition, Release మరియు Localizationకు అనుగుణంగా ధృవీకరించాలి.'},
 sources:[{label:'SAP Help Portal',url:'https://help.sap.com/'},{label:'SAP S/4HANA product information',url:'https://www.sap.com/products/erp/s4hana.html'}]
}
]

export const getLesson = (id: string) => lessons.find((lesson) => lesson.id === id)
export const getCourseLessons = (courseId: string) => lessons.filter((lesson) => lesson.courseId === courseId).sort((a,b) => a.order-b.order)
