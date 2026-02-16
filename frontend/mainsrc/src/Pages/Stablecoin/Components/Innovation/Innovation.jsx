
import WtStyle from "./what.module.scss";
import img from './images/img.webp'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Innovation = (props) => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);
    return (
        <section className={WtStyle.WtSec} data-aos="fade-left" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="200">
            <div className="container">
                <div className="row align-items-center">
                    <div className={`col-lg-5`}>
                        <img src={img} className='img-fluid' alt="How Do Gold-Pegged" title="Stablecoins Work?" loading="lazy" width={646} height={336} />
                    </div>
                    <div className={`col-lg-7 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>SWAGGold: Where Stability Meets Innovation</h2>
                        <p className={WtStyle.WtSecCnt}>SWAGGold is changing how we see gold in today's digital world. It's a crypto stablecoin linked to the value of gold, giving you the benefits of both real gold and blockchain tech. With worries about inflation, market swings, and the rise of digital money, SWAGGold is a dependable and secure option compared to regular money.</p>
                        <p className={WtStyle.WtSecCnt}>You can use SWAGGold to protect your assets, send money across borders, or include it in Defi systems. It's a solid solution that fits with the increasing need for transparency and security. If you're an investor or institution wanting a digital asset supported by real value, SWAGGold, Gold pegged Crypto Stablecoin, is a reliable link between gold and crypto.</p>
                       <a
                            href="https://icoswagcoin.osizdemos.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn CmnBtn Btn145-45"
                        >
                            Invest
                        </a>
                    </div>
                    
                </div>
            </div>
        </section>
    );
}

export default Innovation;











