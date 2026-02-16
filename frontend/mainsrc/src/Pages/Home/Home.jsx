
import Banner from './Components/Banner/Banner';
import What from './Components/What/What';
import Feature from './Components/Feature/Feature';
import Benefit from './Components/Benefit/Benefit';
import Usecase from './Components/Usecase/Usecase';
import Tokenomics from './Components/Tokenomics/Tokenomics';
import HowSec from './Components/HowSec/HowSec';
import BuySec from './Components/BuySec/BuySec';
import Roadmap from './Components/Roadmap/Roadmap';
import Footer from '../../Components/Footer/Footer';
import { useGetGoldPrice, useGetRoadmap, useHomeContents, useTokenDetails } from './api/HomeContApi';
import Faq from './Components/Faq/Faq';

const HomeNew = () => {

  const { data: getSwagGold } = useGetGoldPrice();
  const { data: getHomeData } = useHomeContents()
  const { data: getToken } = useTokenDetails();
  const { data: getRoadmap } = useGetRoadmap()

  const price = parseFloat(getSwagGold?.data[0]?.USDTPrice);
  const formattedPrice = isNaN(price) ? "0.00" : price.toFixed(6);

  return (
    <div>
      <Banner formattedPrice={formattedPrice} getHomeData={getHomeData} />
      <What getHomeData={getHomeData} />
      <Feature getHomeData={getHomeData} />
      <Benefit getHomeData={getHomeData} />
      <Usecase getHomeData={getHomeData} />
      <Tokenomics getToken={getToken} getHomeData={getHomeData} />
      <Roadmap getHomeData={getHomeData} getRoadmap={getRoadmap} />
      <HowSec getHomeData={getHomeData} />
      <BuySec />
      <Faq getHomeData={getHomeData} />
      <Footer />
    </div>

  )
}
export default HomeNew;