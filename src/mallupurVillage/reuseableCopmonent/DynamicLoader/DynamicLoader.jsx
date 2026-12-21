import "./DynamicLoader.scss";

export default function DynamicLoader({
    loading = false,
    size = 36,
    color = "#2563eb",
    blur = 4,
    label = "Loading...",
}) {
    if (!loading) return null;

    const style = {
        "--loader-size": `${size}px`,
        "--loader-border": `${Math.max(2, Math.round(size / 11))}px`,
        "--loader-color": color,
        "--loader-track": `${color}33`,
        "--loader-blur": `${blur}px`,
    };

    return (
        <div
            className="loader-overlay"
            style={style}
            role="status"
            aria-live="polite"
            aria-label={label}
        >
            <span className="loader-overlay__spinner" />
        </div>
    );
}