

import React, { useEffect, useMemo, useState } from "react";
import {
    LoaderCircle,
    Upload,
    X,
    Eye,
    EyeOff,
    ImagePlus,
    RotateCcw,
    FileText,
} from "lucide-react";
import "./DynamicForm.scss";
import DynamicLoader from "../DynamicLoader/DynamicLoader";

const isFile = (value) =>
    typeof File !== "undefined" && value instanceof File;

const isFileListArray = (value) =>
    Array.isArray(value) && value.some((item) => isFile(item));

const getInitialValues = (fields = [], initialValues = {}) => {
    const values = {};

    fields.forEach((field) => {
        const fallback =
            field.type === "checkbox"
                ? false
                : field.type === "image" && field.multiple
                    ? []
                    : "";

        values[field.name] =
            initialValues[field.name] ??
            field.value ??
            field.defaultValue ??
            fallback;
    });

    return values;
};

const normalizeOptions = (options = []) =>
    options.map((option) =>
        typeof option === "object" ? option : { label: option, value: option }
    );

const getFieldFiles = (value, multiple) => {
    if (multiple) {
        if (Array.isArray(value)) return value.filter(isFile);
        return isFile(value) ? [value] : [];
    }

    return isFile(value) ? [value] : [];
};

function DynamicForm({
    fields = [],
    initialValues = {},
    onSubmit,
    loading = false,
    submitText = "Submit",
    resetText = "Reset",
    showReset = true,
    title,
    description,
    columns = 2,
    className = "",
    submitDisabled = false,
}) {
    const [values, setValues] = useState(() =>
        getInitialValues(fields, initialValues)
    );
    const [removedExistingFiles, setRemovedExistingFiles] = useState({});
    const [errors, setErrors] = useState({});
    const [showPasswords, setShowPasswords] = useState({});
    const [formError, setFormError] = useState("");
    const [fileInputKeys, setFileInputKeys] = useState({});

    // Keep values in sync when editing another record / initial data changes.
    useEffect(() => {
        setValues(getInitialValues(fields, initialValues));
        setErrors({});
        setFormError("");
        setShowPasswords({});
        setFileInputKeys({});
    }, [initialValues, fields]);

    // Track object URLs created for selected image files and clean them up.
    const previewUrls = useMemo(() => {
        const urls = {};

        fields.forEach((field) => {
            if (field.type !== "image") return;

            const files = getFieldFiles(values[field.name], Boolean(field.multiple));
            urls[field.name] = files.map((file) => ({
                file,
                url: URL.createObjectURL(file),
                key: `${file.name}-${file.size}-${file.lastModified}`,
            }));
        });

        return urls;
    }, [fields, values]);

    useEffect(() => {
        return () => {
            // Component unmount hone par saare object URLs clean ho jayenge
            Object.values(previewUrls)
                .flat()
                .forEach(({ url }) => URL.revokeObjectURL(url));
        };
    }, []);

    const updateField = (field, value) => {
        setValues((previous) => ({ ...previous, [field.name]: value }));
        setErrors((previous) => ({ ...previous, [field.name]: "" }));
        setFormError("");
    };

    const getExistingFiles = (field) => {
        // Agar existing image remove kar di gayi hai
        if (removedExistingFiles[field.name]) {
            return [];
        }

        // Agar user ne new image select ki hai,
        // to existing image preview mat dikhao.
        const selectedFiles = getFieldFiles(
            values[field.name],
            Boolean(field.multiple)
        );

        if (selectedFiles.length > 0) {
            return [];
        }

        const source =
            initialValues[field.name] ??
            field.existingFiles ??
            field.existingFile ??
            field.previewUrl;

        if (!source) return [];

        if (Array.isArray(source)) {
            return source.map((item, index) =>
                typeof item === "string"
                    ? {
                        url: item,
                        name: `Existing image ${index + 1}`,
                        key: `existing-${index}-${item}`,
                    }
                    : {
                        url: item.url || item.previewUrl,
                        name: item.name || `Existing file ${index + 1}`,
                        key: `existing-${index}-${item.url || item.name}`,
                    }
            ).filter((item) => item.url);
        }

        if (typeof source === "string") {
            return [{
                url: source,
                name: "Current image",
                key: `existing-${source}`,
            }];
        }

        if (typeof source === "object" && source.url) {
            return [{
                url: source.url,
                name: source.name || "Current image",
                key: `existing-${source.url}`,
            }];
        }

        return [];
    };
    const validateFile = (file, field) => {
        if (field.acceptedTypes?.length) {
            const accepted = field.acceptedTypes.some((type) => {
                if (type.startsWith(".")) {
                    return file.name.toLowerCase().endsWith(type.toLowerCase());
                }
                if (type.endsWith("/*")) {
                    return file.type.startsWith(type.slice(0, -1));
                }
                return file.type === type;
            });

            if (!accepted) {
                return `Please select a supported file for ${field.label}.`;
            }
        }

        if (field.maxSizeMB && file.size > field.maxSizeMB * 1024 * 1024) {
            return `${file.name}: file size must be under ${field.maxSizeMB} MB.`;
        }

        return "";
    };

    const validateForm = () => {
        const nextErrors = {};

        fields.forEach((field) => {
            if (field.type === "button" || field.type === "submit" || field.type === "hidden") {
                return;
            }

            const value = values[field.name];
            const isImage = field.type === "image";
            const isFile = isImage || field.type === "file";
            const existingFiles = isFile ? getExistingFiles(field) : [];
            const selectedFiles = isFile
                ? getFieldFiles(value, Boolean(field.multiple))
                : [];
            const hasValue =
                value !== undefined &&
                value !== null &&
                !(typeof value === "string" && !value.trim()) &&
                !(Array.isArray(value) && value.length === 0);

            if (field.required && !hasValue && existingFiles.length === 0) {
                nextErrors[field.name] =
                    field.requiredMessage || `${field.label || field.name} is required.`;
                return;
            }

            if (isFile && selectedFiles.length) {
                if (!field.multiple && selectedFiles.length > 1) {
                    nextErrors[field.name] = "Please select only one file.";
                    return;
                }

                if (field.maxFiles && selectedFiles.length > field.maxFiles) {
                    nextErrors[field.name] = `You can select up to ${field.maxFiles} files.`;
                    return;
                }

                for (const file of selectedFiles) {
                    const fileError = validateFile(file, field);
                    if (fileError) {
                        nextErrors[field.name] = fileError;
                        return;
                    }
                }
            }

            if (typeof value === "string") {
                if (field.minLength && value.length < field.minLength) {
                    nextErrors[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
                    return;
                }

                if (field.maxLength && value.length > field.maxLength) {
                    nextErrors[field.name] = `${field.label} cannot exceed ${field.maxLength} characters.`;
                    return;
                }

                if (field.pattern) {
                    const regex =
                        field.pattern instanceof RegExp
                            ? field.pattern
                            : new RegExp(field.pattern);

                    // Reset stateful regex flags before testing.
                    regex.lastIndex = 0;
                    if (!regex.test(value)) {
                        nextErrors[field.name] =
                            field.patternMessage ||
                            `Please enter a valid ${String(field.label || field.name).toLowerCase()}.`;
                        return;
                    }
                }
            }

            if (field.type === "checkbox" && field.required && !value) {
                nextErrors[field.name] =
                    field.requiredMessage || `Please confirm ${field.label}.`;
                return;
            }

            if (field.validate) {
                const customError = field.validate(value, values);
                if (customError) nextErrors[field.name] = customError;
            }
        });

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (loading || !validateForm()) return;

        setFormError("");
        try {
            await onSubmit?.({ ...values, removedExistingFiles });
        } catch (error) {
            setFormError(
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    const handleReset = () => {
        setValues(getInitialValues(fields, initialValues));
        setErrors({});
        setFormError("");
        setShowPasswords({});
        setFileInputKeys((previous) => {
            const next = {};
            fields.forEach((field) => {
                next[field.name] = (previous[field.name] || 0) + 1;
            });
            return next;
        });
    };

    const renderField = (field) => {
        const value = values[field.name] ?? "";
        const error = errors[field.name];
        const id = `dynamic-${field.name}`;
        const isFileField = field.type === "file" || field.type === "image";

        if (field.type === "hidden") return null;

        if (field.type === "button" || field.type === "submit") {
            return (
                <button
                    key={field.name}
                    type={field.type === "submit" ? "submit" : "button"}
                    className="dynamic-form__custom-button"
                    disabled={loading || field.disabled}
                    onClick={field.onClick}
                >
                    {field.icon && <field.icon size={16} aria-hidden="true" />}
                    {field.label}
                </button>
            );
        }

        const commonProps = {
            id,
            name: field.name,
            required: field.required,
            disabled: loading || field.disabled,
            placeholder: field.placeholder || "",
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-error` : undefined,
            onChange: (event) => {
                const nextValue =
                    field.type === "checkbox"
                        ? event.target.checked
                        : event.target.value;
                updateField(field, nextValue);
            },
        };

        let control;

        switch (field.type) {
            case "textarea":
                control = (
                    <textarea
                        {...commonProps}
                        value={value}
                        rows={field.rows || 4}
                        minLength={field.minLength}
                        maxLength={field.maxLength}
                        max={field.max}
                    />
                );
                break;

            case "select":
                control = (
                    <div className={`dynamic-form__control-wrap ${field.icon ? "has-icon" : ""}`}>
                        {field.icon && <field.icon className="dynamic-form__input-icon" size={17} aria-hidden="true" />}
                        <select {...commonProps} value={value}>
                            <option value="">
                                {field.placeholder || `Select ${field.label}`}
                            </option>
                            {normalizeOptions(field.options).map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                    disabled={option.disabled}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                );
                break;

            case "radio":
                control = (
                    <div className="dynamic-form__choices">
                        {normalizeOptions(field.options).map((option) => (
                            <label className="dynamic-form__choice" key={option.value}>
                                <input
                                    type="radio"
                                    name={field.name}
                                    value={option.value}
                                    checked={String(value) === String(option.value)}
                                    disabled={loading || field.disabled || option.disabled}
                                    required={field.required}
                                    onChange={() => updateField(field, option.value)}
                                />
                                <span>{option.label}</span>
                            </label>
                        ))}
                    </div>
                );
                break;

            case "checkbox":
                control = (
                    <label className="dynamic-form__checkbox">
                        <input
                            {...commonProps}
                            type="checkbox"
                            checked={Boolean(value)}
                        />
                        <span>{field.checkboxLabel || field.placeholder || field.label}</span>
                    </label>
                );
                break;

            case "file":
            case "image": {
                const multiple = Boolean(field.multiple);
                const selectedFiles = getFieldFiles(value, multiple);
                const existingFiles = getExistingFiles(field);
                const fileAccept =
                    field.accept ||
                    (field.type === "image" ? "image/*" : undefined);

                control = (
                    <div className="dynamic-form__file-area">
                        {(selectedFiles.length > 0 || existingFiles.length > 0) && (
                            <div className="dynamic-form__preview-list">
                                {selectedFiles.map((file, index) => {
                                    const preview = (previewUrls[field.name] || []).find(
                                        (item) => item.file === file
                                    );

                                    return (
                                        <div className="dynamic-form__preview" key={preview?.key || `${file.name}-${index}`}>
                                            {field.type === "image" ? (
                                                <img
                                                    src={preview?.url}
                                                    alt={`${field.label} preview ${index + 1}`}
                                                />
                                            ) : (
                                                <div className="dynamic-form__file-name">
                                                    <FileText size={18} />
                                                    <span>{file.name}</span>
                                                </div>
                                            )}
                                            <button
                                                type="button"
                                                className="dynamic-form__remove-file"
                                                aria-label={`Remove ${file.name}`}
                                                title="Remove file"
                                                disabled={loading || field.disabled}
                                                onClick={() => {
                                                    const nextFiles = selectedFiles.filter((_, i) => i !== index);
                                                    updateField(
                                                        field,
                                                        multiple ? nextFiles : ""
                                                    );
                                                    setFileInputKeys((previous) => ({
                                                        ...previous,
                                                        [field.name]: (previous[field.name] || 0) + 1,
                                                    }));
                                                }}
                                            >
                                                <X size={14} />
                                            </button>
                                            {field.type === "file" && (
                                                <span className="dynamic-form__preview-caption">{file.name}</span>
                                            )}
                                        </div>
                                    );
                                })}

                                {/* {existingFiles.map((file, index) => (
                                    <div className="dynamic-form__preview" key={file.key}>
                                        {field.type === "image" ? (
                                            <img src={file.url} alt={`${field.label} existing ${index + 1}`} />
                                        ) : (
                                            <div className="dynamic-form__file-name">
                                                <FileText size={18} />
                                                <span>{file.name}</span>
                                            </div>
                                        )}
                                        <span className="dynamic-form__preview-caption">
                                            {file.name || "Existing file"}
                                        </span>
                                    </div>
                                ))} */}
                                {existingFiles.map((file, index) => (
                                    <div className="dynamic-form__preview" key={file.key}>
                                        {field.type === "image" ? (
                                            <img
                                                src={file.url}
                                                alt={`${field.label} existing ${index + 1}`}
                                            />
                                        ) : (
                                            <div className="dynamic-form__file-name">
                                                <FileText size={18} />
                                                <span>{file.name}</span>
                                            </div>
                                        )}

                                        <span className="dynamic-form__preview-caption">
                                            {file.name || "Existing file"}
                                        </span>

                                        {/* Remove existing image */}
                                        <button
                                            type="button"
                                            className="dynamic-form__remove-file"
                                            title="Remove existing image"
                                            aria-label="Remove existing image"
                                            disabled={loading || field.disabled}
                                            onClick={() => {
                                                setRemovedExistingFiles((previous) => ({
                                                    ...previous,
                                                    [field.name]: true,
                                                }));

                                                updateField(field, "");
                                            }}
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <label
                            htmlFor={id}
                            className={`dynamic-form__upload ${error ? "has-error" : ""} ${field.disabled || loading ? "is-disabled" : ""
                                }`}
                        >
                            <span className="dynamic-form__upload-icon">
                                {field.type === "image" ? <ImagePlus size={23} /> : <Upload size={22} />}
                            </span>
                            <strong>
                                {field.type === "image"
                                    ? multiple
                                        ? "Choose images"
                                        : "Choose an image"
                                    : multiple
                                        ? "Choose files"
                                        : "Choose a file"}
                            </strong>
                            <span>
                                {selectedFiles.length
                                    ? `${selectedFiles.length} ${selectedFiles.length === 1 ? "file" : "files"} selected`
                                    : field.helperText ||
                                    (multiple
                                        ? "Click to browse or select multiple files"
                                        : "Click to browse your files")}
                            </span>
                            {multiple && field.maxFiles && (
                                <small>Maximum {field.maxFiles} files</small>
                            )}
                            <input
                                key={fileInputKeys[field.name] || 0}
                                id={id}
                                name={field.name}
                                type="file"
                                accept={fileAccept}
                                multiple={multiple}
                                required={
                                    field.required &&
                                    selectedFiles.length === 0 &&
                                    existingFiles.length === 0
                                }
                                disabled={loading || field.disabled}
                                onChange={(event) => {
                                    const chosenFiles = Array.from(event.target.files || []);
                                    if (!chosenFiles.length) return;

                                    const nextFiles = multiple
                                        ? [...selectedFiles, ...chosenFiles]
                                        : [chosenFiles[0]];

                                    const uniqueFiles = nextFiles.filter(
                                        (file, index, list) =>
                                            list.findIndex(
                                                (item) =>
                                                    item.name === file.name &&
                                                    item.size === file.size &&
                                                    item.lastModified === file.lastModified
                                            ) === index
                                    );

                                    updateField(field, multiple ? uniqueFiles : uniqueFiles[0] || "");
                                    event.target.value = "";
                                }}
                            />
                        </label>
                    </div>
                );
                break;
            }

            case "password": {
                const visible = Boolean(showPasswords[field.name]);
                control = (
                    <div className={`dynamic-form__control-wrap dynamic-form__password ${field.icon ? "has-icon" : ""}`}>
                        {field.icon && <field.icon className="dynamic-form__input-icon" size={17} aria-hidden="true" />}
                        <input
                            {...commonProps}
                            type={visible ? "text" : "password"}
                            value={value}
                            minLength={field.minLength}
                            maxLength={field.maxLength}
                            autoComplete={field.autoComplete || "current-password"}
                        />
                        <button
                            type="button"
                            className="dynamic-form__password-toggle"
                            aria-label={visible ? "Hide password" : "Show password"}
                            title={visible ? "Hide password" : "Show password"}
                            onClick={() =>
                                setShowPasswords((previous) => ({
                                    ...previous,
                                    [field.name]: !previous[field.name],
                                }))
                            }
                            disabled={loading || field.disabled}
                        >
                            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                );
                break;
            }

            default: {
                const InputIcon = field.icon;
                control = (
                    <div className={`dynamic-form__control-wrap ${InputIcon ? "has-icon" : ""}`}>
                        {InputIcon && (
                            <InputIcon
                                className="dynamic-form__input-icon"
                                size={17}
                                aria-hidden="true"
                            />
                        )}
                        <input
                            {...commonProps}
                            type={field.type || "text"}
                            value={value}
                            min={field.min}
                            max={field.max}
                            step={field.step}
                            minLength={field.minLength}
                            maxLength={field.maxLength}
                            pattern={typeof field.pattern === "string" ? field.pattern : undefined}
                            autoComplete={field.autoComplete}
                            readOnly={field.readOnly}
                        />
                    </div>
                );
            }
        }

        return (
            <div
                className={`dynamic-form__field ${field.fullWidth ? "full-width" : ""} ${error ? "has-error" : ""
                    } ${field.className || ""}`}
                key={field.name}
            >
                {field.type !== "checkbox" && (
                    <label htmlFor={id} className="dynamic-form__label">
                        {field.label}
                        {field.required && <span className="dynamic-form__required"> *</span>}
                    </label>
                )}

                {control}

                {field.helperText && !isFileField && (
                    <small className="dynamic-form__helper">{field.helperText}</small>
                )}

                {error && (
                    <small className="dynamic-form__error" id={`${id}-error`} role="alert">
                        {error}
                    </small>
                )}
            </div>
        );
    };

    return (
        <div style={{ position: "relative", width: "100%", minHeight: "220px"}}>
            <DynamicLoader loading={loading} size={50} color="#059669" blur={0} />
            <form
                className={`dynamic-form ${className}`}
                onSubmit={handleSubmit}
                noValidate
            >
                {(title || description) && (
                    <div className="dynamic-form__header">
                        {title && <h2>{title}</h2>}
                        {description && <p>{description}</p>}
                    </div>
                )}

                <div
                    className="dynamic-form__grid"
                    style={{
                        "--dynamic-form-columns": Math.max(1, Math.min(Number(columns) || 1, 4)),
                    }}
                >
                    {fields.map(renderField)}
                </div>

                {formError && (
                    <div className="dynamic-form__form-error" role="alert">
                        {formError}
                    </div>
                )}

                <div className="dynamic-form__footer">
                    {showReset && (
                        <button
                            type="button"
                            className="dynamic-form__reset"
                            onClick={handleReset}
                            disabled={loading}
                        >
                            <RotateCcw size={16} />
                            {resetText}
                        </button>
                    )}

                    <button
                        type="submit"
                        className="dynamic-form__submit"
                        disabled={loading || submitDisabled}
                    >
                        {loading && <LoaderCircle size={18} className="dynamic-form__spinner" />}
                        {loading ? "Please wait..." : submitText}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default DynamicForm;

