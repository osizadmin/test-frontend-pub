
import WtStyle from "./what.module.scss";
import what from './images/what.webp'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const What = (props) => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);
    return (
        <section className={WtStyle.WtSec} data-aos="fade-left" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="200">
            <div className="container">
                <div className="row align-items-center">
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>How Do Gold-Pegged Stablecoins Work?</h2>
                        <p className={WtStyle.WtSecCnt}>Gold-Pegged stablecoins link a digital token's worth to physical gold. For instance, a token could match one gram or ounce of gold. The company that issues the token keeps that amount of gold in checked, secure storage to support each token available.</p>
                        <p className={WtStyle.WtSecCnt}>These tokens are made and handled on the blockchain, which allows quick, clear, and safe deals. When you buy a gold-Pegged stablecoin, you're buying digital proof that you own a specific amount of gold.</p>
                        <p className={WtStyle.WtSecCnt}>Some platforms let users trade their tokens for physical gold or regular money. This setup keeps each token close to gold's market price, giving the digital asset stability and building confidence.</p>
                    </div>
                    <div className={`col-lg-6`}>
                        <img src={what} className='img-fluid' alt="How Do Gold-Pegged" title="Stablecoins Work?" loading="lazy" width={646} height={336} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default What;











