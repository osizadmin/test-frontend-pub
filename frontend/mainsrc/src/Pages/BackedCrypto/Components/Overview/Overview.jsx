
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
                        <div className={`col-lg-6`}>
                            <img src={img} className='img-fluid' alt="What Is a Gold-Backed Crypto Stablecoin?" title="What Is a Gold-Backed Crypto Stablecoin?" loading="lazy" width={650} height={524} />
                        </div>
                        <div className={`col-lg-6 order-lg-0 order-first`}>
                           
                            <h2 className={WtStyle.gradTxt}>What Is a Gold-Backed Crypto Stablecoin?</h2>
                            <p className={WtStyle.WtSecCnt}>Gold-backed stablecoins are digital tokens that represent physical gold's worth. For example, a token could equal a gram or ounce of gold. The company keeps enough gold in vaults to ensure each coin is worth the stated value. People can own smaller, blockchain-based gold shares without dealing with the physical metal.</p>
                            <p className={WtStyle.WtSecCnt}>These assets are part of a bigger trend of combining regular investments with new blockchain tech. The result? A steady and reliable type of digital money.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Overview;











