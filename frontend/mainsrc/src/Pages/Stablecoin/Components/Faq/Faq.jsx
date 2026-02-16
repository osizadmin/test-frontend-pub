
import FaqList from '../FaqList/FaqList';

const Faq = () => {


    return (
        <div className="hmFaq secSpc" id="faq">
            <div className="container">
                <div className="secHd rdMpHd text-center">
                    <h2 style={{ color: '#ffc107' }}>Freqeuntly Asked Question</h2>
                </div>
                <div className="hmFaqBd">
                    <FaqList />
                </div>
            </div>
        </div>
    );
}

export default Faq;