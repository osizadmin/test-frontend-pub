import { UncontrolledAccordion, AccordionItem, AccordionHeader, AccordionBody } from 'reactstrap';

const FaqList = () => {


   const aboutList = [
      {
         heading: "What makes SWAGG different from other cryptocurrencies?",
         content: "SWAGG is backed by real gold, combining the stability of a precious metal with the flexibility of crypto. It offers trust, transparency, and easy transfers globally.",
      },
      {
         heading: "How is SWAGG different from fiat-backed stablecoins like USDT or USDC?",
         content: "Unlike fiat-backed stablecoins, SWAGG is tied to gold, not paper currency. This protects holders from inflation and central bank risks.",
      },
      {
         heading: "Why use gold as backing instead of fiat currency?",
         content: "Gold has held value for centuries and is less prone to inflation. It provides a timeless, stable foundation for SWAGG’s value.",
      },
      {
         heading: "How much gold backs each SWAGG token?",
         content: "Each SWAGG equals $117.591540 worth of gold, and its value adjusts in real time with the American gold price.",
      },
      {
         heading: "On which blockchain networks does SWAGG operate?",
         content: "SWAGG runs on Ethereum blockchain networks for transparency and security. This makes it easy to store, trade, and transfer worldwide.",
      },
      {
         heading: "What are the advantages of holding SWAGG over physical gold?",
         content: "SWAGG is digital gold—easy to store, fast to transfer, and usable globally. No need to deal with vaults or shipping.",
      },
      {
         heading: "How does SWAGG handle price volatility in the gold market?",
         content: "SWAGG’s value follows live gold prices. This keeps the token stable and always linked to its underlying real world asset.",
      },
      {
         heading: "Which wallets support SWAGG?",
         content: "SWAGG works with MetaMask, Trust Wallet. Users can choose their preferred level of security.",
      },
      {
         heading: "Are there any legal restrictions on owning SWAGG?",
         content: "Owning SWAGG is generally legal worldwide, but rules vary by country. Always check your local regulations before investing.",
      },
      {
         heading: "Where can users find regular updates or news about the SWAGG project—blog, social media, mailing list?",
         content: "Users can follow SWAGG’s official website, social media, and newsletters. Regular updates keep the community informed and engaged.",
      },
      {
         heading: "Is gold-backed crypto a good investment?",
         content: "Gold-backed crypto is seen as a safer option since it’s supported by real gold reserves. This reduces volatility and offers more stability. It blends crypto innovation with the reliability of a tangible asset.",
      },
      {
         heading: "Will gold-backed crypto replace gold?",
         content: "Gold-backed crypto will not completely replace physical gold, but it works as a digital extension of it. It combines gold’s stability with blockchain’s flexibility, making it easier to trade and store. Many investors see it as a modern alternative, not a full replacement.",
      },
      {
         heading: "Which crypto is linked with gold?",
         content: "Swag Gold is a gold-backed crypto stablecoin linked directly to real gold reserves, ensuring secure and stable digital gold ownership.",
      },
      {
         heading: "What is the best gold-backed crypto?",
         content: "Swag Gold is the best gold-backed crypto, offering stability, transparency, and real gold reserves. It ensures digital flexibility while keeping the trusted value of physical gold.",
      },
      {
         heading: "What is the benefit of having physical assets on a blockchain?",
         content: "Physical assets on a blockchain offer transparency and efficient asset management, prevent fraud, and provide real-time global access.",
      },
      {
         heading: "How much gold is backing the total supply of Swag Gold (SWAGG)?",
         content: "Each Swag Gold (SWAGG) token is supported by physical gold at a 1:1 ratio, ensuring true value backing. The quantity of gold tied to SWAGG adjusts dynamically in line with its overall circulation. This means the backing supply evolves as the market size of SWAGG grows or declines.",
      },
      {
         heading: "What does allocated and unallocated gold mean?",
         content: "Allocated gold means the gold you own is physically set aside and stored in your name, giving you full ownership. Unallocated gold is pooled with other investors’ gold, and you have a claim but not specific bars. Allocated is safer for ownership, unallocated is more flexible and liquid.",
      },
      {
         heading: "Are gold-backed tokens safe?",
         content: "Yes, gold-backed tokens are generally safe because they are backed by real gold reserves. They offer stability compared to regular cryptocurrencies and reduce volatility risks.",
      },
      {
         heading: "Why choose Swag Gold as your gold-backed crypto stablecoin?",
         content: "Choose Swag Gold for its secure gold-backed stability, ensuring your digital assets retain real-world value. It offers smooth global access for trading and investments.",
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