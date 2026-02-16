import { Link, Navigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import undermaintain from "../../assets/images/under-maintenance.png";
import { useFetchSiteSettings } from "../../Components/Footer/api/footer";

const UnderMaintenance = () => {
    const { data: getSiteSettings } = useFetchSiteSettings()

    return (
        <>
            {getSiteSettings?.data?.isMaintenance ?
                <div className="LghtPtrnBg PgNtPgMain ntFndBg">
                    <div className="BnrSecMain spy-5">
                        <div className="container">
                            <a href="/" className="d-block text-center my-2">
                                <img src={logo} alt="logo" loading="lazy" />
                            </a>
                            <div className="text-center my-2">
                                <img src={undermaintain} className="img-fluid d-block my-2" alt="undermaintain" loading="lazy" />

                            </div>
                            <div className="text-center mt-4">
                                <Link to="/" className="btn CmnBtn Btn145-45">
                                    Back to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <Navigate to="/" />
            }
        </>
    )
}
export default UnderMaintenance;