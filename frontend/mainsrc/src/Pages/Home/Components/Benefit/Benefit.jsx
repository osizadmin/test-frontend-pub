import React from "react";
import BeneStyle from "./benefits.module.scss";
import benefit from './images/benefits.webp'
import PropTypes from 'prop-types';

const Banner = ({ getHomeData }) => {


    return (
        <section className={BeneStyle.BeneSec} >
            <div className="container">
                <div className={`${BeneStyle.Banner_Inr} row align-items-center`}>
                    <div className={`col-lg-12`}>
                        <h2 className={`${BeneStyle.gradTxt} text-center`}>{getHomeData?.data?.Benefit[0]?.heading}</h2>
                    </div>
                </div>
                <div className={`${BeneStyle.Banner_Inr} row`}>
                    <div className="col-lg-8">
                        {getHomeData?.data?.Benefits?.map((item, index) => (
                            <React.Fragment key={index || item.id}>
                                <div className={BeneStyle.secOut}>
                                    <div className={BeneStyle.secNum}>0{index + 1}</div>
                                    <div className={BeneStyle.secCont}>
                                        <h3 className={BeneStyle.secTit}>{item.heading}</h3>
                                        {item.description && (
                                            <p className={BeneStyle.secP}>{item.description}</p>
                                        )}
                                        {item.content && (
                                            <p
                                                className={BeneStyle.secP}
                                                dangerouslySetInnerHTML={{
                                                    __html: item.content.replace(/<\/?p[^>]*>/g, ''),
                                                }}
                                            />
                                        )}
                                    </div>
                                </div>
                                {index !== getHomeData?.data?.Benefits.length - 1 && (
                                    <div className={BeneStyle.secLine}></div>
                                )}
                            </React.Fragment>
                        ))}

                    </div>
                    <div className={`${BeneStyle.posDiv} col-lg-4`}>
                        <img src={benefit} className='img-fluid' alt="" title="" loading="lazy" width={762} height={645} />
                    </div>
                </div>
            </div>
        </section>
    );
}
Banner.propTypes = {
    getHomeData: PropTypes.node,
};
export default Banner;











