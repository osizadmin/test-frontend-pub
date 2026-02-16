import { useState } from "react";
import { FormGroup, Input, Table } from "reactstrap";
import suptStyle from "./support.module.scss";
import plus from "./assets/plus.svg";
import { useGetTicketHistory } from "../api/supportApi";
import { WaitingLoader } from "../../../Loader/buttonLoad";
import Pagination from "../../../pagination/Pagination";
import moment from "moment";
import Nodatafound from "../../Nodata/Nodatafound";
import { TransferHistorySkeleton } from "../../../Loader/skeleton";
import { useDebounce } from "../../../hook/debounce";
import searchNormal from "../../../assets/images/search-normal.svg"

const SupportTicket = () => {

    const [page, setPage] = useState(1);
    const size = 10;
    const [search, setSearch] = useState("");
    const searchtrans = useDebounce(search);
    const [status, setStatus] = useState("all");

    const handleChange = async (e) => {
        const selectedStatus = e.target.value;
        setStatus(selectedStatus);
    };

    const { data: getTicketHistory, isLoading } = useGetTicketHistory({
        page,
        size,
        search: searchtrans,
        status: status
    })


    const renderTableRows = () => {
        const rows = [];

        if (isLoading) {
            rows.push(<TransferHistorySkeleton key="isLoading" />);
        } else if (getTicketHistory?.data?.length > 0) {
            getTicketHistory.data.forEach((ticket, index) => {
                let statusClass;
                if (ticket.status === "new") {
                    statusClass = suptStyle.open;
                } else if (ticket.status === "pending") {
                    statusClass = suptStyle.inProgress;
                } else {
                    statusClass = suptStyle.solved;
                }

                rows.push(
                    <tr key={index || ticket.id}>
                        <td>{ticket.ticketId}</td>
                        <td className={suptStyle.contWidth}>{ticket.category}</td>
                        <td>{moment(ticket?.createdAt).format("MMM Do YY, h:mm a")}</td>
                        <td>{moment(ticket?.updatedAt).format("MMM Do YY, h:mm a")}</td>
                        <td>
                            <a
                                href={`/chat/${ticket?.ticketId}`}
                                className={`${suptStyle.button} ${statusClass}`}
                                style={{ textTransform: "capitalize" }}
                            >
                                {ticket.status}
                            </a>
                        </td>
                    </tr>
                );
            });
        } else {
            rows.push(
                <tr key="no-data">
                    <td colSpan={5}>
                        <Nodatafound message="No Ticket Created." />
                    </td>
                </tr>
            );
        }

        return rows;
    };



    return (
        <section className={suptStyle.suptSec}>
            {isLoading && <WaitingLoader />}
            <div className="container">
                <div className="mt-5">
                    <h1 className={suptStyle.suptSecTlt}>Support Ticket</h1>
                    <div className="mt-5">
                        <div className="row justify-content-between">
                            <div className="col-lg-4">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <FormGroup style={{ position: "relative" }}>
                                            <Input
                                                id="exampleSearch"
                                                name="search"
                                                placeholder="Search"
                                                type="search"
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                style={{
                                                    paddingRight: "40px" // space for the icon
                                                }}
                                            />
                                            <img
                                                src={searchNormal}
                                                alt="search icon"
                                                style={{
                                                    position: "absolute",
                                                    right: "10px",
                                                    top: "50%",
                                                    transform: "translateY(-50%)",
                                                    height: "20px",
                                                    width: "20px",
                                                    pointerEvents: "none"
                                                }} loading="lazy" 
                                            />
                                        </FormGroup>
                                    </div>
                                    <div className="col-lg-6">
                                        <FormGroup>
                                            <Input
                                                id="exampleSelect"
                                                name="select"
                                                type="select"
                                                value={status}
                                                onChange={handleChange}
                                            >
                                                <option value="all">All</option>
                                                <option value="new">New</option>
                                                <option value="pending">Pending</option>
                                                <option value="closed">Closed</option>
                                            </Input>
                                        </FormGroup>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3">
                                <div className="mt-lg-0 mt-3">
                                    <a className={suptStyle.cretBtn} href="/create-ticket">
                                        <img src={plus} alt="Plus icon" className="img-fluid me-2" loading="lazy" />{' '}
                                        Create a Ticket
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={suptStyle.suptBg}>
                        <Table borderless responsive>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Category</th>
                                    <th>Created</th>
                                    <th>Last Activity</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {renderTableRows()}
                            </tbody>
                        </Table>

                        {/* Pagination Controls */}
                        {getTicketHistory && getTicketHistory?.data?.length > 0 &&
                            <div className="d-flex justify-content-center mt-3">
                                <Pagination
                                    total={getTicketHistory?.count}
                                    current={page}
                                    size={size}
                                    onPageChange={no => setPage(no)}
                                />
                            </div>


                        }
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SupportTicket;
