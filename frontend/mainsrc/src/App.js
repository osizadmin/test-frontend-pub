import { Route, Routes, useLocation } from "react-router-dom";
import "./styles.scss";
import Layout from "./Pages/Layout";
import Home from "./Pages/Home/Home";
import ConnectWallet from "./Pages/User/ConnectWallet";
import Terms from "./Pages/Cms/Terms";
import PrivacyPolicy from "./Pages/Cms/PrivacyPolicy";
import NotFound from "./Pages/Cms/NotFound";
import Faq from "./Pages/Cms/Faq";
import BuyToken from "./Pages/Inner/BuyToken";
import { ModalContextProvider } from './contexts/ModalContext';
import { Toaster } from 'react-hot-toast';
import "../src/dev.scss"
import UnderMaintenance from "./Pages/Cms/undermaintenance";
import Blog from "./Pages/Blog/Blog/Blog";
import BlogDetails from "./Pages/BlogDetails/BlogDetails";
import SupportTicket from "./Pages/SupportTicket/SupportTicket/SupportTicket";
import CreateTicket from "./Pages/SupportTicket/CreateTicket/CreateTicket";
import Chat from "./Pages/SupportTicket/Chat/Chat";
import ContactUs from "./Pages/ContactUs/ContactUs";
import { useEffect } from "react";
import Stablecoin from "./Pages/Stablecoin/Stablecoin";
import BackedCrypto from "./Pages/BackedCrypto/BackedCrypto";

function App() {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  async function checkVersionAndReloadIfNeeded() {
    try {
      const response = await fetch('/meta.json', { cache: 'no-cache' });
      const data = await response.json();
      const currentVersion = data.version;
      let localVersion = localStorage.getItem('app_version');
      if (!localVersion) {
        localStorage.setItem('app_version', currentVersion);
        localVersion = currentVersion;
      }
      if (localVersion && localVersion !== currentVersion) {
        localStorage.setItem('app_version', currentVersion);
        window.location.reload(true);
      }
    }
    catch (err) {
      console.log("Error fetching version:", err);
    }
  }

  useEffect(() => {

    checkVersionAndReloadIfNeeded();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkVersionAndReloadIfNeeded();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    // Cleanup
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };


  }, []);

  return (
    <>

      <ModalContextProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/connect-wallet" element={<ConnectWallet />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/buy-token" element={<BuyToken />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path='/support-ticket' element={<SupportTicket />} />
            <Route path='/create-ticket' element={<CreateTicket />} />
            <Route path='/chat/:id' element={<Chat />} />
            <Route path='/contact' element={<ContactUs />} />
            <Route path="/gold-pegged-crypto-stablecoin" element={<Stablecoin />} />
            <Route path="/gold-backed-crypto-stablecoin" element={<BackedCrypto />} />
          </Route>
          <Route path="/*" element={<NotFound />} />
          <Route path="/undermaintenance" element={<UnderMaintenance />} />
        </Routes>
      </ModalContextProvider>
      <Toaster position='top-center' />
    </>
  );
}

export default App;
