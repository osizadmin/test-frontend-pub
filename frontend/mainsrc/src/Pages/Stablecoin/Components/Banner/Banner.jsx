import BnrStyle from "./Banner.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Banner = (props) => {
  useEffect(() => {
    AOS.init({
      disable: 'mobile'
    });
  }, []);
  return (
    <section className={BnrStyle.Banner_Wrapper} data-aos="fade-down" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="100">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <h1 className={BnrStyle.gradTxt}>Gold Pegged Crypto Stablecoin</h1>
            <p className={BnrStyle.brnCnt}>Step into a new era of digital gold — delivering stable value and lasting trust, powered by real gold.</p>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
