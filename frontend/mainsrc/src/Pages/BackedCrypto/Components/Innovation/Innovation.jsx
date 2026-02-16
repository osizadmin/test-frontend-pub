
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
                    <div className={`col-lg-6`}>
                        <img src={img} className='img-fluid' alt="Why Choose SWAG Gold for Gold Backed Crypto Stablecoin?" title="Why Choose SWAG Gold for Gold Backed Crypto Stablecoin?" loading="lazy" width={630} height={639} />
                    </div>
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>Why Choose SWAG Gold for Gold Backed Crypto Stablecoin?</h2>
                        <p className={WtStyle.WtSecCnt}>With SWAG Gold, you get a stablecoin supported by real gold using blockchain tech. Unlike regular stablecoins that can lose value because of inflation, SWAG Gold keeps its worth thanks to actual gold reserves. Each token has clear backing and gets often checked, so you know it's safe and reliable. You also get all the good things about digital money – quick payments, use anywhere in the world, and simple to use with trading, payments, and DeFi systems. SWAG Gold mixes old-school money with new finance, making it a solid pick for anyone wanting something secure and innovative.</p>
                       
                    </div>
                    
                </div>
            </div>
        </section>
    );
}

export default Innovation;











