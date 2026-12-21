
import { useEffect, useState } from "react";
import DynamicForm from "../reuseableCopmonent/DynamicForm/DynamicForm";
import { getCreateNews, getNewsByID, getUpdateNews } from "../../api/apiService";
import { useAlert } from "../../contextApi/AlertContext";
import { useNavigate, useParams } from "react-router";
import { getImageSrc } from "../../utils/dateUtils";

const fields = [
    {
        name: "title",
        label: "Title",
        type: "text",
        placeholder: "Enter title",
        required: true,
        minLength: 2,
        maxLength: 60,
        fullWidth: false,
    },
    {
        name: "category",
        label: "Category",
        type: "select",
        placeholder: "Select category",
        required: true,
        options: [
            { label: "VILLAGE", value: "VILLAGE" },
            { label: "ROAD", value: "ROAD" },
            { label: "WATER", value: "WATER" },
        ],
    },
    {
        name: "description",
        label: "Description",
        type: "textarea",
        placeholder: "description...",
        rows: 4,
        maxLength: 500,
        fullWidth: true,
    },
    {
        name: "newsImage",
        label: "newsImage",
        type: "image",
        multiple: false,
        required: true,
        accept: "image/*",
        acceptedTypes: ["image/jpeg", "image/png", "image/webp"],
        maxSizeMB: 5,
        helperText: "JPG, PNG या WEBP; अधिकतम 5 MB",
        fullWidth: true,
    },
    {
        name: "sourceUrl",
        label: "SourceUrl",
        type: "text",
        placeholder: "Enter source url",
        fullWidth: true,
    },
];

function CreateNews() {
    const [loading, setLoading] = useState(false);
    const [initialValues, setInitialValues] = useState({
        title: "",
        category: "",
        description: "",
        sourceUrl: "",
        newsImage: null,
    });

    const [existingImage, setExistingImage] = useState("");

    const { showAlert } = useAlert();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    useEffect(() => {
        if (isEditMode) {
            fetchNewsById();
        }
    }, [id]);

    const fetchNewsById = async () => {
        try {
            setLoading(true);

            const resp = await getNewsByID(id);
            if (resp?.status === 200) {
                const news = resp?.data;

                setInitialValues({
                    title: news?.title || "",
                    category: news?.category || "",
                    description: news?.description || "",
                    sourceUrl: news?.sourceUrl || "",
                    newsImage: news?.imageData
                        ? getImageSrc(news?.imageData)
                        : null,
                });
            }
        } catch (err) {
            console.log("error", err);
            showAlert({
                message: "Unable to fetch news details",
                severity: "error",
                duration: 3000,
            });

        } finally {
            setLoading(false);
        }
    }

    // const handleFormSubmit = async (value) => {
    //     try {
    //         setLoading(true);
    //         const formData = new FormData();

    //         const newsDto = {
    //             title: value?.title?.trim() || "",
    //             category: value?.category || "",
    //             description: value?.description?.trim() || "",
    //             sourceUrl: value?.sourceUrl?.trim() || "",
    //         };

    //         // Spring Boot @RequestPart("newsDto") ke liye JSON Blob
    //         formData.append(
    //             "newsDto",
    //             new Blob([JSON.stringify(newsDto)], {
    //                 type: "application/json",
    //             })
    //         );

    //         // Image file (agar array/FileList aaye to first element lein)
    //         const file = Array.isArray(value?.newsImage)
    //             ? value.newsImage[0]
    //             : value?.newsImage instanceof FileList
    //                 ? value.newsImage[0]
    //                 : value?.newsImage;

    //         if (file) {
    //             formData.append("newsImage", file);
    //         }

    //         const resp = await getCreateNews(formData);
    //         if (resp.status === 201) {
    //             console.log("response--", resp);

    //             showAlert({
    //                 message: "News created successfully!",
    //                 duration: 3000,
    //                 severity: "success",
    //                 variant: "filled",
    //             });
    //             navigate("/news");
    //         }
    //     } catch (err) {
    //         console.log("error", err);
    //         showAlert({
    //             message: "Something wents wrong",
    //             duration: 3000,
    //             severity: "error",
    //             variant: "filled",
    //         });
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const handleFormSubmit = async (value) => {
        try {
            setLoading(true);

            const formData = new FormData();

            const newsDto = {
                title: value?.title?.trim() || "",
                category: value?.category || "",
                description: value?.description?.trim() || "",
                sourceUrl: value?.sourceUrl?.trim() || "",
            };

            formData.append(
                "newsDto",
                new Blob([JSON.stringify(newsDto)], {
                    type: "application/json",
                })
            );

            // New selected image
            const file = Array.isArray(value?.newsImage)
                ? value?.newsImage[0]
                : value?.newsImage instanceof FileList
                    ? value?.newsImage[0]
                    : value?.newsImage;

            if (file instanceof File) {
                formData?.append("newsImage", file);
            }

            // Existing image remove karne ki information
            formData.append(
                "removeImage",
                String(Boolean(value?.removedExistingFiles?.newsImage))
            );

            let resp;

            if (isEditMode) {
                resp = await getUpdateNews(id, formData);
                console.log("rep", resp)
            } else {
                resp = await getCreateNews(formData);
            }

            if (
                (isEditMode && resp?.status === 200) ||
                (!isEditMode && resp?.status === 201)
            ) {
                showAlert({
                    message: isEditMode
                        ? "News updated successfully!"
                        : "News created successfully!",
                    duration: 3000,
                    severity: "success",
                    variant: "filled",
                });

                navigate("/news");
            }

        } catch (err) {
            console.error("News submit error:", err);

            showAlert({
                message: err?.response?.data?.message || "Something went wrong",
                duration: 3000,
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <DynamicForm
            fields={fields}
            title={isEditMode ? "Update News" : "Create News"}
            columns={2}
            onSubmit={handleFormSubmit}
            loading={loading}
            initialValues={initialValues}
            submitText={isEditMode ? "Update News" : "Publish News"}
        />
    );
}

export default CreateNews;