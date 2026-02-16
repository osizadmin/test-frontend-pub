import TokenomicsStyle from "./tokenomics.module.scss";
import PropTypes from 'prop-types';


const UseCases = ({ getToken, getHomeData }) => {

  const rawContent = getHomeData?.data?.Home[0]?.content || '';
  const cleanedContent = rawContent.replace(/<\/?p[^>]*>/g, '');
  return (
    <section className={TokenomicsStyle.tokenomicsSection}>
      <div className="container">
        <h2 className={`${TokenomicsStyle.title} ${TokenomicsStyle.gradTxt}`}>{getHomeData?.data?.Home[0]?.heading}</h2>
        <div className={`${TokenomicsStyle.tokenDetails} row`}>
          <div className="col-lg-4">
            <div className={TokenomicsStyle.tokenBox}>
              <h3>Token Name</h3>
              <p>{getToken?.data?.tokenName}</p>
            </div>
          </div>
          <div className="col-lg-4">
            <div className={TokenomicsStyle.tokenBox}>
              <h3>Token Ticker</h3>
              <p>{getToken?.data?.tokenSymbol}</p>
            </div>
          </div>
          <div className="col-lg-4">

            <div className={TokenomicsStyle.tokenBox}>
              <h3>Blockchain</h3>
              <p>Ethereum</p>
            </div>
          </div>
          <div className="col-lg-4">

            <div className={TokenomicsStyle.tokenBox}>
              <h3>Total Supply</h3>
              <p>{getToken?.data?.totalSupply} SWAGG</p>
            </div>
          </div>
          <div className="col-lg-4">

            <div className={TokenomicsStyle.tokenBox}>
              <h3>Mintable &amp; Burnable</h3>
              <p>{getToken?.data?.isTokenBurnable}</p>
            </div>
          </div>
          <div className="col-lg-4">

            <div className={TokenomicsStyle.tokenBox}>
              <h3>Decimal</h3>
              <p>18</p>
            </div>
          </div>
        </div>
        <p className={TokenomicsStyle.description} dangerouslySetInnerHTML={{ __html: cleanedContent }} />
      </div>
    </section>
  )
}
UseCases.propTypes = {
    getToken: PropTypes.node,
    getHomeData: PropTypes.node,
};
export default UseCases;











