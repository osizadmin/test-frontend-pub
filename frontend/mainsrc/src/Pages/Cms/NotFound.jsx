import logo from "../../assets/images/logo.png";
import not_found from "../../assets/images/404.png";

const NotFound = () => {
   return (
      <div className="LghtPtrnBg PgNtPgMain ntFndBg">
         <div className="BnrSecMain spy-5">
            <div className="container">
               <a href="/" className="d-block text-center my-2">
                  <img src={logo} alt="logo" loading="lazy" />
               </a>
               <div className="BnrSecCnt text-center">
                  <div className="BrdGrdntLftRt">
                     <h1 className="BrdGrdntTpBtm  v2">
                        <div className="brdGrdLnIg"/>
                        <span className="TxtGrdnt">Page Not Found</span>
                     </h1>
                  </div>
               </div>
               <div className="text-center my-2">
                  <img src={not_found} className="img-fluid d-block my-2" alt="not_found" loading="lazy" />

               </div>
               <div className="text-center mt-4">
                  <a href="/" className="btn CmnBtn Btn145-45">
                     Back to Home
                  </a>
               </div>
            </div>
         </div>
      </div>
   )
}
export default NotFound;