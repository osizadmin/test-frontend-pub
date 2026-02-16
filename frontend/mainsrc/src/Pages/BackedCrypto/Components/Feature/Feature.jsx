import { useEffect } from "react";
import FeatStyle from "./feature.module.scss";
import feat1 from './images/icon1.svg';
import feat2 from './images/icon2.svg';
import feat3 from './images/icon3.svg';
import feat4 from './images/icon4.svg';
import feat5 from './images/icon5.svg';
import AOS from "aos";
import "aos/dist/aos.css";

const Banner = () => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);

    const aboutList = [
        {
            heading: "Cross-Border Payments",
            content: "Gold-backed stablecoins let you make global transfers easily, without the usual bank delays and costs. Deals are quicker, cheaper, and know no borders.",
            image: feat1
        },
        {
            heading: "Wealth Preservation",
            content: "Because they're linked to gold, these stablecoins work as a digital store of value. Investors use them to protect their assets from inflation and crazy market swings.",
            image: feat2
        },

        {
            heading: "Trading and Investments",
            content: "Traders love gold-backed stablecoins as a safe place to go when markets get rough. They offer cash and stability across exchanges.",
            image: feat3
        },
        {
            heading: "Hedging Tool",
            content: "Companies use them to protect against changes in currency values. Gold’s stability balances out the risks of fiat money losing value. Good for handling risk in global finance.",
            image: feat4
        },
        {
            heading: "Tokenized Asset Ecosystem",
            content: "Gold-backed stablecoins are big in tokenized economies. They fit into DeFi platforms, lending setups, and smart contracts. This makes them more useful than just a digital currency.",
            image: feat5
        }
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="LightBg">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Use Cases of Gold-Backed Stablecoins</h2>
                        </div>
                        <div className="row justify-content-center">
                            {aboutList.map((lst, i) => {
                                return (
                                    <div className="col-lg-4" key={lst.id || i.id}>
                                        <div className={FeatStyle.featLst}>
                                            <img src={lst.image} alt={lst.heading} title={lst.heading} loading="lazy" width={50} height={50} />
                                            <h3 className={FeatStyle.featLstTlt}>{lst.heading}</h3>
                                            <div className={FeatStyle.featLstCnt} dangerouslySetInnerHTML={{ __html: lst.content }} />
                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
