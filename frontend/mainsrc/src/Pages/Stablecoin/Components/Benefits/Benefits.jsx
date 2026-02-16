import { useEffect } from "react";
import FeatStyle from "./benifits.module.scss";
import AOS from "aos";
import "aos/dist/aos.css";

const Benefits = () => {
    useEffect(() => {
        AOS.init({
            disable: 'mobile'
        });
    }, []);

    const aboutList = [
        {
            heading: "Inflation Resistance",
            content: "By basing its value on gold, the stablecoin reduces the risk of fiat devaluation and delivers long-term stability in purchasing power under conditions of economic uncertainty.",
        },
        {
            heading: "Market Stability",
            content: "Pegged to a physical asset, it minimizes the price volatility common to conventional cryptocurrencies, providing a stable valuation for traders and long-term investors alike.",
        },

        {
            heading: "Regulatory Alignment",
            content: "Initiated to meet Global financial standards, it incorporates systems for AML, KYC, and cross-border requirements, ensuring transparent and legal digital asset utilization.",
        },
        {
            heading: "Transparent Verification",
            content: "Independent auditing procedures with public on-chain proof-of-reserve processes ensure investors' accountability and trustworthy collateralization.",
        },
        {
            heading: "Secured Asset Protection",
            content: "All tokens are secured by insured vault holdings and lawfully guarded gold reserves, enhancing trust by way of asset-backed security structures.",
        },
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="LightBg">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Benefits of Gold Pegged Crypto Stablecoin</h2>
                        </div>
                        <div className="row">
                            {aboutList.map((lst, i) => {
                                return (
                                    <div className="col-lg-4" key={lst.id || i.id}>
                                        <div className={FeatStyle.featLst}>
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

export default Benefits;
