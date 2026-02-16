import HowsecStyle from "./howsec.module.scss";
import { useNavigate } from "react-router-dom";
import { useAccount } from "wagmi";
import PropTypes from 'prop-types';

const HowSec = ({ getHomeData }) => {


     const { isConnected } = useAccount();
     const navigate = useNavigate()

     const Buy = () => {
          if (isConnected) {
               navigate('/buy-token')
          }
          else {
               navigate('/connect-wallet')
          }
     }
     return (
          <section className={HowsecStyle.HowSec}>
               <div className="container">
                    <div className={`row`}>
                         <div className={`container`}>
                              <div className={`col-lg-12`}>
                                   <h2 className={`${HowsecStyle.gradTxt} text-center mb-4`}>{getHomeData?.data?.Swag[0].heading}</h2>
                              </div>

                         </div>
                    </div>
                    <div className={`${HowsecStyle.Banner_Inr} row`}>
                         <div className={`col-lg-6`}>
                              <img src={getHomeData?.data?.Swaggold[0]?.image} className='img-fluid' alt={getHomeData?.data?.Swag[0].heading} title={getHomeData?.data?.Swag[0].heading} loading="lazy" width={650} height={533} />
                         </div>
                         <div className={`col-lg-6`}>
                              <div className={`${HowsecStyle.howRtTxt}`}>

                                   {getHomeData?.data?.Swag[0]?.content && (
                                        <p dangerouslySetInnerHTML={{
                                             __html: getHomeData?.data?.Swag[0]?.content.replace(/<\/?p[^>]*>/g, ''),
                                        }}
                                        />
                                   )}
                                   {getHomeData?.data?.Swaggold[0]?.content && (
                                        <ul
                                             dangerouslySetInnerHTML={{
                                                  __html: getHomeData?.data?.Swaggold[0]?.content.replace(/<\/?p[^>]*>/g, '')
                                             }}
                                        />
                                   )}
                                   <button className="btn CmnBtn Btn145-45" onClick={Buy}>
                                        Buy Swag Gold
                                   </button>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     )
}
HowSec.propTypes = {
    getHomeData: PropTypes.node,
};
export default HowSec;











