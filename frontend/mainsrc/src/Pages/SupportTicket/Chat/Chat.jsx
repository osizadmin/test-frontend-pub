import { useEffect, useRef, useState } from "react";
import { Table } from "reactstrap";
import suptStyle from "./chat.module.scss";
import user from "./assets/user.svg";
import logo from "./assets/logo.svg";
import add from "./assets/add.svg";
import send from "./assets/send.svg";
import { useGetSingleTicketHistory, useSupportTicket } from "../api/supportApi";
import { WaitingLoader } from "../../../Loader/buttonLoad";
import { useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import { queryClient } from "../../../config";
import { useToast } from "../../../hook/usetoast";
import { ChevronLeft, X } from "lucide-react";

const Chat = () => {

    const { id } = useParams()
    const navigate = useNavigate()
    const { data: getSingledata, isLoading } = useGetSingleTicketHistory({ id })
    const editticket = useSupportTicket()
    const toast = useToast()
    const [loading, setLoading] = useState(false)
    const [text, setText] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const chatContainerRef = useRef(null);
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTo({
                top: chatContainerRef.current.scrollHeight,
                behavior: 'smooth', // Smooth scrolling
            });
        }
    }, [getSingledata?.data?.support]); // Trigger on support list or messages change


    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file?.type.startsWith("image/")) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        } else {
            alert("Please select a valid image file.");
            e.target.value = null; // reset the input
        }
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
    };

    const handleSend = async () => {
        setLoading(true)

        const formData = new FormData();
        formData.append('issueDetails', text);
        formData.append('category', getSingledata?.data?.category)
        formData.append('ticketId', getSingledata?.data?.ticketId)
        if (image) {
            formData.append('image', image);
        }

        try {
            const response = await editticket.mutateAsync(formData)
            if (response.status) {
                queryClient?.refetchQueries('single-detail')
                toast.success(response.message)
                setLoading(false)
            }
            else {
                toast.error(response.message)
                setLoading(false)

            }
            // Clear inputs
            setText('');
            removeImage();

        } catch (error) {
            console.error('Sending failed:', error);
        }
    };

    const [previewImage, setPreviewImage] = useState(null);

    const openPreview = (img) => setPreviewImage(img);
    const closePreview = () => setPreviewImage(null);

    let statusClassName;
    const status = getSingledata?.data?.status;

    if (status === 'new') {
        statusClassName = suptStyle.open;
    } else if (status === 'pending') {
        statusClassName = suptStyle.inProgress;
    } else {
        statusClassName = suptStyle.solved;
    }
    return (
        <section className={suptStyle.suptSec}>
            {(isLoading || loading) && <WaitingLoader />}

            <div className="container mt-5">

                <h1 className={suptStyle.suptSecTlt}> <ChevronLeft size={30} style={{ cursor: "pointer" }} onClick={() => navigate('/support-ticket')} />Support Ticket</h1>

                <div className={suptStyle.suptBg}>
                    <Table borderless responsive>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Subject</th>
                                <th>Created</th>
                                <th>Last Activity</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{getSingledata?.data?.ticketId}</td>
                                <td className={suptStyle.contWidth}>{getSingledata?.data?.category}</td>
                                <td>{moment(getSingledata?.data?.createdAt).format('MMM Do YY, h:mm a')}</td>
                                <td>{moment(getSingledata?.data?.updatedAt).format('MMM Do YY, h:mm a')}</td>
                                <td>
                                    <button
                                        className={statusClassName}
                                        style={{ textTransform: "capitalize" }}>
                                        {getSingledata?.data?.status}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                </div>

                <div
                    className={suptStyle.chatWrapper}
                >
                    <div className={suptStyle.scrlDiv}>
                        {/* Loop Through Support Chats */}
                        {getSingledata?.data?.support?.map((item, index) => {
                            const isUser = item.sender === 'user';

                            return (

                                <div
                                    key={index || item.id}
                                    className={`${suptStyle.chatItem} ${isUser ? suptStyle.question : suptStyle.answer}`}
                                >
                                    {isUser ? (
                                        <>
                                            <div className={suptStyle.chatBubble}>
                                                <p>{item.comments}</p>

                                                {Array.isArray(item.images) && item.images.length > 0 && (
                                                    <div className={suptStyle.imageGrid}>
                                                        {item.images.map((img, idx) =>
                                                            img.url ? (
                                                                <div key={idx || img.id} className={suptStyle.imageThumb}>
                                                                    <button
                                                                        onClick={() => openPreview(img)}
                                                                        className={suptStyle.chatImageBtn}
                                                                        style={{ padding: 0, border: "none", background: "none", cursor: "pointer" }}
                                                                        aria-label={`Preview attachment ${idx + 1}`}
                                                                    >
                                                                        <img
                                                                            src={img.url}
                                                                            alt={`Attachment ${idx + 1}`}
                                                                            className={suptStyle.chatImage}
                                                                            width="100" loading="lazy" 
                                                                        />
                                                                    </button>
                                                                    {img.comment && <p className="small mt-1">{img.comment}</p>}
                                                                </div>
                                                            ) : null
                                                        )}
                                                    </div>
                                                )}

                                                {previewImage && (
                                                    <div className={suptStyle.previewOverlay}>
                                                        <div className={suptStyle.previewPopup}>
                                                            <button className={suptStyle.closeBtn} onClick={closePreview}>
                                                                <X size={28} />
                                                            </button>
                                                            <img
                                                                src={previewImage.url}
                                                                alt="Preview"
                                                                className={suptStyle.previewImage} loading="lazy" 
                                                            />
                                                            {previewImage.comment && <p className="mt-2 text-center">{previewImage.comment}</p>}
                                                        </div>
                                                    </div>
                                                )}

                                                <span className={suptStyle.timestamp}>
                                                    {moment(item.createdAt).format('MMM Do YY, h:mm a')}
                                                </span>
                                            </div>
                                            <img src={user} alt="User" className={suptStyle.profilePic} loading="lazy" />
                                        </>
                                    ) : (
                                        <>
                                            <img src={logo} alt="Admin" className={suptStyle.logoIcon} loading="lazy" />
                                            <div className={suptStyle.chatBubble}>
                                                <p>{item.comments}</p>

                                                {/* Safe Image Check */}
                                                {Array.isArray(item.images) && item.images.length > 0 && (
                                                    <div className={suptStyle.imagePreview}>
                                                        {item.images.map((img, idx) => (
                                                            img.url ? (
                                                                <div key={idx || img.id}>
                                                                    <img
                                                                        src={img.url}
                                                                        alt={`Attachment ${idx + 1}`}
                                                                        className={suptStyle.chatImage} loading="lazy" 
                                                                    />
                                                                    {img.comment && <p>{img.comment}</p>}
                                                                </div>
                                                            ) : null
                                                        ))}
                                                    </div>
                                                )}

                                                <span className={suptStyle.timestamp}>
                                                    {moment(item.createdAt).format('MMM Do YY, h:mm a')}
                                                </span>
                                            </div>
                                        </>
                                    )}
                                </div>

                            );
                        })}
                    </div>

                    {getSingledata?.data?.status !== "closed" &&
                        <div className={suptStyle.askBox} style={{ position: 'relative' }}>

                            {/* Image Preview as Popup on top of askBox */}
                            {imagePreview && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '-70px', // Position above the input box
                                        left: '10px', // Adjust as needed
                                        backgroundColor: '#fff',
                                        padding: '5px',
                                        borderRadius: '5px',
                                        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                                        zIndex: 1000,
                                        display: 'inline-block'
                                    }}
                                >
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        style={{
                                            width: '50px',
                                            height: '50px',
                                            objectFit: 'cover',
                                            borderRadius: '4px'
                                        }} loading="lazy" 
                                    />
                                    <button
                                        onClick={removeImage}
                                        style={{
                                            position: 'absolute',
                                            top: '-5px',
                                            right: '-5px',
                                            background: '#f44336',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '50%',
                                            width: '20px',
                                            height: '20px',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            lineHeight: '20px',
                                            textAlign: 'center',
                                            padding: 0
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            )}

                            {/* Upload Button */}
                            <label className={suptStyle.addBtn}>
                                <img src={add} alt="Add" loading="lazy" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ display: 'none' }} loading="lazy" 
                                />
                            </label>

                            {/* Text Input */}
                            <input
                                type="text"
                                placeholder="Ask Me"
                                className={suptStyle.askInput}
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && (text.trim() || image)) {
                                        handleSend();
                                    }
                                }}
                            />

                            {/* Send Button */}
                            <button
                                onClick={handleSend}
                                disabled={!text.trim() && !image}
                                style={{
                                    cursor: !text.trim() && !image ? 'not-allowed' : 'pointer',
                                    opacity: !text.trim() && !image ? 0.5 : 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <img src={send} alt="Send" loading="lazy" />
                            </button>
                        </div>
                    }


                </div>
            </div>
        </section>
    );
};

export default Chat;
