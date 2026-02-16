import { useEffect } from "react";
import FeatStyle from "./volatile.module.scss";
import feat1 from './images/icon1.svg';
import feat2 from './images/icon2.svg';
import feat3 from './images/icon3.svg';
import feat4 from './images/icon4.svg';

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
            heading: "Haven Asset",
            content: "Gold is a go-to investment when economies get rocky, inflation rises, and markets swing. Because it's stable, Gold-Pegged digital cash gives you a safe digital choice when things feel unsure.",
            image: feat1
        },
        {
            heading: "Blockchain Trust Layer",
            content: "Gold-Pegged tokens depend on the blockchain for clear, programmable, and accessible systems. This builds confidence through verifiable reserves and safe transactions everywhere.",
            image: feat2
        },

        {
            heading: "DeFi Integration",
            content: "Gold-Pegged digital money adds real worth to DeFi platforms, acting as a steady alternative to regular currencies. They help with lending, staking, and trading, backed by gold's long-term stability.",
            image: feat3
        },
        {
            heading: "Cross-Border Liquidity",
            content: "Cross-border payments can be easy and cheap with gold-backed crypto, skipping regular bank delays and fees. Because they're stable and trusted everywhere, these assets move easily on the blockchain.",
            image: feat4
        }
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Why Now? Gold-Pegged Crypto in a Volatile Market</h2>
                            <p className={FeatStyle.featLstCnt}>Right now, we're seeing inflation, currencies losing value, and political issues around the world. Because of this, investors want assets that can hold their value outside of traditional money systems.</p>
                        </div>
                        <div className="row">
                            {aboutList.map((lst, i) => {
                                return (
                                    <div className="col-lg-3" key={lst.id || i.id}>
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
