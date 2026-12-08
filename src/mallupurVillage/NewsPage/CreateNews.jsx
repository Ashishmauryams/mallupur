// import { useState } from "react";
// import DynamicForm from "../reuseableCopmonent/DynamicForm/DynamicForm";
// import { getCreateNews } from "../../api/apiService";
// const fields = [
//     {
//         name: "title",
//         label: "Title",
//         type: "text",
//         placeholder: "Enter title",
//         required: true,
//         minLength: 2,
//         maxLength: 60,
//         fullWidth: false,
//     },
//     {
//         name: "category",
//         label: "Category",
//         type: "select",
//         placeholder: "Select category",
//         required: true,
//         options: [
//             { label: "VILLAGE", value: "VILLAGE" },
//             { label: "ROAD", value: "ROAD" },
//             { label: "WATER", value: "WATER" },
//         ],
//     },


//     {
//         name: "description",
//         label: "Description",
//         type: "textarea",
//         placeholder: "description...",
//         rows: 4,
//         maxLength: 500,
//         fullWidth: true,
//     },

//     // एक image
//     {
//         name: "newsImage",
//         label: "newsImage",
//         type: "image",
//         multiple: false,
//         required: true,
//         accept: "image/*",
//         acceptedTypes: ["image/jpeg", "image/png", "image/webp"],
//         maxSizeMB: 5,
//         helperText: "JPG, PNG या WEBP; अधिकतम 5 MB",
//         fullWidth: true
//     },

//     {
//         name: "sourceUrl",
//         label: "SourceUrl",
//         type: "text",
//         placeholder: "Enter source url",
//         fullWidth: true,
//     },
// ];

// function CreateNews() {
//     const [loading, setLoading] = useState(false);

//     const handleFormSubmit = async (value) => {
//         try {
//             setLoading(true);
//             const formData = new FormData();

//             formData.append('title', value?.title);
//             formData.append('description', value?.description);
//             formData.append('category', value?.category);
//             formData.append('sourceUrl', value?.sourceUrl);


//             if (value.newsImage) {
//                 formData.append('newsImage', value?.newsImage);
//             }

//             const resp = await getCreateNews(formData);
//             console.log("response--", resp);
//         } catch (err) {
//             console.log("error", err)
//         } finally {
//             setLoading(false);
//         }
//     }


//     return (<>
//         <DynamicForm
//             fields={fields}
//             title="Ceate News"
//             columns={2}
//             onSubmit={handleFormSubmit}
//             loading={loading}
//             submitText="Publish News"
//         />
//     </>)
// }

// export default CreateNews;

import { useState } from "react";
import DynamicForm from "../reuseableCopmonent/DynamicForm/DynamicForm";
import { getCreateNews } from "../../api/apiService";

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

            // Spring Boot @RequestPart("newsDto") ke liye JSON Blob
            formData.append(
                "newsDto",
                new Blob([JSON.stringify(newsDto)], {
                    type: "application/json",
                })
            );

            // Image file (agar array/FileList aaye to first element lein)
            const file = Array.isArray(value?.newsImage)
                ? value.newsImage[0]
                : value?.newsImage instanceof FileList
                    ? value.newsImage[0]
                    : value?.newsImage;

            if (file) {
                formData.append("newsImage", file);
            }

            const resp = await getCreateNews(formData);
            console.log("response--", resp);
        } catch (err) {
            console.log("error", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DynamicForm
            fields={fields}
            title="Create News"
            columns={2}
            onSubmit={handleFormSubmit}
            loading={loading}
            submitText="Publish News"
        />
    );
}

export default CreateNews;