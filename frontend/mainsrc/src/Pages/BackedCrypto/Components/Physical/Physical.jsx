
import WtStyle from "./what.module.scss";
import what from './images/img.webp'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Physical = (props) => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);
    return (
        <section className={WtStyle.WtSec} data-aos="fade-left" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="200">
            <div className="container">
                <div className="row align-items-center">
                    <div className={`col-lg-6`}>
                        <img src={what} className='img-fluid' alt="SWAGGOLD: Bridging Physical Gold and Crypto Stablecoins" title="SWAGGOLD: Bridging Physical Gold and Crypto Stablecoins" loading="lazy" width={650} height={589.37} />
                    </div>
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>SWAGGOLD: Bridging Physical Gold and Crypto Stablecoins</h2>
                        <p className={WtStyle.WtSecCnt}>SWAGGOLD offers a fresh take on stable digital assets, where each token is tied to physical gold. This tie-in gives it inherent value, making it resistant to inflation and market swings. It brings gold’s history as a safe asset to the blockchain world.</p>
                        <p className={WtStyle.WtSecCnt}>Unlike stablecoins backed by regular currencies, SWAGGOLD has a stronger, clearer base. Routine audits confirm that each token has real gold backing it up. This builds trust for traders, investors, and organizations wanting security that lasts.</p>
                        <p className={WtStyle.WtSecCnt}>Plus, SWAGGOLD works with quick, global, and cheap transactions. It can be used for trading, payments, and DeFi, mixing gold’s reliability with blockchain's speed. This mix makes SWAGGOLD an asset ready for the future. It works for both daily use and keeping wealth safe over time.</p>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Physical;











