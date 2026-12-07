const faqs = [
  {
    id: 'eway-bill',
    question: 'What is an e-way bill and when do I need one?',
    answer: 'An e-way bill is a GST movement document for goods in transit. It is generally needed when goods worth more than ₹50,000 move between places, and it should be generated before dispatch.',
  },
  {
    id: 'volumetric-weight',
    question: 'What is volumetric weight?',
    answer: 'For courier and express shipments, volumetric weight is length × breadth × height in centimetres divided by 5,000. The higher of volumetric weight and dead weight is charged. Road freight typically uses a per-cubic-foot factor that varies by carrier and lane.',
  },
  {
    id: 'ftl-or-ltl',
    question: 'FTL or LTL: which should I choose?',
    answer: 'Choose FTL when one shipment can use most of a truck, needs a dedicated vehicle, or has a tighter delivery window. Choose LTL when your load is smaller and you want to share truck capacity for a lower cost.',
  },
  {
    id: 'epod',
    question: 'What is an e-POD and why does it matter?',
    answer: 'An electronic proof of delivery records the receiver’s signature, OTP, timestamp, or delivery photo digitally. It gives your team a searchable hand-off record and helps close invoices and COD reconciliation faster.',
  },
  {
    id: 'cod-remittance',
    question: 'How does COD remittance work?',
    answer: 'The delivery agent collects payment from the recipient and records it against the shipment. After delivery reconciliation, the collected amount is remitted to your account on the agreed fixed cycle.',
  },
  {
    id: 'failed-attempt',
    question: 'What happens if a delivery attempt fails?',
    answer: 'A non-delivery report (NDR) is raised with the reason and next action. The shipment can be re-attempted or rescheduled, and it is returned to origin after the agreed attempt limit is reached.',
  },
  {
    id: 'cargo-insurance',
    question: 'Is my cargo insured in transit?',
    answer: 'Transit cover can be arranged for eligible cargo based on its declared value, commodity, and route. Confirm the cover, exclusions, and claim documents with your LogiX account team before dispatch.',
  },
]

export default faqs
