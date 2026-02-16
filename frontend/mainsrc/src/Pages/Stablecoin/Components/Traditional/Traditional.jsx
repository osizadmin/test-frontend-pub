import BnrStyle from "./Banner.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Traditional = (props) => {
  useEffect(() => {
    AOS.init({
      disable: 'mobile'
    });
  }, []);
  return (
    <section className={BnrStyle.Banner_Wrapper} data-aos="fade-down" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="100">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <h2 className={BnrStyle.gradTxt}>Gold-Pegged Stablecoins vs Traditional Stablecoins</h2>
            <p className={BnrStyle.brnCnt}>Both gold-pegged and fiat-backed stablecoins are designed to keep prices stable, but they do it in very different ways.</p>
            <p className={BnrStyle.brnCnt}>A gold-backed digital currency (or blockchain gold stablecoin) is connected directly to the value of gold, making it naturally resistant to inflation and economic ups and downs. Regular audits ensure that real gold reserves are in place, and holders can usually redeem their coins for physical gold or cash. In short, it takes the timeless trust of gold and brings it into the digital age.</p>
            <p className={BnrStyle.brnCnt}>Fiat-backed stablecoins, like USDT or USDC, are tied to traditional government currencies such as the U.S. Dollar or Euro. They do provide stability in the short run, but since they’re influenced by government monetary policies and inflation, their value can decline over time.</p>
            <p className={BnrStyle.brnCnt}>For people who want lasting security, decentralized gold tokens and physical gold tokenization offer a stronger alternative—combining gold’s reliability with the speed and accessibility of blockchain technology.</p>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Traditional;
