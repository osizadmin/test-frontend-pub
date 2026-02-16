import { useEffect } from "react";
import FeatStyle from "./feature.module.scss";
import feat1 from './images/icon1.svg';
import feat2 from './images/icon2.svg';
import feat3 from './images/icon3.svg';
import feat4 from './images/icon4.svg';
import feat5 from './images/icon5.svg';
import feat6 from './images/icon6.svg';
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
            heading: "Wealth Preservation",
            content: "When regular money loses value, consider commodity-backed stablecoins like gold-pegged crypto to protect your wealth. Gold has always been a reliable store of value, and these coins combine that security with the convenience of online transactions.",
            image: feat1
        },
        {
            heading: "Cross-Border Payments",
            content: "Send money across countries faster and cheaper than banks. With a precious metal pegged crypto, you avoid delays and high fees, while enjoying stable value without the volatility seen in other digital currencies.",
            image: feat2
        },

        {
            heading: "Decentralized Finance (DeFi)",
            content: "In DeFi, asset-backed cryptocurrency plays a vital role as trusted collateral. Gold-pegged stablecoins reduce risks in borrowing, lending, or yield generation. Their gold backing attracts users who prefer low-risk, dependable options.",
            image: feat3
        },
        {
            heading: "Digital Gold Investment",
            content: "Through tokenized gold assets, investors can digitally own fractions of physical gold without the hassle of storage or transport. Buying, selling, or holding these tokens is as seamless as managing any other digital asset, simplifying gold investments for modern investors.",
            image: feat4
        },
        {
            heading: "Asset-Backed NFTs",
            content: "By combining NFTs with asset-backed cryptocurrency, users gain unique ownership tied to real-world value. These structures connect an NFT to a specific portion of gold, making digital collectibles more valuable and secure.",
            image: feat5
        },
        {
            heading: "Treasury Management for Enterprises",
            content: "Enterprises can strengthen their reserves using commodity-backed stablecoins. These tokens provide value stability and liquidity, helping businesses safeguard treasury funds against inflation and currency fluctuations.",
            image: feat6
        },
    ];


    return (
        <section className={FeatStyle.FeatSec} data-aos="fade-up" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
            <div className="LightBg">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Use Cases of Gold-Pegged Crypto Stablecoin</h2>
                        </div>
                        <div className="row">
                            {aboutList.map((lst, i) => {
                                return (
                                    <div className="col-lg-4" key={lst.id || i.id}>
                                        <div className={FeatStyle.featLst}>
                                            <img src={lst.image} alt={lst.heading} title={lst.heading} loading="lazy" width={118} height={118} />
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
