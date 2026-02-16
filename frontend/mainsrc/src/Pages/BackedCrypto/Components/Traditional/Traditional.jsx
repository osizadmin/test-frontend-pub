import BnrStyle from "./Banner.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import what from './images/what.webp'

const Traditional = (props) => {
  useEffect(() => {
    AOS.init({
      disable: 'mobile'
    });
  }, []);
  return (
    <section className={BnrStyle.Banner_Wrapper} data-aos="fade-down" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="100">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h2 className={BnrStyle.gradTxt}>How Do Gold-Backed Stablecoins Work?</h2>
            <p className={BnrStyle.brnCnt}>Gold-backed stablecoins link each digital token to a certain amount of gold stored away, like a gram or ounce. The company in charge guarantees they hold enough gold to support all issued tokens.</p>
            <p className={BnrStyle.brnCnt}>To ensure trust, these companies undergo regular expert audits. These checks verify the gold's presence, accessibility, and match with the circulating tokens. This assures users that their digital money is backed by real gold.</p>
            <p className={BnrStyle.brnCnt}>This system is good because the tokens are easy to redeem and use. Usually, people can exchange their gold-backed stablecoins for physical gold or regular cash, bridging traditional assets with digital finance. These tokens support trading, payments, lending, and other blockchain finance activities. Combining gold's stable value with blockchain's speed, gold-backed stablecoins provide a way to use digital money daily, based on a long-standing asset.</p>
          </div>
          <div className={`col-lg-5`}>
            <img src={what} className='img-fluid' alt="How Do Gold-Backed Stablecoins Work?" title="How Do Gold-Backed Stablecoins Work?" loading="lazy" width={646} height={336} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Traditional;
