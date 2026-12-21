export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};

export const getImageSrc = (imageData) => {
    if (!imageData) return "https://placehold.co/600x400?text=No+Image";
    if (imageData.startsWith("data:image")) return imageData;
    return `data:image/jpeg;base64,${imageData}`;
};
