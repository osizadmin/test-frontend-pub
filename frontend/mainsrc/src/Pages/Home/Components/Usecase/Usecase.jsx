import UsecaseStyle from "./usecase.module.scss";
import usecase_center_logo from './images/usecase_center_logo.png'
import PropTypes from 'prop-types';
import security from './images/Asset-Backed Security.svg'
import defi from './images/DeFi Applications.svg'
import portfolio from './images/Diversified Portfolios.svg'
import global from './images/Global Payments.svg'
import merchant from './images/Merchant Transactions.svg'

const UseCases = ({ getHomeData }) => {

  console.log(getHomeData?.data?.Usecases[3].heading)

  return (
    <section className={UsecaseStyle.useCasesSection}>
      <div className="container">
        <div className={UsecaseStyle.sectionHeader}>
          <h2 className={UsecaseStyle.gradTxt}>{getHomeData?.data?.Cases[0]?.heading}</h2>
        </div>
        <div className={UsecaseStyle.useCasesGrid}>
          <div className={UsecaseStyle.useCaseCard}>
            <img loading="lazy" title={getHomeData?.data?.Usecases[4].heading} width={118} height={118} src={global} alt={getHomeData?.data?.Usecases[4].heading} />
            <h3>{getHomeData?.data?.Usecases[4].heading}</h3>

            {getHomeData?.data?.Usecases[4]?.content && (
              <p dangerouslySetInnerHTML={{
                __html: getHomeData?.data?.Usecases[4]?.content.replace(/<\/?p[^>]*>/g, ''),
              }}
              />
            )}
          </div>

          <div className={`${UsecaseStyle.useCaseCard} ${UsecaseStyle.mtSec}`}>
            <img loading="lazy" title={getHomeData?.data?.Usecases[0].heading} width={118} height={118} src={merchant} alt={getHomeData?.data?.Usecases[0].heading} />
            <h3>{getHomeData?.data?.Usecases[0].heading}</h3>
            {getHomeData?.data?.Usecases[0]?.content && (
              <p dangerouslySetInnerHTML={{
                __html: getHomeData?.data?.Usecases[0]?.content.replace(/<\/?p[^>]*>/g, ''),
              }}
              />
            )}
          </div>

          <div className={UsecaseStyle.useCaseCard}>
            <img loading="lazy" title={getHomeData?.data?.Usecases[1].heading} width={118} height={118} src={portfolio} alt={getHomeData?.data?.Usecases[1].heading} />

            <h3>{getHomeData?.data?.Usecases[1].heading}</h3>
            {getHomeData?.data?.Usecases[1]?.content && (
              <p dangerouslySetInnerHTML={{
                __html: getHomeData?.data?.Usecases[1]?.content.replace(/<\/?p[^>]*>/g, ''),
              }}
              />
            )}
          </div>

          <div className={UsecaseStyle.useCaseCard}>
            <img loading="lazy" title={getHomeData?.data?.Usecases[3].heading} width={118} height={118} src={defi} alt={getHomeData?.data?.Usecases[3].heading} />

            <h3>{getHomeData?.data?.Usecases[3].heading}</h3>
            {getHomeData?.data?.Usecases[3]?.content && (
              <p dangerouslySetInnerHTML={{
                __html: getHomeData?.data?.Usecases[3]?.content.replace(/<\/?p[^>]*>/g, ''),
              }}
              />
            )}
          </div>

          {/* Center logo as absolute overlay */}
          <div className={UsecaseStyle.useCaseLogoWrapper}>
            <div className={UsecaseStyle.useCaseLogo}>
              <img loading="lazy" title="Use Cases for Swag Gold Coin" width={707.13} height={502.6} src={usecase_center_logo} alt="Use Cases for Swag Gold Coin" className="img-fluid" />
            </div>
          </div>

          <div className={UsecaseStyle.useCaseCard}>
            <img loading="lazy" title={getHomeData?.data?.Usecases[2].heading} width={118} height={118} src={security} alt={getHomeData?.data?.Usecases[2].heading} />
            <h3>{getHomeData?.data?.Usecases[2].heading}</h3>

            {getHomeData?.data?.Usecases[2]?.content && (
              <p dangerouslySetInnerHTML={{
                __html: getHomeData?.data?.Usecases[2]?.content.replace(/<\/?p[^>]*>/g, ''),
              }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
UseCases.propTypes = {
    getHomeData: PropTypes.node,
};
export default UseCases;











