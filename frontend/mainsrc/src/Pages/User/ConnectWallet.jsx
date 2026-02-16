import Footer from "../../Components/Footer/Footer";
import metamask from "../../assets/images/wllt-icon1.svg"
import trust from "../../assets/images/wllt-icon2.svg"
import { useConnect, useSwitchNetwork, useAccount, useDisconnect } from 'wagmi';
import { useToast } from '../../hook/usetoast';
import { WaitingLoader } from '../../Loader/buttonLoad';
import { isIOS, isMobile } from 'react-device-detect'
import { useConnectwallet } from './api/connect';
import { chainId } from '../../lib/chain';
import { useModalContext } from '../../contexts/ModalContext';
import { useNavigate } from 'react-router-dom';

const ConnectWallet = () => {



   const connectMutation = useConnectwallet();
   const { connectors, connectAsync } = useConnect();
   const toast = useToast()
   const { address, isConnected } = useAccount()
   const { disconnectAsync } = useDisconnect();
   const { isloadingconnect, setIsloadingconnect } = useModalContext();

   const navigate = useNavigate()
   const { switchNetworkAsync } = useSwitchNetwork({
      chainId: 1,
      throwForSwitchChainNotSupported: true
   })

   const login = async (connector) => {
      const walletData = await connectAsync({
         connector: connector
      })
      try {
         if (walletData.chain.id !== chainId.HOLSEKY) {
            await switchNetworkAsync()
         }
         return walletData
      } catch (err) {
         await disconnectAsync()
         sessionStorage.removeItem('connectAddress');
         sessionStorage.removeItem('isLoggedIn')
         sessionStorage.removeItem('token')
         sessionStorage.removeItem('type')
         throw new Error(err)
      }
   }

   const handleConnect = async (e, name) => {
      try {
         setIsloadingconnect(true);

         if (isConnected && address) {
            await getLogindetails(name, address);
            return;
         }


         if (isMobile) {
            await verifyMobilePlatform(name);
         } else { // Desktop
            await verifyWebPlatform(name);
         }

      } catch (error) {
         handleError(name, error);
      } finally {
         setIsloadingconnect(false);
      }
   };

   const verifyMobilePlatform = async (name) => {
      const isTrustWallet = name === 'trustWallet';
      const isMetaMask = name === 'metaMask';
      const isMobile = !window.trustwallet && !window.ethereum;

      if (isMobile) {
         if (isTrustWallet) {
            const coinId = 60;
            const url = isIOS ? 'dapp' : 'https';
            const walletLink = `https://link.trustwallet.com/open_url?coin_id=${coinId}&url=${url}:`;
            window.open(walletLink, '_self');
         } else if (isMetaMask) {
            isIOS ? openDappForiOS() : openDappForAndroid();
         }

         await connectWallet(name);
         return;
      }

      await connectWallet(name);
   };


   const verifyWebPlatform = async (name) => {

      if (name === 'trustWallet') {
         if (typeof window.trustwallet === 'undefined') {
            window.open('https://chromewebstore.google.com/detail/trust-wallet/egjidjbpglichdcondbcbdnbeeppgdph', '_blank', 'noopener');

         } else {
            await connectWallet(name);
         }
      } else if (name === 'metaMask') {
         if (typeof window.ethereum === 'undefined') {
            window.open('https://metamask.io/download/', '_blank', 'noopener');

         } else {
            await connectWallet(name);
         }
      } else {
         await connectWallet(name);
      }
   };

   // Function to connect the wallet
   const connectWallet = async (name) => {
      const connector = getConnector(name);
      const walletData = await login(connector);
      await getLogindetails(name, walletData.account);
   };


   const getConnector = (name) => {
      return connectors.find((id) => id.id === name);
   };

   const openDappForiOS = () => {
      const dappUrl = 'dapp://swagg.gold/';
      window.open(dappUrl, '_self');
   };

   const openDappForAndroid = () => {
      // eslint-disable-next-line no-undef
      const dappUrl = process.env.REACT_APP_FRONTEND_URL;
      const metamaskAppDeepLink = 'https://metamask.app.link/dapp/' + dappUrl;
      window.open(metamaskAppDeepLink, '_self');
   };


   const handleError = (name, error) => {
      if (name === 'MetaMask' && error.message.includes('Connector already connected')) {
         getLogindetails(name, address);
      }
   };

   const getLogindetails = async (name, address = '') => {

      if (address === '') return
      const obj = {
         address: address.toLowerCase(),
      }
      const res = await connectMutation.mutateAsync(obj)
      if (res?.status) {
         toast.success(res?.message)
         sessionStorage.setItem("isLoggedIn", true);
         sessionStorage.setItem('connectAddress', address.toLowerCase())
         sessionStorage.setItem("token", res?.data?.authToken)
         sessionStorage.setItem("type", name)
         setIsloadingconnect(false)
         navigate("/")
      }
      else {

         toast.error(res?.message)
         await disconnectAsync();
         sessionStorage.removeItem('connectAddress');
         sessionStorage.removeItem('isLoggedIn')
         sessionStorage.removeItem('token')
         sessionStorage.removeItem('type')
         setIsloadingconnect(false)
      }
   }

   return (
      <>
         {isloadingconnect && <WaitingLoader />}

         <div className="BnrSecMain LoginPgMain pb-5 InrTpSpc">
            <div className="pgBg" />
            <div className="container">
               <div className="row justify-content-center">
                  <div className="col-lg-9 py-5">
                     <div className="BrdGrdntLftRt" style={{ display: "grid" }}>
                        <div className="brdGrdLnIg" />
                        <div className="BrdGrdntTpBtm">
                           <div className="p-4">
                              <div className="LgnFrmHdd text-center mb-5">
                                 <h2>Connect Wallet</h2>
                              </div>
                              <div className="WlltRwMain d-flex flex-wrap">
                                 <button className="WlltRwItm text-center bg-transparent border-0" onClick={(e) => handleConnect(e, "metaMask")}>
                                    <div className="WlltRwItmImg v2">
                                       <img src={metamask} alt="" className="img-fluid" loading="lazy" />
                                    </div>
                                    <div className="WlltCnt ">
                                       <p>Metamask</p>
                                    </div>
                                 </button>
                                 <button className="WlltRwItm text-center bg-transparent border-0" onClick={(e) => handleConnect(e, "trustWallet")}>
                                    <div className="WlltRwItmImg v2">
                                       <img src={trust} alt="" className="img-fluid" loading="lazy" />
                                    </div>
                                    <div className="WlltCnt ">
                                       <p>Trust Wallet</p>
                                    </div>
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <Footer />
      </>
   )
}
export default ConnectWallet;