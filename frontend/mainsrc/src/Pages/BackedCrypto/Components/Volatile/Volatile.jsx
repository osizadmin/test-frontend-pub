import { useEffect } from "react";
import FeatStyle from "./volatile.module.scss";
import feat1 from './images/icon1.svg';
import feat2 from './images/icon2.svg';
import feat3 from './images/icon3.svg';
import feat4 from './images/icon4.svg';
import feat5 from './images/icon5.svg';

import AOS from "aos";
import "aos/dist/aos.css";

const Volatile = () => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);

    const aboutList = [
        {
            heading: "Stability Against Volatility",
            content: "Gold-backed stablecoins can help lower the risk that comes with crypto's price ups and downs. Each coin has real value because it's tied to gold. This steadiness makes them a safer choice for both traders and investors.",
            image: feat1
        },
        {
            heading: "Tangible Asset Backing",
            content: "Instead of being backed by regular money, these coins are backed by gold, which everyone values. This backing builds trust. Coin holders know they own a digital asset that represents real wealth.",
            image: feat2
        },

        {
            heading: "Hedge Against Inflation",
            content: "Gold has always helped protect against inflation. By linking crypto to gold, users can keep their purchasing power even when the economy is bad. This benefit helps the coin hold its value over time.",
            image: feat3
        },
        {
            heading: "Global Accessibility",
            content: "Gold-backed stablecoins make trading and moving gold around the world simpler. Users don't have to worry about storing or moving physical gold. The digital form means fast, easy access from anywhere.",
            image: feat4
        },
        {
            heading: "Transparency and Security",
            content: "Blockchain makes sure every transaction is clear, easy to follow, and secure. Regular checks of the gold reserves keep trust in the system strong. This makes these coins reliable for big institutions and regular users.",
            image: feat5
        }
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Benefits of Gold-Backed Crypto Stablecoins</h2>
                        </div>
                        <div className="row justify-content-center">
                            {aboutList.map((lst, i) => {
                                return (
                                    <div className="col-lg-4" key={lst.id || i.id}>
                                        <div className={FeatStyle.featLst}>
                                            <img src={lst.image} alt={lst.heading} title={lst.heading} loading="lazy" width={45} height={45} />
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

export default Volatile;
