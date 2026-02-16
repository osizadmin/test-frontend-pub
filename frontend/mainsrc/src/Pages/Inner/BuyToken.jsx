import { DropdownItem, DropdownMenu, DropdownToggle, UncontrolledDropdown } from "reactstrap";

import "../../assets/scss/buytoken.scss"

import tether from "../../assets/images/tether.png"
import swag from "../../assets/images/swag.png"
import searchNormal from "../../assets/images/search-normal.svg"
import eth from "../../assets/images/ethereum.png"
import redirect from "../../assets/images/redirect.svg"
import Footer from "../../Components/Footer/Footer";
import { useAccount, useNetwork, useSwitchNetwork } from 'wagmi';
import ContractAddress from '../../web3/ContractAddress';
import ico from '../../web3/abi/ico.json'
import swagToken from '../../web3/abi/swagtoken.json'
import token from '../../web3/abi/token.json'
import Web3 from "web3";
import { getProvider } from '../../utils/getProvider';
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Controller, useForm } from 'react-hook-form'
import { ButtonLoader, WaitingLoader } from '../../Loader/buttonLoad';
import { useToast } from '../../hook/usetoast';
import { queryClient } from '../../config';
import BigNumber from 'bignumber.js'
import { chainId } from '../../lib/chain';
import { useBalanceCheck, useBuyToken, useGetfee, useGetSignature, useGetSwagPrice, useIcoHistory } from './api/connect';
import { useDebounce } from '../../hook/debounce';
import { TransferHistorySkeleton } from '../../Loader/skeleton';
import Nodatafound from '../Nodata/Nodatafound';
import Pagination from '../../pagination/Pagination';
import moment from 'moment';
import { Check, Copy } from 'lucide-react';
import { transactionurl } from '../../lib/transactionurl';
import { useNavigate } from 'react-router-dom';
import { copyToClipboard } from '../../lib/copytoClipboard';
import { decrypt, encrypt } from '../../utils/formatAddress';
import { useEffect, useState } from "react";
import { formatBalance } from "../../hook/bigNumber";

const Currency = [
   {
      id: 1,
      symbol: "ethereum",
      name: "ETH",
      type: "coin",
      img: eth
   },
   {
      id: 2,
      symbol: "ethereum",
      name: "USDT",
      type: "token",
      img: tether
   }
]

const BuyToken = () => {

   const [frombalance, setFrombalance] = useState()
   const [tobalance, setTobalance] = useState()
   const [usdtbalance, setUsdtbalance] = useState()

   const balanceMutation = useBalanceCheck()
   const signatureMutation = useGetSignature()
   const buytokenMutation = useBuyToken()
   const getSwapPriceMutation = useGetSwagPrice()

   const [search, setSearch] = useState("");
   const searchtrans = useDebounce(search);

   const [page, setPage] = useState(1);
   const size = 10;

   const navigate = useNavigate()

   const { data: getHistory, isLoading } = useIcoHistory({
      page,
      size,
      search: searchtrans,
   })

   const [selectedCurrency, setSelectedCurrency] = useState("ETH");

   const validationSchema = yup.object().shape({
      fromAmount: yup
         .number()
         .typeError('From amount is required')
         .test('not-zero', 'The value should be greater than 0', value => value !== 0)
         .max(100000, 'Maximum amount is 100000')
         .test('sufficient-balance', 'Insufficient balance', function (value) {
            return value <= (selectedCurrency === "ETH" ? frombalance : usdtbalance)
         })
         .required('Required'),
   })

   const defaultValues = {
      fromAmount: '',
      toAmount: ''
   };

   const { control, handleSubmit, formState: { errors, }, watch, setValue, getValues, reset, clearErrors } = useForm({
      mode: 'onChange',
      defaultValues,
      resolver: yupResolver(validationSchema),
   });

   const { data: getFee, isLoading: feeloading } = useGetfee()


   const handleCurrencyChange = (curname) => {
      clearErrors('')
      setValue("fromAmount", '')
      setValue("toAmount", '')
      setSelectedCurrency(curname);
   };

   const [loading, setLoading] = useState(false)

   const { isConnected, address } = useAccount();

   const { chain: networks } = useNetwork();
   const toast = useToast()
   const provider = getProvider();
   const web3 = new Web3(provider);

   const Icocontract = new web3.eth.Contract(ico, ContractAddress.ico)
   const usdtContract = new web3.eth.Contract(token, ContractAddress.usdttokenAddr);

   const watchfromAmount = watch('fromAmount')
   const watchtoAmount = watch('toAmount')


   const { switchNetworkAsync } = useSwitchNetwork({
      chainId: networks?.id,
      throwForSwitchChainNotSupported: true
   })

   useEffect(() => {
      if (address) {
         if (networks?.id !== chainId.HOLSEKY) {
            switchNetworkAsync().then(() => fetchBalance());
         }
         else if (networks.id === chainId.HOLSEKY) {
            fetchBalance()
         }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [address, watchfromAmount, networks, chainId]);

   const fetchBalance = async () => {
      // eslint-disable-next-line no-undef
      const web3 = new Web3(new Web3.providers.HttpProvider(process.env.REACT_APP_RPC_URL));
      const ethContract = new web3.eth.Contract(swagToken, ContractAddress.swagToken);
      const usdtContract = new web3.eth.Contract(token, ContractAddress.usdttokenAddr);

      const [ethBalance, swagBalance, usdtBalance] = await Promise.all([
         web3.eth.getBalance(address),
         ethContract.methods.balanceOf(address).call(),
         usdtContract.methods.balanceOf(address).call(),
      ]);

      const [ethBalanceBN, swagBalanceBN, usdtBalanceBN] = [
         new BigNumber(ethBalance.toString()),
         new BigNumber(swagBalance.toString()),
         new BigNumber(usdtBalance.toString()),
      ];

      const [fromBalance, toBalance, usdtBal] = [
         ethBalanceBN.dividedBy(new BigNumber(10).pow(18)).toString(),
         swagBalanceBN.dividedBy(new BigNumber(10).pow(18)).toString(),
         usdtBalanceBN.dividedBy(new BigNumber(10).pow(6)).toString(),
      ];

      setFrombalance(fromBalance);
      setTobalance(toBalance);
      setUsdtbalance(usdtBal)
   };


   const approveIfNeeded = async (fromAmount, data) => {
      try {
         const checkingAllowance = await usdtContract.methods.allowance(address, ContractAddress?.ico).call();
         const allowanceCheck = Number(checkingAllowance) / Math.pow(10, +18);
         if (+(allowanceCheck) < +(Number(data))) {
            await usdtContract.methods.approve(ContractAddress?.ico, fromAmount?.toString()).send({ from: address });
         }
      } catch (err) {
         setLoading(false)
      }
   };


   const [amt, setAmt] = useState('')
   const toamtDebounce = useDebounce(amt)
   const [feeamount, setFeeamount] = useState()
   const [userget, setUserget] = useState()

   useEffect(() => {
      if (toamtDebounce && selectedCurrency) {
         getToAmount()
      }

      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [toamtDebounce])


   const getToAmount = async (value) => {
      try {
         setLoading(true);
         const obj = {
            currency: selectedCurrency,
            amount: toamtDebounce,
         };
         const toamount = await getSwapPriceMutation.mutateAsync(obj);
         if (toamount.status) {
            setLoading(false);
            const checkfee = Number(toamount?.SwagPrice) * (getFee?.fee?.adminFeePercentage / 100)
            setFeeamount(checkfee)
            setValue("toAmount", Number(toamount?.SwagPrice));
            setUserget(Number(toamount?.SwagPrice) - checkfee)
            setValue("fromAmount", Number(toamount?.SwagAmount))
         } else {
            setLoading(false);
            setValue("toAmount", 0);
            toast.error(toamount?.message);
         }
      } catch (error) {

      } finally {
         setLoading(false);
      }
   };

   const onSubmit = async (data) => {
      setLoading(true);

      try {
         const bal = await balanceMutation.mutateAsync({ "amount": userget });
         if (!bal.status) {
            toast.error(bal.message);
            return setLoading(false);
         }

         if (networks?.id !== chainId.HOLSEKY) {
            await switchNetworkAsync();
         }

         const fromAmount = getAmount(data.fromAmount, selectedCurrency);
         const toAmount = Math.floor(userget * 1e18);
         const value = selectedCurrency === "ETH" ? fromAmount : "0";
         const tknAddr = getTokenAddress(selectedCurrency);

         const block = await getExpiryBlock();

         if (selectedCurrency === "USDT") {
            try {
               await approveIfNeeded(fromAmount, userget);
            }
            catch (err) {
               setLoading(false)
               return
            }
         }

         const obj = generateEncryptedData(address, tknAddr, fromAmount, toAmount, block);

         const Hashdata = await signatureMutation.mutateAsync(obj);
         if (Hashdata?.status) {
            const obj = {
               "Hashdata": Hashdata,
               "tknAddr": tknAddr,
               "fromAmount": fromAmount,
               "toAmount": toAmount,
               "block": block,
               "value": value,
               "data": data,
               "address": address,
               "selectedCurrency": selectedCurrency,
               "feeAmount": feeamount,
               "feePercentage": getFee?.fee?.adminFeePercentage,
               "totalAmount": data.toAmount
            }
            await handleTokenPurchase(obj);
         } else {
            toast.error(Hashdata.message);
            setLoading(false);
         }
      } catch (err) {
         setLoading(false);
      }
   };

   const getAmount = (amount, currency) => currency === "ETH" ? amount * 1e18 : amount * 1e6;

   const getTokenAddress = (currency) =>
      currency === "ETH"
         ? "0x0000000000000000000000000000000000000000"
         : ContractAddress?.usdttokenAddr;

   const getExpiryBlock = async () => {
      const block = await Icocontract.methods.expiryBlock().call();
      const currentBlockNumber = await web3.eth.getBlockNumber();
      return Number(currentBlockNumber) + (Number(block) - 1);
   };

   const generateEncryptedData = (address, tknAddr, fromAmount, toAmount, block) => ({
      "cllcbwxr": encrypt(address),
      "tekfyutnd": encrypt(tknAddr),
      "perklfiue": encrypt(fromAmount.toString()),
      "ancvret": encrypt(toAmount.toString()),
      "lbdlowctek": encrypt(block.toString())
   });

   const handleTokenPurchase = async (obj) => {
      const sig = decrypt(obj?.Hashdata?.data);
      const buy = await Icocontract.methods
         .buy(obj?.tknAddr, obj?.fromAmount.toString(), obj?.toAmount.toString(), obj?.block.toString(), sig)
         .send({ from: obj?.address, value: obj?.value });

      const buyData = {
         "address": obj?.address,
         "fromCurrency": obj?.selectedCurrency,
         "toCurrency": "Swag",
         "fromAmount": obj?.data.fromAmount,
         "toAmount": userget,
         "txnHash": buy.transactionHash,
         "feeAmount": feeamount,
         "feePercentage": getFee?.fee?.adminFeePercentage,
         "totalAmount": obj?.totalAmount
      };

      const buyToken = await buytokenMutation.mutateAsync(buyData);
      if (buyToken.status) {
         queryClient.refetchQueries('ico-History');
         toast.success("Success! Your token purchase has been completed successfully.");
         setAmt('')
         reset();
         setUserget('')
      } else {
         toast.error(buyToken.message);
      }
      setLoading(false);
   };

   const [done, setDone] = useState(false)

   const copyuserHash = async (data) => {
      setDone(data)
      await copyToClipboard(data)
      toast.success("Transaction hash copied")
      setTimeout(() => {
         setDone()
      }, 800)
   }


   const renderTableRows = () => {
      const rows = [];

      if (isLoading) {
         rows.push(<TransferHistorySkeleton key="isLoading" />);
      } else if (getHistory?.data?.length > 0) {
         getHistory?.data?.forEach((transaction, i) => {
            rows.push(
               <tr key={transaction.id || i}>
                  <td>{page === 1 ? i + 1 : (page - 1) * 10 + (i + 1)}</td>
                  <td>
                     <span className="tblIgTx">
                        <img src={transaction?.fromCurrency === "ETH" ? eth : tether} alt="ethereum" className="img-fluid" loading="lazy" />
                        <span>{parseFloat(transaction?.fromAmount?.toFixed(6))} {transaction?.fromCurrency}</span>

                     </span>
                  </td>
                  <td>
                     <span className="tblIgTx">
                        <img src={swag} alt="swag" className="img-fluid" loading="lazy" />
                        <span>{parseFloat(transaction?.toAmount)} SWAG</span>
                     </span>
                  </td>
                  <td>
                     <span className="tblIgTx">
                        <span>{transaction?.feePercentage}</span>
                     </span>
                  </td>
                  <td>
                     <span className="tblIgTx">

                        {transaction.txnHash ?
                           transaction.txnHash?.slice(0, 8) + "..." + transaction.txnHash?.slice(40, 45) : "-"}
                        {done === transaction.txnHash ?
                           <Check size={20} />
                           :
                           <Copy onClick={() => copyuserHash(transaction.txnHash)} size={20} style={{ cursor: "pointer", marginLeft: "5px", color: "white" }} />}
                        <a
                           href={transactionurl["holesky"] + transaction.txnHash}
                           target="_blank"
                           rel="noopener noreferrer"
                           style={{ color: "white" }}
                           className='ml-2'
                        >
                           {transaction.txnHash ? <img src={redirect} alt="redirect" className="img-fluid" width="20px" loading="lazy" /> : ""}
                        </a>

                     </span>
                  </td>
                  <td>
                     {moment(transaction?.createdAt).format('MMM Do YY, h:mm a')}
                  </td>
                  <td className="txGr">
                     Completed
                  </td>
               </tr>
            );
         });
      } else {
         rows.push(
            <tr key="no-data">
               <td colSpan={7}><Nodatafound message="No Transactions found." /></td>
            </tr>
         );
      }

      return rows;
   };

   const getBuyButton = () => {
      if (!isConnected) {
         return (
            <button className="btn CmnBtn Btn145-45" onClick={() => navigate('/connect-wallet')}>
               Buy Token
            </button>
         );
      }

      if (toamtDebounce === 0) {
         return <ButtonLoader />;
      }
      const isDisabled =
         watchfromAmount === "0" ||
         watchfromAmount === "" ||
         watchtoAmount === 0 ||
         watchtoAmount === 0 ||
         errors?.fromAmount?.message === "Insufficient balance" ||
         errors?.fromAmount?.message === "Maximum amount is 100000";

      return (
         <button className="btn CmnBtn Btn145-45" disabled={isDisabled}>
            Buy Token
         </button>
      );
   };


   return (
      <>
         {(loading || feeloading) && <WaitingLoader />}
         <div className="byTkPg InrTpSpc">
            <div className="pgBg" />
            <div className="container">

               <div className="byTkPgHd">
                  <span>Buy Token</span>
               </div>

               <div className="byTkFrm">
                  <div className="byTkFrmLn" />
                  <form onSubmit={handleSubmit(onSubmit)}>

                     <div className="byTkFrmR">

                        <div className="byTkFrmC">

                           <div className="byTkFrmHd">
                              From
                           </div>

                           <div className="byTkFrmBd">
                              <div className="byTkFrmBdLb">Token</div>
                              <UncontrolledDropdown>
                                 <DropdownToggle color="" className="btn" caret>
                                    <span className="cnIgTx">
                                       <img src={selectedCurrency === "ETH" ? eth : tether} alt={'tether'} className="img-fluid" loading="lazy" />
                                       <span>{selectedCurrency}</span>
                                    </span>
                                 </DropdownToggle>
                                 <DropdownMenu>
                                    {Currency?.map((data, index) => (
                                       <DropdownItem onClick={() => handleCurrencyChange(data.name)} key={data.id || index}>
                                          <span className="cnIgTx">
                                             <img src={data?.img} alt={'swag'} className="img-fluid" loading="lazy" />
                                             <span>{data?.name}</span>
                                          </span>
                                       </DropdownItem>
                                    ))}

                                 </DropdownMenu>
                              </UncontrolledDropdown>
                           </div>

                           <div className="byTkFrmFt">
                              <div className="byTkInfoR">
                                 <div className="byTkInfoTx">
                                    You Send
                                 </div>

                                 <div className="byTkInfoTx">
                                    Balance: <span>{selectedCurrency === "ETH" ? formatBalance(+frombalance) || 0 : formatBalance(+usdtbalance) || 0}</span>
                                 </div>
                              </div>

                              <div className="byTkBln">
                                 <Controller
                                    name="fromAmount"
                                    control={control}
                                    defaultValue=""
                                    render={({ field }) => (
                                       <input
                                          {...field}
                                          type="number"
                                          className={`form-control ${errors.fromAmount ? 'is-invalid' : ''}`}
                                          id="fromAmount"
                                          placeholder="0"
                                          autoComplete="off"
                                          inputMode="decimal"
                                          step="0.01"
                                          min="0"
                                          onWheel={(e) => e.target.blur()}
                                          onChange={e => {
                                             const value = e.target.value;
                                             setAmt(value);
                                             const regex = /^\d*(\.\d{0,6})?$/;
                                             if (regex.test(value) || value === "") {
                                                field.onChange(value);
                                                setValue('toAmount', 0)
                                             }

                                          }}
                                          onKeyDown={(e) => {
                                             if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                                                e.preventDefault();
                                             }
                                          }}
                                       />
                                    )}
                                 />
                              </div>
                              {errors.fromAmount && <div className="mb-3" style={{ color: "red" }}>{errors.fromAmount.message}</div>}
                           </div>
                        </div>

                        <div className="byTkFrmC">
                           <div className="byTkFrmHd">
                              To
                           </div>

                           <div className="byTkFrmBd">
                              <div className="byTkFrmBdLb">Token</div>
                              <div className="byTkFrmBdCnDtls">
                                 <span className="cnIgTx">
                                    <img src={swag} alt={'swag'} className="img-fluid" loading="lazy" />
                                    <span>Swag Gold</span>
                                 </span>
                              </div>
                           </div>

                           <div className="byTkFrmFt">
                              <div className="byTkInfoR">
                                 <div className="byTkInfoTx">
                                    You Receive
                                 </div>

                                 <div className="byTkInfoTx">
                                    Balance: <span>{formatBalance(+tobalance) || 0}</span>
                                 </div>
                              </div>

                              <div className="byTkBln">
                                 <Controller
                                    name="toAmount"
                                    control={control}
                                    defaultValue={getValues('toAmount')}
                                    render={({ field }) => (
                                       <input
                                          {...field}
                                          type="number"
                                          className='form-control'
                                          id="toAmount"
                                          inputMode="decimal"
                                          placeholder="0"
                                          disabled
                                       />
                                    )}
                                 />
                              </div>
                              <div className="mt-2 d-flex flex-wrap" style={{ justifyContent: "space-between" }}>
                                 <div className="byTkInfoTx">
                                    Fee
                                 </div>

                                 <div className="byTkInfoTx">
                                    <span>{getFee?.fee?.adminFeePercentage} (%)</span>
                                 </div>
                              </div>
                              {userget > 0 &&
                                 <div className="mt-2 d-flex flex-wrap" style={{ justifyContent: "space-between" }}>
                                    <div className="byTkInfoTx">
                                       User Get
                                    </div>

                                    <div className="byTkInfoTx">
                                       <span>{userget}</span>
                                    </div>
                                 </div>}
                           </div>

                        </div>

                     </div>

                     <div className="byTkFrmSbm">
                        {getBuyButton()}
                     </div>
                  </form>
               </div>


               <div className="byHis">
                  <div className="inSecTl">
                     Buy History
                  </div>

                  <div className="byHisSrh">
                     <div className="input-group">
                        <input type="text" className="form-control" placeholder="Search by hash" onChange={(e) => setSearch(e.target.value)} />
                        <button className="btn">
                           <img src={searchNormal} alt="search-normal" className="img-fluid" loading="lazy" />
                        </button>
                     </div>
                  </div>

                  <div className="byHisTbl">
                     <table>
                        <thead>
                           <tr>
                              <th>S.no</th>
                              <th>From</th>
                              <th>To</th>
                              <th>Fee (%)</th>
                              <th>Transaction Hash</th>
                              <th>Date & Time</th>
                              <th>Status</th>
                           </tr>
                        </thead>
                        <tbody>
                           {renderTableRows()}
                        </tbody>
                     </table>
                  </div>

                  <Pagination
                     total={getHistory?.count}
                     current={page}
                     size={size}
                     onPageChange={no => setPage(no)}
                  />
               </div>

            </div>
         </div>
         <Footer />
      </>
   )
}
export default BuyToken;