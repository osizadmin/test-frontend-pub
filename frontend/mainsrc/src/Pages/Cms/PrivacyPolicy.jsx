import Footer from "../../Components/Footer/Footer";
import { useFetchCms } from "./api/footCms";

const PrivacyPolicy = () => {

   const { data: privacydata } = useFetchCms("Privacy Policy")

   return (
      <>
         <div className="BnrSecMain pb-5 InrTpSpc privacyCustBull">
            <div className="pgBg" />
            <div className="container">
               <div className="BnrSecCnt LognRtCnt text-center">
                  <div className="BrdGrdntLftRt">
                     <h1 className="BrdGrdntTpBtm v2">
                        <div className="brdGrdLnIg" />
                        <span className="TxtGrdnt">{privacydata?.data?.heading}</span>
                     </h1>
                  </div>
               </div>
               <div className="CmsCnt mb-4 mt-5" dangerouslySetInnerHTML={{ __html: privacydata?.data?.content }} />

            </div>
         </div>
         <Footer />
      </>
   )
}
export default PrivacyPolicy;