
import WtStyle from "./Whychoose.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Whychoose = (props) => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);
    return (
        <section className={WtStyle.WtSec} data-aos="fade-left" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="200">
            <div className="container">
                <div className="row align-items-center">
                    <div className={`col-lg-12 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>Why Choose SWAG Gold for Gold Pegged Crypto Stablecoin?</h2>
                        <p className={WtStyle.WtSecCnt}>Choosing SWAG Gold means stepping into a smarter financial future. There are numerous gold-backed coins flooding the market, but a Gold pegged crypto stablecoin breaks new ground by uniting timeless gold value with blockchain innovation. Swag Gold provides liquidity, cross-chain compatibility, and blockchain-based, tamper-proof settlements through strong smart contracts. With cryptographic protection, scalable network architecture, and open audits, it eliminates volatility while providing worldwide access. For enterprises and investors alike, Swag Gold is a safe, future-proof digital asset.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Whychoose;











