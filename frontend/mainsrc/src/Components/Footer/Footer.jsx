import { Link, useLocation } from 'react-router-dom';
import { useFetchSiteSettings, useWhitePaper } from './api/footer';
import { useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useToast } from '../../hook/usetoast';
const Footer = () => {

   const { data: getSiteSettings } = useFetchSiteSettings()
   const { data: getPaper } = useWhitePaper()

   const pdfDownload = getPaper?.data?.paper
   const { isConnected } = useAccount();
   const location = useLocation();

   if (window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname);
   }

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

   const toast = useToast()

   const support = () => {
      toast.error("Please connect wallet")
   }

   return (
      <footer className="">
         <div className="container">
            <div className="FtrBg">
               <div className="row justify-content-between">
                  <div className="col-lg-4 my-2">
                     <div className="footer-links-wrapper">
                        <a href="/">
                           <img src={getSiteSettings?.data?.logo} alt="" className="img-fluid" loading="lazy" />
                        </a>
                        <div className="FtrLgoCnt mt-3">
                        </div>

                     </div>
                  </div>

                  <div className="col-lg-auto my-2">
                     <div className="footer-links-wrapper">
                        <div className="FtrLnkHdd mb-4">
                           <p>Support</p>
                        </div>
                        <ul className="FtrLnkCnt">
                           <li style={{ listStyle: "none" }}>
                              <a href="/gold-backed-crypto-stablecoin">
                                Gold Backed Crypto
                              </a>
                           </li>
                           <li style={{ listStyle: "none" }}>
                              <a href={pdfDownload} target="_blank" >
                                 Whitepaper
                              </a>
                           </li>
                           <li style={{ listStyle: "none" }}>
                              <a href="/privacy-policy">
                                 Privacy Policy
                              </a>
                           </li>
                           <li style={{ listStyle: "none" }}>
                              <a href="/terms" >
                                 Terms Conditions
                              </a>
                           </li>
                           <li style={{ listStyle: "none" }}>
                              {isConnected ?
                                 <a href="/support-ticket">
                                    Support Ticket
                                 </a>
                                 :
                                 <Link to="" onClick={support}> Support Ticket</Link>
                              }
                           </li>
                           <li style={{ listStyle: "none" }}>
                              <a href="/contact" >
                                 Contact Us
                              </a>
                           </li>
                        </ul>
                     </div>
                  </div>
                  <div className="col-lg-auto my-2">
                     <div className="footer-links-wrapper">
                        <div className="FtrLnkHdd mb-4">
                           <p>Social Media</p>
                        </div>
                        <div className="social-icons">
                           <a href={getSiteSettings?.data?.facebookUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <path d="M0.5 5.00001C0.5 2.51472 2.51472 0.5 5 0.5H30.3797C32.865 0.5 34.8797 2.51472 34.8797 5V30.3797C34.8797 32.865 32.865 34.8797 30.3797 34.8797H5.00001C2.51472 34.8797 0.5 32.865 0.5 30.3797V5.00001Z" fill="url(#paint0_linear_2002_24)" fillOpacity="0.1" stroke="url(#paint1_linear_2002_24)" />
                                 <path className="Icon" d="M21.1217 17.9889L21.4824 15.5109H19.358V13.7851C19.358 13.0771 19.5985 12.5461 20.5605 12.5461H21.6027V10.2893C21.0415 10.2008 20.4002 10.1123 19.839 10.1123C17.9951 10.1123 16.7124 11.3513 16.7124 13.5638V15.5109H14.7082V17.9889H16.7124V24.2282C17.1533 24.3167 17.5943 24.3609 18.0352 24.3609C18.4761 24.3609 18.917 24.3167 19.358 24.2282V17.9889H21.1217Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2002_24" x1="17.6898" y1="0" x2="17.6898" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2002_24" x1="25.8714" y1="7.51818" x2="7.51818" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                    <linearGradient id="paint2_linear_2002_24" x1="11.7096" y1="17.3949" x2="26.5611" y2="17.3949" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F4C53A" />
                                       <stop offset="1" stopColor="#FF5521" />
                                    </linearGradient>
                                 </defs>
                              </svg>

                           </a>
                           <a href={getSiteSettings?.data?.linkedinUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <path d="M5.26562 0.5H30.6453C33.1306 0.5 35.1453 2.51472 35.1453 5V30.3797C35.1453 32.865 33.1306 34.8797 30.6453 34.8797H5.26563C2.78035 34.8797 0.765625 32.865 0.765625 30.3797V5.00001C0.765625 2.51472 2.78034 0.5 5.26562 0.5Z" fill="url(#paint0_linear_2002_26)" fillOpacity="0.1" stroke="url(#paint1_linear_2002_26)" />
                                 <path className="Icon" fillRule="evenodd" clipRule="evenodd" d="M14.5847 24.3606V15.3669H11.6288V24.3606H14.5847ZM13.1068 14.1389C14.1375 14.1389 14.7791 13.4483 14.7791 12.5852C14.7599 11.7027 14.1375 11.0312 13.1263 11.0312C12.1152 11.0312 11.4541 11.7027 11.4541 12.5852C11.4541 13.4483 12.0955 14.1389 13.0875 14.1389H13.1068Z" fill="white" />
                                 <path className="Icon" fillRule="evenodd" clipRule="evenodd" d="M16.2203 24.3606H19.1762V19.3381C19.1762 19.0693 19.1954 18.8008 19.2734 18.6086C19.4871 18.0716 19.9735 17.5154 20.79 17.5154C21.8596 17.5154 22.2875 18.3401 22.2875 19.5492V24.3606H25.2431V19.2037C25.2431 16.4412 23.7848 15.1558 21.8401 15.1558C20.2455 15.1558 19.5454 16.0572 19.1565 16.6712H19.1762V15.3669H16.2204C16.2592 16.2108 16.2203 24.3606 16.2203 24.3606Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2002_26" x1="17.9555" y1="0" x2="17.9555" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2002_26" x1="26.137" y1="7.51818" x2="7.78381" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>

                           </a>

                           <a href={getSiteSettings?.data?.instagramUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect x="0.5" y="0.5" width="34.3797" height="34.3797" rx="4.5" fill="url(#paint0_linear_2002_28)" fillOpacity="0.1" stroke="url(#paint1_linear_2002_28)" />
                                 <path className="Icon" d="M17.9068 12.8281C16.5232 12.8281 16.3496 12.8342 15.8062 12.8589C15.2639 12.8837 14.8937 12.9696 14.5698 13.0956C14.2347 13.2257 13.9505 13.3998 13.6673 13.683C13.384 13.9662 13.2099 14.2504 13.0794 14.5854C12.9531 14.9094 12.8671 15.2797 12.8427 15.8218C12.8184 16.3652 12.812 16.5389 12.812 17.9225C12.812 19.306 12.8182 19.4791 12.8428 20.0225C12.8677 20.5648 12.9536 20.935 13.0795 21.2589C13.2097 21.594 13.3837 21.8782 13.667 22.1614C13.9501 22.4447 14.2343 22.6192 14.5691 22.7493C14.8933 22.8753 15.2636 22.9612 15.8058 22.986C16.3492 23.0107 16.5227 23.0168 17.9061 23.0168C19.2898 23.0168 19.4629 23.0107 20.0063 22.986C20.5486 22.9612 20.9192 22.8753 21.2433 22.7493C21.5783 22.6192 21.8621 22.4447 22.1451 22.1614C22.4285 21.8782 22.6026 21.594 22.7331 21.259C22.8583 20.935 22.9443 20.5647 22.9698 20.0226C22.9942 19.4792 23.0006 19.306 23.0006 17.9225C23.0006 16.5389 22.9942 16.3653 22.9698 15.8219C22.9443 15.2796 22.8583 14.9094 22.7331 14.5855C22.6026 14.2504 22.4285 13.9662 22.1451 13.683C21.8618 13.3996 21.5784 13.2256 21.243 13.0956C20.9183 12.9696 20.5479 12.8837 20.0055 12.8589C19.4621 12.8342 19.2891 12.8281 17.9052 12.8281H17.9068ZM17.4498 13.7462C17.5854 13.746 17.7367 13.7462 17.9068 13.7462C19.267 13.7462 19.4282 13.751 19.9653 13.7755C20.462 13.7982 20.7316 13.8812 20.9111 13.9509C21.1489 14.0432 21.3184 14.1536 21.4966 14.3319C21.6749 14.5102 21.7852 14.68 21.8778 14.9178C21.9475 15.0971 22.0306 15.3667 22.0532 15.8634C22.0776 16.4004 22.0829 16.5617 22.0829 17.9213C22.0829 19.2808 22.0776 19.4422 22.0532 19.9792C22.0305 20.4759 21.9475 20.7455 21.8778 20.9248C21.7855 21.1626 21.6749 21.3318 21.4966 21.51C21.3183 21.6883 21.149 21.7987 20.9111 21.891C20.7318 21.9611 20.462 22.0439 19.9653 22.0666C19.4283 22.091 19.267 22.0963 17.9068 22.0963C16.5465 22.0963 16.3853 22.091 15.8482 22.0666C15.3515 22.0437 15.082 21.9607 14.9023 21.8909C14.6645 21.7986 14.4947 21.6882 14.3164 21.5099C14.1381 21.3316 14.0278 21.1622 13.9352 20.9244C13.8655 20.745 13.7824 20.4755 13.7598 19.9788C13.7354 19.4417 13.7305 19.2804 13.7305 17.92C13.7305 16.5596 13.7354 16.3991 13.7598 15.8621C13.7825 15.3654 13.8655 15.0958 13.9352 14.9163C14.0275 14.6785 14.1381 14.5087 14.3164 14.3304C14.4947 14.1521 14.6645 14.0417 14.9023 13.9492C15.0819 13.8791 15.3515 13.7964 15.8482 13.7735C16.3182 13.7523 16.5003 13.746 17.4498 13.7449V13.7462ZM20.6261 14.592C20.2886 14.592 20.0148 14.8655 20.0148 15.2031C20.0148 15.5406 20.2886 15.8145 20.6261 15.8145C20.9636 15.8145 21.2374 15.5406 21.2374 15.2031C21.2374 14.8656 20.9636 14.5918 20.6261 14.5918V14.592ZM17.9068 15.3063C16.462 15.3063 15.2906 16.4777 15.2906 17.9225C15.2906 19.3672 16.462 20.5381 17.9068 20.5381C19.3515 20.5381 20.5225 19.3672 20.5225 17.9225C20.5225 16.4777 19.3515 15.3063 17.9068 15.3063ZM17.9068 16.2243C18.8445 16.2243 19.6049 16.9846 19.6049 17.9225C19.6049 18.8602 18.8445 19.6206 17.9068 19.6206C16.9689 19.6206 16.2087 18.8602 16.2087 17.9225C16.2087 16.9846 16.9689 16.2243 17.9068 16.2243Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2002_28" x1="17.6898" y1="0" x2="17.6898" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2002_28" x1="25.8714" y1="7.51818" x2="7.51818" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>

                           </a>
                           <a href={getSiteSettings?.data?.xUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect x="0.854614" y="0.5" width="34.3797" height="34.3797" rx="4.5" fill="url(#paint0_linear_2002_29)" fillOpacity="0.1" stroke="url(#paint1_linear_2002_29)" />
                                 <path className="Icon" d="M22.3434 12.1445H24.3873L19.9219 16.8172L25.1751 23.1757H21.0619L17.8403 19.3193L14.1541 23.1757H12.1089L16.8851 18.1778L11.8457 12.1445H16.0633L18.9753 15.6694L22.3434 12.1445ZM21.626 22.0556H22.7586L15.4479 13.2058H14.2325L21.626 22.0556Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2002_29" x1="18.0445" y1="0" x2="18.0445" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2002_29" x1="26.226" y1="7.51818" x2="7.8728" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>
                           </a>


                           <a href={getSiteSettings?.data?.discordUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect x="0.765625" y="0.5" width="34.3797" height="34.3797" rx="4.5" fill="url(#paint0_linear_2250_118)" fillOpacity="0.1" stroke="url(#paint1_linear_2250_118)" />
                                 <path className="Icon" d="M23.5447 12.9947C22.5249 12.5343 21.4313 12.1951 20.2879 12.0008C20.2671 11.9971 20.2463 12.0064 20.2356 12.0252C20.0949 12.2713 19.9392 12.5924 19.8301 12.8448C18.6003 12.6636 17.3768 12.6636 16.1722 12.8448C16.0631 12.5868 15.9017 12.2713 15.7604 12.0252C15.7497 12.0071 15.7289 11.9977 15.708 12.0008C14.5653 12.1945 13.4717 12.5337 12.4513 12.9947C12.4425 12.9985 12.4349 13.0047 12.4299 13.0129C10.3556 16.0621 9.78737 19.0364 10.0661 21.9738C10.0674 21.9881 10.0756 22.0019 10.0869 22.0106C11.4555 22.9995 12.7811 23.5999 14.0822 23.9978C14.103 24.0041 14.1251 23.9966 14.1383 23.9797C14.4461 23.5662 14.7204 23.1301 14.9557 22.6715C14.9695 22.6447 14.9563 22.6128 14.9279 22.6022C14.4928 22.4398 14.0784 22.2417 13.6798 22.0169C13.6483 21.9987 13.6458 21.9544 13.6748 21.9331C13.7586 21.8713 13.8425 21.8069 13.9226 21.742C13.9371 21.7301 13.9573 21.7276 13.9744 21.7351C16.5929 22.9114 19.4277 22.9114 22.0153 21.7351C22.0323 21.727 22.0525 21.7295 22.0677 21.7413C22.1478 21.8063 22.2316 21.8713 22.3161 21.9331C22.3451 21.9544 22.3433 21.9987 22.3117 22.0169C21.9131 22.2461 21.4988 22.4398 21.063 22.6016C21.0346 22.6122 21.022 22.6447 21.0359 22.6715C21.2762 23.1295 21.5505 23.5655 21.8526 23.9791C21.8652 23.9966 21.8879 24.0041 21.9087 23.9978C23.2161 23.5999 24.5417 22.9995 25.9103 22.0106C25.9223 22.0019 25.9298 21.9887 25.9311 21.9744C26.2647 18.5784 25.3723 15.6285 23.5655 13.0135C23.5611 13.0047 23.5535 12.9985 23.5447 12.9947ZM15.3467 20.1852C14.5583 20.1852 13.9088 19.473 13.9088 18.5984C13.9088 17.7238 14.5457 17.0117 15.3467 17.0117C16.1539 17.0117 16.7972 17.7301 16.7846 18.5984C16.7846 19.473 16.1476 20.1852 15.3467 20.1852ZM20.6632 20.1852C19.8748 20.1852 19.2253 19.473 19.2253 18.5984C19.2253 17.7238 19.8622 17.0117 20.6632 17.0117C21.4704 17.0117 22.1137 17.7301 22.1011 18.5984C22.1011 19.473 21.4704 20.1852 20.6632 20.1852Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2250_118" x1="17.9555" y1="0" x2="17.9555" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2250_118" x1="26.137" y1="7.51818" x2="7.78381" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>
                           </a>

                           <a href={getSiteSettings?.data?.telegramUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect x="0.5" y="0.5" width="34.3797" height="34.3797" rx="4.5" fill="url(#paint0_linear_2250_116)" fillOpacity="0.1" stroke="url(#paint1_linear_2250_116)" />
                                 <path className="Icon" fillRule="evenodd" clipRule="evenodd" d="M28 18C28 23.5228 23.5228 28 18 28C12.4772 28 8 23.5228 8 18C8 12.4772 12.4772 8 18 8C23.5228 8 28 12.4772 28 18ZM18.3584 15.3824C17.3857 15.787 15.4418 16.6243 12.5266 17.8944C12.0532 18.0827 11.8052 18.2668 11.7826 18.4469C11.7445 18.7512 12.1256 18.8711 12.6446 19.0343C12.7152 19.0565 12.7883 19.0795 12.8633 19.1038C13.3739 19.2698 14.0607 19.464 14.4177 19.4717C14.7416 19.4787 15.1031 19.3452 15.5022 19.0711C18.226 17.2325 19.632 16.3032 19.7203 16.2831C19.7825 16.269 19.8688 16.2512 19.9273 16.3032C19.9858 16.3552 19.98 16.4536 19.9738 16.48C19.9361 16.6409 18.4401 18.0317 17.6659 18.7515C17.4246 18.9759 17.2534 19.135 17.2184 19.1714C17.14 19.2528 17.0601 19.3298 16.9833 19.4038C16.509 19.8611 16.1533 20.204 17.003 20.764C17.4114 21.0331 17.7381 21.2556 18.0641 21.4776C18.4201 21.7201 18.7752 21.9619 19.2347 22.2631C19.3517 22.3398 19.4635 22.4195 19.5724 22.4971C19.9867 22.7925 20.359 23.0578 20.8188 23.0155C21.086 22.9909 21.3621 22.7397 21.5022 21.9903C21.8335 20.2193 22.4847 16.382 22.6352 14.8008C22.6484 14.6623 22.6318 14.485 22.6185 14.4071C22.6051 14.3293 22.5773 14.2184 22.4761 14.1363C22.3563 14.0391 22.1714 14.0186 22.0886 14.0201C21.7125 14.0267 21.1355 14.2273 18.3584 15.3824Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2250_116" x1="17.6898" y1="0" x2="17.6898" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2250_116" x1="25.8714" y1="7.51818" x2="7.51818" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>
                           </a>

                           <a href={getSiteSettings?.data?.threadUrl} target="_blank" rel="noreferrer">
                              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                 <rect x="0.5" y="0.5" width="34.3797" height="34.3797" rx="4.5" fill="url(#paint0_linear_2251_66)" fillOpacity="0.1" stroke="url(#paint1_linear_2251_66)" />
                                 <path className="Icon" d="M23.0524 17.2696C22.9673 17.2283 22.8809 17.1886 22.7933 17.1505C22.6408 14.3061 21.1052 12.6776 18.5267 12.6609C18.515 12.6609 18.5034 12.6609 18.4917 12.6609C16.9495 12.6609 15.6668 13.3272 14.8773 14.5397L16.2954 15.5243C16.8852 14.6186 17.8108 14.4255 18.4924 14.4255C18.5003 14.4255 18.5082 14.4255 18.516 14.4256C19.365 14.4311 20.0056 14.6809 20.4203 15.1681C20.722 15.5228 20.9238 16.013 21.0238 16.6316C20.271 16.5022 19.457 16.4623 18.5867 16.5128C16.1352 16.6558 14.5592 18.1029 14.6651 20.1137C14.7188 21.1337 15.2208 22.0112 16.0787 22.5845C16.804 23.0691 17.7381 23.306 18.7089 23.2524C19.991 23.1813 20.9968 22.6861 21.6985 21.7808C22.2314 21.0933 22.5684 20.2024 22.7172 19.0798C23.3282 19.453 23.7811 19.9442 24.0312 20.5346C24.4564 21.5382 24.4812 23.1875 23.1516 24.5321C21.9867 25.71 20.5865 26.2196 18.4703 26.2353C16.1228 26.2177 14.3475 25.4557 13.1932 23.9705C12.1124 22.5798 11.5537 20.571 11.5329 18C11.5537 15.4289 12.1124 13.4202 13.1932 12.0294C14.3475 10.5443 16.1228 9.78229 18.4702 9.76464C20.8347 9.78243 22.641 10.5481 23.8394 12.0404C24.4271 12.7722 24.8701 13.6926 25.1622 14.7657L26.824 14.3169C26.4699 12.9961 25.9129 11.8579 25.1548 10.914C23.6184 9.0007 21.3713 8.02033 18.476 8H18.4644C15.5751 8.02026 13.3532 9.00435 11.8605 10.9249C10.5322 12.634 9.84707 15.0121 9.82405 17.993L9.82397 18L9.82405 18.007C9.84707 20.9879 10.5322 23.366 11.8605 25.0751C13.3532 26.9956 15.5751 27.9798 18.4644 28H18.476C21.0449 27.982 22.8556 27.3013 24.3472 25.7928C26.2988 23.8194 26.24 21.3457 25.5968 19.8272C25.1353 18.7382 24.2555 17.8538 23.0524 17.2696ZM18.6171 21.4903C17.5427 21.5516 16.4265 21.0634 16.3714 20.0179C16.3306 19.2427 16.9165 18.3777 18.6831 18.2747C18.8854 18.2629 19.0839 18.2571 19.2789 18.2571C19.9206 18.2571 20.5209 18.3202 21.0667 18.4409C20.8631 21.0141 19.6691 21.4319 18.6171 21.4903Z" fill="white" />
                                 <defs>
                                    <linearGradient id="paint0_linear_2251_66" x1="17.6898" y1="0" x2="17.6898" y2="35.3797" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#252527" />
                                       <stop offset="0.535" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#252527" />
                                    </linearGradient>
                                    <linearGradient id="paint1_linear_2251_66" x1="25.8714" y1="7.51818" x2="7.51818" y2="25.8714" gradientUnits="userSpaceOnUse">
                                       <stop stopColor="#F99430" stopOpacity="0" />
                                       <stop offset="0.507035" stopColor="#F99430" />
                                       <stop offset="1" stopColor="#F99430" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                              </svg>
                           </a>
                        </div>
                     </div>
                  </div>
               </div>
               <hr />
               <div className="FtrLgoCnt text-center">
                  <p className="pb-4 copyRights"> &copy; {getSiteSettings?.data?.copyrights}</p>
               </div>
            </div>
         </div>
      </footer>
   )
}
export default Footer;
