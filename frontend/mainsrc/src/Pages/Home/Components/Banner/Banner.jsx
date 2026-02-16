import { PriceSkeleton } from "../../../../Loader/skeleton";
import BnrStyle from "./Banner.module.scss";
import PropTypes from 'prop-types';

const Banner = ({ formattedPrice, getHomeData }) => {
  console.log("🚀 ~ Banner ~ formattedPrice:", formattedPrice)

  const rawContent = getHomeData?.data?.Home[5]?.content || '';
  const cleanedContent = rawContent.replace(/<\/?p[^>]*>/g, '');
  return (
    <section className={BnrStyle.Banner_Wrapper} id="banner">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <p className={BnrStyle.brnCnt} >{getHomeData?.data?.Home[5]?.heading || 'Gold-Backed Crypto Stablecoin'}</p>
            {cleanedContent ?
              <h1 className={BnrStyle.gradTxt} dangerouslySetInnerHTML={{ __html: cleanedContent }} /> :
              <h1 className={BnrStyle.gradTxt}>SWAG GOLD</h1>
            }
            <div
              className={`${BnrStyle.tknmsConLn} ${BnrStyle.v1} tknmsConLn v1 mt-5 pt-lg-5`}
            >
              <div className={`${BnrStyle.tknmsCon} tknmsCon`}>
                {formattedPrice > 0 ? <p>1 SWAGG = ${formattedPrice}</p> : <PriceSkeleton />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Banner.propTypes = {
  formattedPrice: PropTypes.node,
  getHomeData: PropTypes.node,
};

export default Banner;
