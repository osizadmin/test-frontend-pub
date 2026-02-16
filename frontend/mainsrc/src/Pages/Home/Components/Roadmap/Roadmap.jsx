import WtStyle from "./roadmap.module.scss";
import PropTypes from 'prop-types';


const Roadmap = ({ getHomeData, getRoadmap }) => {


    const rawContent = getHomeData?.data?.Home[4]?.content || '';
    const cleanedContent = rawContent.replace(/<\/?p[^>]*>/g, '');

    return (
        <section className={WtStyle.WtSec}>
            <div className="container">
                <div className="hmRdMpCn">
                    <div className="secHd rdMpHd text-center">
                        <h2 className={WtStyle.WtSecTlt}>{getHomeData?.data?.Home[4]?.heading}</h2>
                        <p className={WtStyle.WtSecCnt} dangerouslySetInnerHTML={{ __html: cleanedContent }} />
                    </div>
                    <div className="RdMpTbs">
                        {getRoadmap?.data?.map((item, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <div className="row align-items-center mb-5" key={index || item.id}>
                                    {isEven ? (
                                        <>
                                            {/* Content left */}
                                            <div className="col-lg-7">
                                                <div className={`rdMpBx rt`}>
                                                    <div className="rdMpYr">
                                                        <span>{item.title}</span>
                                                    </div>
                                                    <div className="rdMpTx">
                                                        <p>{item.heading}</p>
                                                        <div dangerouslySetInnerHTML={{ __html: item.content }} />
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Image right */}
                                            <div className="col-lg-5">
                                                <img src={item.image} alt="Phase" className="img-fluid" loading="lazy" />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            {/* Image left */}
                                            <div className="col-lg-5">
                                                <img src={item.image} alt="Phase" className="img-fluid" loading="lazy" />
                                            </div>
                                            {/* Content right */}
                                            <div className="col-lg-7">
                                                <div className={`rdMpBx lt`}>
                                                    <div className="rdMpYr">
                                                        <span>{item.title}</span>
                                                    </div>
                                                    <div className="rdMpTx">
                                                        <p>{item.heading}</p>
                                                        <div dangerouslySetInnerHTML={{ __html: item.content }} />
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
Roadmap.propTypes = {
    getHomeData: PropTypes.node,
    getRoadmap: PropTypes.node,
};
export default Roadmap;
