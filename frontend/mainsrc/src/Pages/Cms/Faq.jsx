
import FaqList from '../../Components/FaqList/FaqList';

const Faq = () => {

   return (
      <div className="BnrSecMain  py-5">
         <div className="container">
            <div className="BnrSecCnt LognRtCnt text-center mb-5">
               <div className="BrdGrdntLftRt">
                  <h1 className="BrdGrdntTpBtm"><span className="TxtGrdnt">Frequently Asked Questions</span></h1>
               </div>
            </div>

            <FaqList />

           
         </div>
      </div>
   )
}
export default Faq;