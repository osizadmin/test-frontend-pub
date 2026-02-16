import { useEffect } from "react";
import FeatStyle from "./feature.module.scss";
import feat1 from './images/icon1.svg';
import feat2 from './images/icon2.svg';
import feat3 from './images/icon3.svg';
import feat4 from './images/icon4.svg';
import feat5 from './images/icon5.svg';
import AOS from "aos";
import "aos/dist/aos.css";

const Relevance = () => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);

    const aboutList = [
        {
            heading: "Inflation Shield",
            content: "Gold-backed stablecoins tend to hold their value even when the economy isn't doing great. They can be a good way to protect your wealth.",
            image: feat1
        },
        {
            heading: "Audit Assurance",
            content: "Regular audits confirm that each coin is backed by real gold. This gives investors assurance that the asset is real.",
            image: feat2
        },

        {
            heading: "Global Mobility",
            content: "These coins allow for quick international transfers, a plus if you want to bypass the hassle of moving gold. This makes doing business across borders quicker and safer.",
            image: feat3
        },
        {
            heading: "Financial Flexibility",
            content: "You can use these coins to pay, lend, and do more. This makes them a stable and easy option in today's money scene.",
            image: feat4
        },
        {
            heading: "Future-Ready Asset",
            content: "Gold-backed stablecoins combine the stability of gold with tech. They bring a classic asset into the digital age and are ready to be a key part of global finance as more assets become digital.",
            image: feat5
        }
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="WhtWeDoSec secSpc">
                <div className="container">
                    <div className="secHd text-center">
                        <h2 className={FeatStyle.gradTxt}>Why Now? The Market Relevance of Gold-Backed Crypto</h2>
                    </div>
                    <div className="row justify-content-center">
                        {aboutList.map((lst, i) => {
                            return (
                                <div className="col-lg-4" key={lst.id || i.id}>
                                    <div className={FeatStyle.featLst}>
                                        <img src={lst.image} alt={lst.heading} title={lst.heading} loading="lazy" width={80} height={100} />
                                        <h3 className={FeatStyle.featLstTlt}>{lst.heading}</h3>
                                        <div className={FeatStyle.featLstCnt} dangerouslySetInnerHTML={{ __html: lst.content }} />
                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Relevance;
