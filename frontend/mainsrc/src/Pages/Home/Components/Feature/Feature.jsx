import { useState } from "react";
import FeatStyle from "./feature.module.scss";
import PropTypes from 'prop-types';


const Banner = ({ getHomeData }) => {

    const [selectabout, setSelectabout] = useState(null);

    const selected = selectabout || (getHomeData?.data?.About?.length > 0 ? getHomeData.data.About[0] : null);


    return (
        <section className={FeatStyle.FeatSec}>
            <div className="LightBg">
                <div className="WhtWeDoSec secSpc">
                    <div className="container">
                        <div className="secHd text-center">
                            <h2 className={FeatStyle.gradTxt}>Features of Swag Gold</h2>
                        </div>
                        <div className="wwdCont">
                            <div className="row wwdR">
                                {/* Active Block */}
                                {selected && (
                                    <div className="wwdC active">
                                        <div className="wwdcon">
                                            <div className="wwdTp">
                                                <div className="wwdTpLt">
                                                    <div className="wwdIc">
                                                        <img
                                                            src={selected.image}
                                                            alt={selected.heading}
                                                            title={selected.heading}
                                                            loading="lazy"
                                                            width={118}
                                                            height={118}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="wwdTpRt">
                                                    <div className="wwdTx">{selected.heading}</div>
                                                    <div
                                                        className="wwdPr"
                                                        dangerouslySetInnerHTML={{ __html: selected.content }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="wwdBm">
                                                <div className="wwdTx">{selected.heading}</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Other Options */}
                                {getHomeData?.data?.About?.filter(item => item.heading !== selected.heading)
                                    .map((about, index) => (
                                        <button
                                            type="button"
                                            className="wwdC EpySty"
                                            key={index || about.id}
                                            onClick={() => {
                                                const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
                                                if (!isMobile) {
                                                    setSelectabout(about);
                                                }
                                            }}
                                            style={{ cursor: "pointer" }}
                                        >
                                            <div className="wwdcon">
                                                <div className="wwdTp">
                                                    <div className="wwdTpLt">
                                                        <div className="wwdIc">
                                                            <img src={about.image} alt={about.heading} title={about.heading} loading="lazy" width={118} height={118} />
                                                        </div>
                                                    </div>
                                                    <div className="wwdTpRt">
                                                        <div className="wwdTx">{about.heading}</div>
                                                        <div className="wwdPr" dangerouslySetInnerHTML={{ __html: about.content }} />
                                                    </div>
                                                </div>
                                                <div className="wwdBm">
                                                    <div className="wwdTx">{about.heading}</div>
                                                </div>
                                            </div>
                                        </button>
                                    ))}

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
Banner.propTypes = {
    getHomeData: PropTypes.node,
};
export default Banner;
