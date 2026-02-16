import { useAccount } from "wagmi";
import bntStyle from "./banner.module.scss"
import { useNavigate } from "react-router-dom";

const Banner = () => {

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
    <section className={bntStyle.bnrSec}>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div>
              <h1 className={bntStyle.bnrSecTlt}>Swag Gold Insights</h1>
              <p className={bntStyle.bnrSecCnt}>Explore into the world of Crypto and Web3 with insight-rich content made for thinkers, traders, and builders.</p>
              <button className={bntStyle.bntBtn} onClick={Buy}>
                Buy Swag Gold
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

  )
}
export default Banner;