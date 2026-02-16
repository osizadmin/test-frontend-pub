import HowsecStyle from "./buysec.module.scss";
import { useGetGoldPrice } from "../../api/HomeContApi";

const HowSec = () => {
    

    const { data: getSwagGold } = useGetGoldPrice();

    const price = parseFloat(getSwagGold?.data[0]?.USDTPrice);
    const formattedPrice = isNaN(price) ? "0.00" : price.toFixed(6);
    return (
        <section className={HowsecStyle.BuySec} >
            <div className="container">

                <div className={HowsecStyle.Buy_Inr}>

                    <div className="row">
                        <div className={`col-lg-8`}>
                            <p className={HowsecStyle.secTit}>Buy <span className={HowsecStyle.clr1}>Swag Gold</span> today and secure your future with <span className={HowsecStyle.clr2}>Digital Gold.</span></p>
                            <div className={`${HowsecStyle.tknmsConLn} ${HowsecStyle.v1} tknmsConLn v1`}>
                                <div className={`${HowsecStyle.tknmsCon} tknmsCon`}>
                                    <p>1 SWAGG = ${formattedPrice}</p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default HowSec;











