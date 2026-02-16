import { Navigate, Outlet } from "react-router-dom";
import Header from "../Components/Header/Header";
import { useFetchSiteSettings } from "../Components/Footer/api/footer";

const Layout = () => {
   const { data: getSiteSettings } = useFetchSiteSettings()

   return (
      <>
         {getSiteSettings?.data?.isMaintenance ? <Navigate to="/undermaintenance" /> :
            <div className="MainBg">
               <Header />
               <div className="">
                  <Outlet />
               </div>
            </div>
         }
      </>
   )
}
export default Layout;