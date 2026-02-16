import React, { useState, useEffect } from "react";
import { UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem, Collapse } from 'reactstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import "../../assets/scss/Header.scss";
import { useAccount, useDisconnect } from "wagmi";
import { watchAccount } from '@wagmi/core'
import { io } from 'socket.io-client';
import { useToast } from "../../hook/usetoast";
import { useModalContext } from "../../contexts/ModalContext";
import { useConnectwallet, useLoginget, useLogoutwallet } from "./api/connect";
import { formatAddress } from "../../utils/formatAddress";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "../../lib/copytoClipboard";
import { queryClient, REACT_APP_SOCKET_URL } from "../../config";
import { useFetchSiteSettings, useWhitePaper } from "../Footer/api/footer";
import metamask from "../../assets/images/wllt-icon1.svg"
import trust from "../../assets/images/wllt-icon2.svg"
const Header = () => {

   const [isactive, setIsactive] = useState(false);
   const toggleMenu = () => {
      setIsactive(!isactive);
   };

   const [isOpen, setIsOpen] = useState(false);
   const toggle = () => setIsOpen(!isOpen);

   const [scroll, setScroll] = useState(false);
   useEffect(() => {
      window.addEventListener("scroll", () => {
         setScroll(window.scrollY > 50);
      });
   }, []);


   const location = useLocation();

   if (window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname);
   }

   const navigate = useNavigate();

   const [heading, setHeading] = useState('/')

   const pageTo = (section) => {
      setHeading(section);
      setIsOpen(false); // Close the mobile collapse
      setIsactive(false); // Close the mobile menu icon

      if (location.pathname !== "/") {
         window.location.href = '/';
      } else {
         setTimeout(() => {
            const el = document.querySelector(section);
            if (el) {
               window.scrollBy({
                  top: el.getBoundingClientRect().top - 75,
                  behavior: "smooth",
               });
            }
         }, 100); // Allow slight delay to ensure smooth scroll
      }
   };

   useEffect(() => {
      setTimeout(() => {
         if (location.hash) {
            window.scrollBy({
               top:
                  document.querySelector(location.hash).getBoundingClientRect().top -
                  75,
               behavior: "smooth",
            });
         }
      }, 150)
   }, [location]);


   const { isloadingconnect, setIsloadingconnect } = useModalContext();
   const [connectaddress, setConnectaddress] = useState('')
   const { isConnected, address } = useAccount();

   const { data: getPaper } = useWhitePaper()

   const pdfDownload = getPaper?.data?.paper

   const [isLoggedIn, setIsLoggedIn] = useState(
      sessionStorage.getItem("isLoggedIn")
   );

   const toast = useToast()
   const { disconnectAsync } = useDisconnect();

   const connectMutation = useConnectwallet();
   const logoutcheckMutation = useLoginget()
   const logoutwalletMutation = useLogoutwallet()
   const { data: getSiteSettings } = useFetchSiteSettings()

   useEffect(() => {
      const unwatch = watchAccount(async (account) => {
         setConnectaddress(account?.address);
         if (account.address?.toLowerCase() === address?.toLowerCase() || !account.address?.toLowerCase) return;
         if (sessionStorage.getItem("isLoggedIn") || isLoggedIn) {
            const check = await logoutwalletMutation.mutateAsync({ "address": address?.toLowerCase() })
            if (check.status) {
               setIsloadingconnect(true)
               const res = await connectMutation.mutateAsync({ "address": account.address?.toLowerCase() })
               if (res?.status) {
                  sessionStorage.setItem('connectAddress', account.address.toLowerCase())
                  sessionStorage.setItem("isLoggedIn", true);
                  sessionStorage.setItem("token", res?.data?.authToken)
                  setIsloadingconnect(false)
                  toast.success("Account switched successfully")
                  queryClient?.refetchQueries('ico-History')
               }
               else {
                  toast.error(res?.message)
                  sessionStorage.clear()
                  localStorage.clear()
                  sessionStorage.removeItem('connectAddress');
                  sessionStorage.removeItem('isLoggedIn')
                  sessionStorage.removeItem('token')
                  sessionStorage.removeItem('type')
                  await disconnectAsync()
                  localStorage.clear()
                  sessionStorage.clear()
                  localStorage.removeItem('wagmi_v1.1.cache');
                  setIsloadingconnect(false)
               }
            }
         }
      });
      return () => {
         unwatch();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [address, connectaddress]);


   const checklogout = async () => {
      const check = await logoutcheckMutation.mutateAsync({ "address": address?.toLowerCase() })
      if (check?.message === "User not found" && !check?.status) {
         return true
      }
      else if (!check?.data?.isLoggedIn && sessionStorage.getItem('connectAddress')?.toLowerCase() === check?.data?.address?.toLowerCase()) {
         sessionStorage.removeItem('connectAddress');
         sessionStorage.removeItem('isLoggedIn')
         sessionStorage.removeItem('token')
         sessionStorage.removeItem('type')
         localStorage.clear()
         sessionStorage.clear()
         await disconnectAsync()
         localStorage.clear()
         sessionStorage.clear()
         localStorage.removeItem('wagmi_v1.1.cache');
         navigate('/')
      }
   }

   useEffect(() => {
      setTimeout(() => {
         if (address && !isloadingconnect) {
            checklogout()
         }
      }, [10000])
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [address])



   useEffect(() => {
      const handleStorage = () => {
         setIsLoggedIn(sessionStorage.getItem("isLoggedIn"));
      };
      window.addEventListener("storage", handleStorage);

      return () => {
         window.removeEventListener("storage", handleStorage);
      };
   }, []);

   useEffect(() => {
      const socket = io(REACT_APP_SOCKET_URL, {
         transports: ['polling'],
         polling: 10000, // 10s interval
      });

      // Handle 'check-activity' response
      socket.on('check-activity', (data) => {
         const connectAddress = sessionStorage.getItem('connectAddress');

         if (connectAddress === data?.data) {
            socket.emit('user-emit', data);
         } else {
            socket.disconnect();
         }
      });

      // Handle blocking
      socket.on('blocked-actions', () => {
         checklogout();
         toast.error("Account Blocked by Admin")
      });

      // Disconnect on unmount
      return () => {
         socket.disconnect();
      };
   }, []);



   const isReadyForConnection = isConnected && !isloadingconnect;
   const handleDisconnect = async () => {
      const check = await logoutwalletMutation.mutateAsync({ "address": address?.toLowerCase() })
      if (check.status) {
         sessionStorage.removeItem('connectAddress');
         sessionStorage.removeItem('isLoggedIn')
         sessionStorage.removeItem('token')
         sessionStorage.removeItem('type')
         localStorage.clear()
         sessionStorage.clear()
         toast.success(check?.message)
         await disconnectAsync();
         localStorage.clear()
         sessionStorage.clear()
         localStorage.removeItem('wagmi_v1.1.cache');
         navigate('/')
      }
      else {
         toast.error(check?.message)
      }
   };

   const [done, setDone] = useState(false)

   const copyuserAddress = async () => {
      setDone(address)
      await copyToClipboard(address)
      toast.success("Address copied")
      setTimeout(() => {
         setDone()
      }, 800)
   }

   const walletIcons = {
      metaMask: metamask,
      trustWallet: trust,
   };

   const walletType = sessionStorage.getItem("type");
   const walletIcon = walletIcons[walletType] || null;

   const getFormattedAddress = (address) => address ? formatAddress(address) : "";

   return (
      <header className={scroll ? "indHd hdrFd BrdBttm scroll" : "indHd hdrFd BrdBttm"}>
         <div className="container">
            <nav className={isactive ? "navbar navbar-expand-xl px-xl-0 sbMenu" : "navbar navbar-expand-xl px-xl-0"}>
               <div className="logo_header pr-3">
                  <a href="/" className="ldr ldr-rel">
                     <img src={getSiteSettings?.data?.logo || '/swag_logo.png'} className="img-fluid" alt="logo" loading="lazy" />
                  </a>

               </div>

               <div className="hdNavMenu w-100">
                  <Collapse isOpen={isOpen} navbar className="CllpsMenu align-items-center">
                     <div className="hdMenu mx-auto">
                        <ul className="navbar-nav nav HddrLnks  HddrLnksBg">
                           <li className="nav-item">
                              <button className={`nav-link ldr ldr-rel ${heading === "#banner" && 'active'}`} onClick={() => { pageTo('#banner') }}
                              >
                                 <span> Home</span>
                              </button>
                           </li>
                           <li className="nav-item">
                              <button className={`nav-link ldr ldr-rel ${heading === "#subpage" && 'active'}`} onClick={() => window.location.href = '/gold-backed-crypto-stablecoin'}
                              >
                                 <span> Gold Backed Crypto</span>
                              </button>
                           </li>
                           <li className="nav-item">
                              <a className='nav-link ldr ldr-rel' href={pdfDownload} target="_blank">
                                 <span>Whitepaper</span>
                              </a>
                           </li >
                           <li className="nav-item">
                              <button className={`nav-link ldr ldr-rel ${heading === "#faq" && 'active'}`} onClick={() => { pageTo('#faq') }}>
                                 <span>FAQ </span>
                              </button>
                           </li >
                           <li className="nav-item">
                              <button className={`nav-link ldr ldr-rel ${heading === "#blog" && 'active'}`} onClick={() => window.location.href = '/blog'}>
                                 <span>Blog </span>
                              </button>
                           </li >
                        </ul >
                     </div >
                     <ul className="navbar-nav nav HddrLnks hdRt align-items-center">
                        {isReadyForConnection &&

                           <li className="nav-item">
                              <Link to="/buy-token" className="nav-link buyTknNnLnk" onClick={() => setHeading('')}>
                                 <span> Buy Token</span>
                              </Link>
                           </li>}

                        {!isReadyForConnection ?

                           <li className="nav-item ">
                              <Link className="btn CmnBtn Btn145-45" to="/connect-wallet" onClick={() => {
                                 setIsOpen(false);    // Close the mobile collapse
                                 setIsactive(false);  // Close the mobile menu icon
                              }}>
                                 <span>
                                    <svg className="me-2" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                       <path d="M14 5V2C14 1.73478 13.8946 1.48043 13.7071 1.29289C13.5196 1.10536 13.2652 1 13 1H3C2.46957 1 1.96086 1.21071 1.58579 1.58579C1.21071 1.96086 1 2.46957 1 3M1 3C1 3.53043 1.21071 4.03914 1.58579 4.41421C1.96086 4.78929 2.46957 5 3 5H15C15.2652 5 15.5196 5.10536 15.7071 5.29289C15.8946 5.48043 16 5.73478 16 6V9M1 3V15C1 15.5304 1.21071 16.0391 1.58579 16.4142C1.96086 16.7893 2.46957 17 3 17H15C15.2652 17 15.5196 16.8946 15.7071 16.7071C15.8946 16.5196 16 16.2652 16 16V13" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                       <path d="M17 9V13H13C12.4696 13 11.9609 12.7893 11.5858 12.4142C11.2107 12.0391 11 11.5304 11 11C11 10.4696 11.2107 9.96086 11.5858 9.58579C11.9609 9.21071 12.4696 9 13 9H17Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Connect Wallet
                                 </span>
                              </Link>
                           </li>
                           :
                           <li className="nav-item">
                              <UncontrolledDropdown>
                                 <DropdownToggle   >
                                    <div className="d-flex align-items-center justify-content-center">
                                       <img src={walletIcon} alt="" width="25px" loading="lazy" />
                                       <span>{getFormattedAddress(address)}</span>

                                       <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M1 1L7 7L13 1" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                       </svg>
                                    </div>
                                 </DropdownToggle>
                                 <DropdownMenu>
                                    <DropdownItem>{getFormattedAddress(address)}
                                       {done === address ?
                                          <Check size={20} />
                                          :
                                          <button className="btn" onClick={() => copyuserAddress()}>
                                             <Copy size={20} color="white" />
                                          </button>
                                       }
                                    </DropdownItem>
                                    <DropdownItem onClick={handleDisconnect}>Logout</DropdownItem>
                                 </DropdownMenu>
                              </UncontrolledDropdown>
                           </li>
                        }
                     </ul >
                  </Collapse>
               </div >
               <button className="mobMenu d-xl-none EpySty" onClick={toggleMenu}>
                  <button className={isactive ? "smClose active EpySty" : "smClose EpySty"} onClick={toggle} >
                     <svg id="closeicon" viewBox="0 0 800 600">
                        <path d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200" id="top" />
                        <path d="M300,320 L460,320" id="middle" />
                        <path d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190" id="bottom" transform="translate(480, 320) scale(1, -1) translate(-480, -318) " />
                     </svg>
                  </button>
               </button>
            </nav >
         </div >
      </header >
   )
}
export default Header;