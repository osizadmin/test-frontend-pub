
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
                    <div className={`col-lg-6`}>
                        <img src={what} className='img-fluid' alt="Gold-Backed vs Traditional Stablecoins" title="Gold-Backed vs Traditional Stablecoins" loading="lazy" width={646} height={336} />
                    </div>
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>Gold-Backed vs Traditional Stablecoins</h2>
                        <p className={WtStyle.WtSecCnt}>Gold and fiat-backed stablecoins both aim for crypto market stability, but their strategies differ.</p>
                        <p className={WtStyle.WtSecCnt}>Gold-backed stablecoins are tied to physical gold. This might hedge against inflation and economic issues. Regular audits confirm the gold's there, assuring holders their digital money has asset backing. It blends gold's reliability with blockchain's benefits, making transfers, trades, and spending simple while keeping value secure.</p>
                        <p className={WtStyle.WtSecCnt}>Fiat-backed stablecoins, like USDT or USDC, are tied to currencies like the U.S. dollar. They’re popular for their simplicity and ease of use in trading, which helps fast deals and exchange trading. Their stability depends on traditional finance, which can be affected by inflation and policy changes that reduce buying power. If you value long-term stability, gold-backed stablecoins give gold's security with digital tech.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default What;











