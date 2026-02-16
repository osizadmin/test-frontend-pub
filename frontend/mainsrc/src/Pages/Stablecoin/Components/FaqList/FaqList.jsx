import { UncontrolledAccordion, AccordionItem, AccordionHeader, AccordionBody } from 'reactstrap';

const FaqList = () => {


     const aboutList = [
        {
            heading: "What is a Gold-Pegged Crypto Stablecoin?",
            content: "A gold-pegged stablecoin is a stablecoin pegged to physical gold, where each token equals real gold in reserves. It offers price stability and combines gold’s trust with blockchain speed.",
        },
        {
            heading: "How to Buy Gold-Pegged Stablecoins?",
            content: "You can buy gold backed stablecoin online through trusted exchanges—just sign up, verify KYC, deposit funds, and purchase like any cryptocurrency.",
        },

        {
            heading: "How Stablecoins Pegged to Gold Maintain Value?",
            content: "Stablecoins pegged to physical gold hold value by linking each token to real reserves, ensuring gold pegged token price stability and protection against volatility.",
        },
        {
            heading: " What is the difference between Gold-Backed and Fiat-Backed Stablecoins?",
            content: "In simple terms, it’s gold backed stablecoin vs fiat stablecoin—gold-backed coins are tied to physical gold, while fiat-backed coins rely on government currencies for stability.",
        },
        {
            heading: "List out the Top Gold-Backed Stablecoin Projects in 2025",
            content: "The best gold backed stablecoin 2025 projects include Swag Gold, PAX Gold, Tether Gold, Kinesis Gold, Digix, and PMGT—trusted top gold backed crypto projects.",
        },
        {
            heading: "What are the Risks and Challenges of Gold-Pegged Tokens?",
            content: "Risks include dependency on gold pegged token price stability, global market shifts, and issuer trust. Still, the benefits of gold backed cryptocurrency make it a strong option.",
        },
    ];

   return (
      <div className="row">
         <div className="col-lg-12 mb-3">
            <div className="faqCds">
               <UncontrolledAccordion>
                  {aboutList?.length > 0 && aboutList?.map((faq, index) => {
                     const id = `faq-${index}`;
                     return (
                        <AccordionItem key={faq._id || index} className="mb-3">
                           <AccordionHeader targetId={id} tag="div">
                              {faq?.heading}
                           </AccordionHeader>
                           <AccordionBody accordionId={id}>
                              {faq?.content}
                           </AccordionBody>
                        </AccordionItem>
                     );
                  })}
               </UncontrolledAccordion>
            </div>
         </div>
      </div>

   )
}
export default FaqList;