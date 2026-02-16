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
            <h1 className={BnrStyle.gradTxt}>Gold-Backed Crypto Stablecoin</h1>
            <p className={BnrStyle.brnCnt}>SWAG GOLD provides a solution to digital asset swings as a gold backed crypto stablecoin: each token has physical gold backing, verified by audits. It uses blockchain for secure, transparent, and global access. Use SWAG GOLD for trading, payments, or long-term wealth storage—bringing the stability of gold to today’s digital finance.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
