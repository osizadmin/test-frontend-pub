
import FaqList from "../../../../Components/FaqList/FaqList";
import PropTypes from 'prop-types';

const Faq = ({ getHomeData }) => {


    return (
        <div className="hmFaq secSpc" id="faq">
            <div className="container">
                <div className="secHd rdMpHd text-center">
                    <h2 style={{ color: '#ffc107' }}> Freqeuntly Asked Question</h2>
                </div>
                <div className="secHd text-center hmFaqHd" data-aos="fade-right" data-aos-easing="ease-in-sine" data-aos-duration="600" data-aos-delay="400">
                    <h2 className="pb-2">{getHomeData?.data?.Home[3]?.heading}</h2>
                </div>

                <div className="hmFaqBd">
                    <FaqList />
                </div>
            </div>
        </div>
    );
}
Faq.propTypes = {
    getHomeData: PropTypes.node,
};

export default Faq;