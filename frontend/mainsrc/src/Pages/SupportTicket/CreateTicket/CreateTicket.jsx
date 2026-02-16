import { useState, useRef } from "react";
import suptStyle from "./create.module.scss";
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import upload from "./assets/upload.svg"

import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useCreateTicket, useFetchCategory } from "../api/supportApi";
import { useToast } from "../../../hook/usetoast";
import { WaitingLoader } from "../../../Loader/buttonLoad";
import { ChevronLeft } from "lucide-react";


// Validation schema with Yup
const schema = Yup.object().shape({
    username: Yup.string().required('Username is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    subject: Yup.string().required('Subject is required'),
    issueDetails: Yup.string().required('Issue details are required'),
    image: Yup.mixed()
        .test("required", "Image is required", file => !!file)
        .required("Image is required"),
});


const CreateTicket = () => {

    const fileInputRef = useRef(null);

    const handleClick = () => {
        fileInputRef.current.click();
    };

    const [loading, setLoading] = useState(false)

    const [uploadedImage, setUploadedImage] = useState("")
    const { data: getCategory } = useFetchCategory();
    const createTicketMutation = useCreateTicket();
    const navigate = useNavigate()
    const toast = useToast()
    const {
        control,
        handleSubmit,
        formState: { errors },
        setError,
        setValue,
        clearErrors,
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            username: '',
            email: '',
            subject: '',
            issueDetails: '',
            image: null,
        },
    });


    const readFileAsync1 = (file) => {
        return new Promise(
            (resolve, reject) => {
                if (!file) return

                const reader1 = new FileReader()
                reader1.onload = () => {
                    resolve(reader1.result)
                }
                reader1.onerror = reject
                reader1.readAsDataURL(
                    file
                )
            }
        )
    }

    const handleImageValidation = async (e, fieldName = "image") => {
        try {
            const img = e.target.files[0];
            const reader = new FileReader();

            clearErrors(fieldName);
            setValue(fieldName, null);
            setUploadedImage(null); // update preview state

            reader.onload = (event) => {
                const bytes = new Uint8Array(event.target.result);
                const isValidType =
                    (bytes[0] === 0x89 && bytes[1] === 0x50) || // PNG
                    (bytes[0] === 0xFF && bytes[1] === 0xD8);   // JPG/JPEG

                if (!isValidType) {
                    setError(fieldName, { message: "Please select a valid JPG or PNG image." });
                    return;
                }

                const imgCheck = new Image();
                imgCheck.src = URL.createObjectURL(img);

                imgCheck.onload = async () => {
                    if (imgCheck.width >= 1 && imgCheck.height >= 1) {
                        if (img.size < 2 * 1024 * 1024) {
                            const base64Image = await readFileAsync1(img); // your utility
                            setUploadedImage(base64Image); // show preview
                            setValue(fieldName, img);
                        } else {
                            setError(fieldName, { message: "Image size must be less than 2MB." });
                        }
                    } else {
                        setError(fieldName, {
                            message: "Image dimensions must be at least 1 x 1 pixel."
                        });
                    }
                };

                imgCheck.onerror = () => {
                    setError(fieldName, { message: "Unable to read image dimensions." });
                };
            };

            reader.onerror = () => {
                setError(fieldName, { message: "File reading failed." });
            };

            reader.readAsArrayBuffer(img);
        } catch (error) {
            console.error(error);
        }
    };

    // Handle form submission
    const onSubmit = async (data) => {
        setLoading(true)
        console.log('Form Data:', data);
        const formData = new FormData();
        formData.append('userName', data.username);
        formData.append('email', data.email);
        formData.append('issueDetails', data.issueDetails);
        formData.append('category', data.subject)
        formData.append('image', data.image);

        let response = await createTicketMutation.mutateAsync(formData)
        console.log("response: ", response);
        if (!response?.status) {
            setLoading(false)
            return toast.error(response?.error?.data?.message)
        }
        toast.success(response?.message)
        setLoading(false)
        return navigate("/support-ticket")

    };


    return (
        <section className={suptStyle.cretSec}>
            {loading && <WaitingLoader />}
            <div className="container">
                <div className="mt-5">
                    <h1 className={suptStyle.cretSecTlt}><ChevronLeft size={30} style={{ cursor: "pointer" }} onClick={() => navigate('/support-ticket')} />Create Ticket</h1>
                    <div className={suptStyle.suptBg}>
                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <Row>
                                <Col md={6}>
                                    <FormGroup>
                                        <Label >
                                            Username
                                        </Label>

                                        <Controller
                                            name="username"
                                            control={control}
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    placeholder="Enter Your User Name"
                                                    invalid={!!errors.username}
                                                />
                                            )}
                                        />
                                        {errors.username && (
                                            <span className="text-danger">{errors.username.message}</span>
                                        )}
                                    </FormGroup>
                                </Col>
                                <Col md={6}>
                                    <FormGroup>
                                        <Label >
                                            Email ID
                                        </Label>
                                        <Controller
                                            name="email"
                                            control={control}
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    placeholder="Enter Your Email"
                                                    invalid={!!errors.email}
                                                />
                                            )}
                                        />
                                        {errors.email && (
                                            <span className="text-danger">{errors.email.message}</span>
                                        )}
                                    </FormGroup>
                                </Col>
                                <Col md={6}>
                                    <FormGroup>
                                        <Label >
                                            Category
                                        </Label>
                                        <Controller
                                            name="subject"
                                            control={control}
                                            rules={{ required: "Please select a Category." }}
                                            render={({ field }) => (
                                                <select {...field} className={`form-control ${errors.subject ? 'is-invalid' : ''}`} style={{ cursor: "pointer" }}>
                                                    <option value="">Select Category</option>
                                                    {getCategory?.data?.map((cat, idx) => (
                                                        <option key={idx || cat.id} value={cat.id}>{cat.name}</option>
                                                    ))}
                                                </select>
                                            )}
                                        />
                                        {errors.subject && (
                                            <span className="text-danger">{errors.subject.message}</span>
                                        )}
                                    </FormGroup>
                                </Col>
                                <Col md={6}>
                                    <FormGroup>
                                        <Label >
                                            Issue Details
                                        </Label>
                                        <Controller
                                            name="issueDetails"
                                            control={control}
                                            render={({ field }) => (
                                                <Input
                                                    {...field}
                                                    placeholder="Enter Your Issue Details"
                                                    invalid={!!errors.issueDetails}
                                                />
                                            )}
                                        />
                                        {errors.issueDetails && (
                                            <span className="text-danger">{errors.issueDetails.message}</span>
                                        )}
                                    </FormGroup>
                                </Col>
                                <Col md={6}>
                                    <FormGroup>
                                        <Label className="d-block">
                                            Upload image
                                        </Label>

                                        <button
                                            className={`${suptStyle.uploadBox} EpySty w-100`}
                                            onClick={handleClick}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    handleClick();
                                                }
                                            }}
                                            type="button"
                                            
                                        >

                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={(e) => handleImageValidation(e, "image")}
                                                className={suptStyle.hiddenInput} // visually hidden by CSS, but focusable
                                                accept=".png,.jpg,.jpeg"
                                            />

                                            <div className={suptStyle.uploadContent}>
                                                {uploadedImage ? (
                                                    <img src={uploadedImage} alt="Preview of uploaded" className="img-fluid mb-1" loading="lazy" />
                                                ) : (
                                                    <img src={upload} className="img-fluid mb-1" alt="Upload icon" loading="lazy" />
                                                )}
                                                <p className={suptStyle.uploadTitle}>Upload Image</p>
                                                <p className={suptStyle.uploadSub}>Image Support: PNG, JPG</p>
                                                <p className={suptStyle.uploadSub}>Max Size: 2MB</p>
                                                <p className={suptStyle.uploadClick}>Click to Upload</p>
                                            </div>

                                            <Controller
                                                name="image"
                                                control={control}
                                                rules={{ required: "Please upload an image." }}
                                                render={() => (
                                                    <input
                                                        type="file"
                                                        name="myfile"
                                                        className="d-none"
                                                        accept=".jpg,.png,.jpeg"
                                                        onChange={(e) => handleImageValidation(e, "image")}
                                                    />
                                                )}
                                            />
                                            {errors.image && (
                                                <span className="text-danger">{errors.image.message}</span>
                                            )}
                                        </button>


                                    </FormGroup>
                                </Col>
                            </Row>

                            <Button className={`${suptStyle.sbtBtn} mt-3`}>
                                Submit Ticket
                            </Button>
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CreateTicket;
