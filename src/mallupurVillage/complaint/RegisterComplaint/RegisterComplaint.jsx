
import { useEffect, useState } from "react";
import "./RegisterComplaint.scss";
import SelectInput from "../../reuseableCopmonent/SelectInput/SelectInput";
import { categoryOptions, priorityOptions, statusOption } from "./option.js";
import Input from "../../reuseableCopmonent/Input";
import TextAreaInput from "../../reuseableCopmonent/TextAreaInput/TextAreaInput.jsx";
import useValidation from "../../loginsign/useValidation.js";
import { getComplaintById, getUpdateComplaintById, registerComplaint } from "../../../api/apiService.js";
import { useAlert } from "../../../contextApi/AlertContext.jsx";
import Loading from "../../loader/Loading.jsx";
import { useNavigate, useParams } from "react-router";
import BackButton from "../../reuseableCopmonent/BackButton/BackButton.jsx";
import Button from "../../reuseableCopmonent/Button/Button.jsx";
import Loader from "../../reuseableCopmonent/loader/Loader.jsx";
const validationRules = {
    title: {
        required: true,
        requiredMessage: "Title is required",
    },

    description: {
        required: true,
        requiredMessage: "description is required",

        minLength: 5,
        minLengthMessage:
            "description must be at least 5 characters",
    },

    category: {
        required: true,
        requiredMessage: "category is required"
    },

    location: {
        required: true,
        requiredMessage: "Location is required"
    },

    priority: {
        required: true,
        requiredMessage: "priority is required",
    }
};

const RegisterComplaint = () => {
    const [error, setError] = useState({});
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        location: "",
        priority: "",
        status: "" || "pending"
    });

    const [loading, setLoading] = useState(false);

    const validation = useValidation(formData, validationRules);

    const { showAlert } = useAlert();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    useEffect(() => {
        if (isEditMode) {
            fetchComplaintById();
        }
    }, [id]);

    const fetchComplaintById = async () => {
        try {
            setLoading(true);

            const resp = await getComplaintById(id);
            if (resp?.status === 200) {
                const data = resp?.data;
                setFormData({
                    title: data?.title || "",
                    description: data?.description || "",
                    category: data?.category || "",
                    location: data?.location || "",
                    priority: data?.priority || "",
                    status: data?.status || "pending"
                });
            }

        } catch (err) {
            console.log("error", err);
            showAlert({
                message: err?.msg || "Something wents wrong",
                duration: 3000,
                severity: "error",
                variant: "filled",
            });
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErr = validation();
        setError(validationErr);

        if (Object.keys(validationErr).length > 0) {
            return;
        }

        try {
            setLoading(true);

            let resp;

            if (isEditMode) {
                resp = await getUpdateComplaintById(id, formData);
            } else {
                resp = await registerComplaint(formData);
            }

            if (
                (isEditMode && resp?.status === 200) ||
                (!isEditMode && resp?.status === 201)
            ) {
                showAlert({
                    message: isEditMode
                        ? "Complaint updated successfully!"
                        : "Complaint created successfully!",
                    duration: 3000,
                    severity: "success",
                    variant: "filled",
                });
                navigate("/services/complaint/my");
            }

        } catch (error) {
            showAlert({
                message: error?.response?.data || "something went wrong",
                duration: 3000,
                severity: "error",
                variant: "filled",
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="complaint-page">
            <div className="container">

                <div className="complaint-header">
                    <div>
                        <span className="complaint-badge">Citizen Service</span>
                        <h1>Register a Complaint</h1>
                        <p> Village related problem ko register karein. </p>
                    </div>
                    <div>
                        <BackButton />
                    </div>
                </div>

                {/* Form Card */}
                <div className="complaint-card_2">

                    <form onSubmit={handleSubmit}>

                        <Input
                            label="Complaint Title"
                            name="title"
                            placeholder="Enter your title"
                            value={formData.title}
                            onChange={handleChange}
                            error={error.title}
                        //required

                        />

                        {/* Description */}
                        <TextAreaInput
                            label="Description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Problem ke baare mein detail mein batayein..."
                            rows={5}
                            //required
                            error={error.description}
                        />

                        {/* Category + Priority */}
                        <div className="form-row">

                            <SelectInput
                                label="Category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                options={categoryOptions}
                                placeholder="Select Category"
                                //required
                                error={error?.category}
                            />
                            <SelectInput
                                label="Priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                options={priorityOptions}
                                placeholder="Select Priority"
                                //required
                                error={error?.priority}
                            />

                        </div>

                        {/* Location */}

                        <div className="form-row">
                            <Input
                                label="Location"
                                name="location"
                                placeholder="Enter your location"
                                value={formData.location}
                                onChange={handleChange}
                                error={error.location}
                            // required

                            />

                            {isEditMode &&
                                <SelectInput
                                    label="Status"
                                    name="status"
                                    value={formData?.status}
                                    onChange={handleChange}
                                    options={statusOption}
                                    placeholder="Select status"
                                    //required
                                    error={error?.status}
                                />
                            }
                        </div>

                        <Button
                            text={isEditMode ? "Update Complaint" : "Register Complaint"}
                            type="submit"
                            loading={loading}
                            loadingElement={<Loader size={22} color="white" />}
                        />

                    </form>
                </div>

                <p className="form-note">
                    Please provide accurate information so that your complaint can be
                    resolved quickly.
                </p>

            </div>
        </section>
    );
};

export default RegisterComplaint;
