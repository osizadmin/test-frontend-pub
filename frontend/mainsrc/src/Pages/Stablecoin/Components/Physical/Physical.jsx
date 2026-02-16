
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
                        <img src={what} className='img-fluid' alt="SWAGGOLD: Bridging PhysicalGold and Crypto  Stablecoins" title="SWAGGOLD: Bridging PhysicalGold and Crypto  Stablecoins" loading="lazy" width={650} height={736.77} />
                    </div>
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>SWAGGOLD: Bridging Physical Gold and Crypto  Stablecoins</h2>
                        <p className={WtStyle.WtSecCnt}>SWAGGOLD is a stablecoin, with its value linked to gold, offering a digital version of real gold. Every SWAGGOLD token has the backing of a specific amount of physical gold, kept safe in checked vaults, so you can see it is legit. By connecting its worth directly to gold, SWAGGOLD gives you a steady digital option that avoids the up-and-down changes common with cryptocurrencies.</p>
                        <p className={WtStyle.WtSecCnt}>SWAGGOLD excels at gold ownership, and it is now convenient and within reach in today's digital world. Instead of worrying about keeping actual gold safe or needing tons of money to start, SWAGGOLD users can quickly trade Gold-Pegged tokens using blockchain tech.</p>
                        <p className={WtStyle.WtSecCnt}>TThat makes SWAGGOLD a great modern way to keep value, but also an asset for payments to other countries, trading, and involvement in new finance systems. By mixing the old-school power of gold with the quickness of digital finance, SWAGGOLD connects old money methods with new financial technologies. For those wanting security and clarity in one digital asset, it is a great choice.</p>
                        <a
                            href="https://t.me/+6X9P0l0Hs3tkMGJl"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn CmnBtn Btn145-45"
                        >
                            Telegram
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Physical;











