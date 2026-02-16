
import WtStyle from "./overview.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Meets = (props) => {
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
                        <div className={`col-lg-12 order-lg-0 order-first`}>
                           
                            <h2 className={WtStyle.gradTxt}>SWAGGOLD: Where Stability Meets Innovation</h2>
                            <p className={WtStyle.WtSecCnt}>SWAGGOLD is introducing a gold-backed crypto stablecoin. It gives you the stability of gold with the tech of blockchain. Every token has physical gold backing it, so it holds its value and protects against inflation and market swings.</p>
                            <p className={WtStyle.WtSecCnt}>Blockchain tech makes transactions clear, traceable, and open. It also makes them faster, safer, and cheaper. SWAGGOLD is bringing together a store of value and digital assets, offering a stable currency for investors, traders, and businesses. It secures value and grows chances in finance and decentralized systems.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Meets;











