import React from 'react';
import { UncontrolledAccordion, AccordionItem, AccordionHeader, AccordionBody } from 'reactstrap';
import { useFetchFaq } from '../../Pages/Home/api/HomeContApi';

const FaqList = () => {


   const { data: faqGeneral } = useFetchFaq()
   return (
      <div className="row">
         <div className="col-lg-12 mb-3">
            <div className="faqCds">
               <UncontrolledAccordion>
                  {faqGeneral?.data?.length > 0 && faqGeneral.data.map((faq, index) => {
                     const id = `faq-${index}`;
                     return (
                        <AccordionItem key={faq._id || index} className="mb-3">
                           <AccordionHeader targetId={id} tag="div">
                              {faq?.question}
                           </AccordionHeader>
                           <AccordionBody accordionId={id}>
                              {faq?.answer}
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