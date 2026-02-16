
import suptStyle from "./contact.module.scss";
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, Col, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { useContactForm } from "./api/contactApi";
import { WaitingLoader } from "../../Loader/buttonLoad";
import { useToast } from "../../hook/usetoast";
import { useState } from "react";

const schema = yup.object().shape({
    firstname: yup.string().required('First Name is required'),
    lastname: yup.string().required('Last Name is required'),
    email: yup.string().email('Invalid email format').required('Email is required'),
    message: yup.string().required('Message is required'),
});

const ContactUs = () => {

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting, isValid },
        reset,
    } = useForm({
        resolver: yupResolver(schema),
        mode: 'onChange',
        defaultValues: {
            firstname: '',
            lastname: '',
            email: '',
            message: '',
        },
    });
    const [loading, setLoading] = useState(false)
    const contactMutation = useContactForm()
    const toast = useToast();


    const onSubmit = async (data) => {
        console.log('Form Submitted:', data);
        const response = await contactMutation.mutateAsync(data)
        if (!response?.status) {
            setLoading(false)
            return toast.error(response?.error?.data?.message)
        }
        toast.success(response?.message)
        setLoading(false)
        reset();
    };

    return (
        <section className={suptStyle.cretSec}>
            {loading && <WaitingLoader/>}
            <div className="container">
                <h1 className={suptStyle.cretSecTlt}>Contact Us</h1>
                <p className={suptStyle.cretSecCnt}>Reach out to our team with your inquiries or feedback about SWAG Gold at admin@swagg.gold</p>
                <div className={suptStyle.suptBg}>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label>First Name</Label>
                                    <Controller
                                        name="firstname"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter Your First Name"
                                                invalid={!!errors.firstname}
                                            />
                                        )}
                                    />
                                    {errors.firstname && <p className="text-danger">{errors.firstname.message}</p>}
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label>Last Name</Label>
                                    <Controller
                                        name="lastname"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter Your Last Name"
                                                invalid={!!errors.lastname}
                                            />
                                        )}
                                    />
                                    {errors.lastname && <p className="text-danger">{errors.lastname.message}</p>}
                                </FormGroup>
                            </Col>

                            <Col md={12}>
                                <FormGroup>
                                    <Label>Email ID</Label>
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field }) => (
                                            <Input
                                                {...field}
                                                placeholder="Enter Your Email Id"
                                                type="email"
                                                invalid={!!errors.email}
                                            />
                                        )}
                                    />
                                    {errors.email && <p className="text-danger">{errors.email.message}</p>}
                                </FormGroup>
                            </Col>

                            <Col md={12}>
                                <FormGroup>
                                    <Label>Message</Label>
                                    <Controller
                                        name="message"
                                        control={control}
                                        render={({ field }) => (
                                            <textarea
                                                {...field}
                                                placeholder="Enter Your Message"
                                                rows="4"
                                                className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                                            />
                                        )}
                                    />
                                    {errors.message && <p className="text-danger">{errors.message.message}</p>}
                                </FormGroup>
                            </Col>
                        </Row>

                        <Button
                            type="submit"
                            className={`${suptStyle.sbtBtn} mt-3`}
                            disabled={!isValid || isSubmitting}
                            style={{ cursor: 'pointer' }}
                        >
                            {isSubmitting ? 'Submitting...' : 'Submit'}
                        </Button>

                        <p className={suptStyle.subCnt}>Your privacy matters. We don’t share your information with third parties.</p>
                    </Form>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;


// <section className={suptStyle.cretSec}>
//     <div className="container">
//         <div>
//             <h1 className={suptStyle.cretSecTlt}>Contact Us</h1>
//             <p className={suptStyle.cretSecCnt}>Reach out to our team with your inquiries or feedback about SWAG Gold.</p>
//             <div className={suptStyle.suptBg}>
//                 <Form>
//                     <Row>
//                         <Col md={6}>
//                             <FormGroup>
//                                 <Label >
//                                     First Name
//                                 </Label>
//                                 <Input
//                                     name="firstname"
//                                     placeholder="Enter First Name"
//                                     type="text"
//                                 />
//                             </FormGroup>
//                         </Col>
//                         <Col md={6}>
//                             <FormGroup>
//                                 <Label >
//                                     Last Name
//                                 </Label>
//                                 <Input
//                                     name="lastname"
//                                     placeholder="Enter Last Name"
//                                     type="text"
//                                 />
//                             </FormGroup>
//                         </Col>
//                         <Col md={12}>
//                             <FormGroup>
//                                 <Label >
//                                     Email ID
//                                 </Label>
//                                 <Input
//                                     name="email"
//                                     placeholder="Enter Your Email Id"
//                                     type="email"
//                                 />
//                             </FormGroup>
//                         </Col>
//                         <Col md={12}>
//                             <FormGroup>
//                                 <Label >
//                                     Message
//                                 </Label>
//                                 <div>
//                                     <textarea
//                                         name="message"
//                                         placeholder="Enter Your Message"
//                                         type="textarea"
//                                         rows="4"
//                                     />
//                                 </div>

//                             </FormGroup>
//                         </Col>

//                     </Row>

//                     <Button className={`${suptStyle.sbtBtn} mt-3`}>
//                         Submit
//                     </Button>
//                     <p className={suptStyle.subCnt}>Your privacy matters. We don’t share your information with third parties.</p>
//                 </Form>
//             </div>
//         </div>
//     </div>
// </section>
