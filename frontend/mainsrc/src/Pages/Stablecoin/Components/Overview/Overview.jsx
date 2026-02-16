
import WtStyle from "./overview.module.scss";
import img from './images/img.webp'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Overview = (props) => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);
    return (
        <section className={WtStyle.WtSec} data-aos="fade-left" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="200">
            <div className="container">
                <div className={WtStyle.WtSecBg}>
                    <div className="row align-items-center">
                        <div className={`col-lg-5`}>
                            <img src={img} className='img-fluid' alt="Overview" title="Overview" loading="lazy" width={506} height={373.62} />
                        </div>
                        <div className={`col-lg-7 order-lg-0 order-first`}>
                            <h2 className={WtStyle.gradTxt}>What is Gold-Pegged Crypto Stablecoin?</h2>
                            <p className={WtStyle.WtSecCnt}>A gold-pegged crypto stablecoin is a digital asset tied to the value of gold, providing greater stability compared to other cryptocurrencies. Built on blockchain, it delivers secure, transparent, and efficient transactions anchored by a trusted resource. Unlike coins such as USDT or USDC that follow fiat currencies like the US dollar, a gold-pegged stablecoin gains its strength from real gold, blending enduring value with modern blockchain innovation.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Overview;











