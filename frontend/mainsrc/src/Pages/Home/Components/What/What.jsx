
import WtStyle from "./what.module.scss";
import what from './images/what.webp'
import PropTypes from 'prop-types';

const What = ({getHomeData}) => {

    const rawContent = getHomeData?.data?.Home[1]?.content || '';
    const cleanedContent = rawContent.replace(/<\/?p[^>]*>/g, '');

    return (
        <section className={WtStyle.WtSec}>
            <div className="container">
                <div className="row align-items-center">
                    <div className={`col-lg-6`}>
                        <img src={what} className='img-fluid' alt="What is Swag Gold?" title="What is Swag Gold?" loading="lazy" width={646} height={336} />
                    </div>
                    <div className={`col-lg-6 order-lg-0 order-first`}>
                        <h2 className={WtStyle.gradTxt}>{getHomeData?.data?.Home[1]?.heading}</h2>
                        <p className={WtStyle.WtSecCnt} dangerouslySetInnerHTML={{ __html: cleanedContent }} />
                    </div>
                </div>
            </div>
        </section>
    );
}
What.propTypes = {
    getHomeData: PropTypes.node,
};
export default What;











