
import React, { useEffect, useState } from "react";
import {
    FolderKanban,
    MapPin,
    CalendarDays,
    IndianRupee,
    ArrowRight,
    Search,
    Plus,
    CircleCheck,
    Clock3,
    CircleDashed,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./VillageProjectList.scss";
import { getAllProjects, getDeleteProject } from "../../../api/apiService";
import Loading from "../../loader/Loading";
import BackButton from "../../reuseableCopmonent/BackButton/BackButton";
import ConfirmModal from "../../reuseableCopmonent/ConfirmModal/ConfirmModal";
import { useAlert } from "../../../contextApi/AlertContext";
import { useAuth } from "../../../contextApi/AuthContext";


const VillageProjectList = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const role = user?.role;

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(false);
    const [project, setProject] = useState([]);
    const [deleteLoading, setDeleteLoading] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedProjectId, setSelectedProjectId] = useState(null);


    useEffect(() => {
        fetchProject();
    }, []);

    const { showAlert } = useAlert();

    const fetchProject = async () => {
        try {
            setLoading(true);
            const resp = await getAllProjects();
            if (resp?.status === 200 && resp?.data) {
                const respData = resp?.data;
                setProject(respData);
            }

        } catch (err) {
            console.log("error", err);
        } finally {
            setLoading(false);
        }


    }

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };


    const getStatusIcon = (status) => {
        if (status === "COMPLETED") {
            return <CircleCheck size={15} />;
        }

        if (status === "IN_PROGRESS") {
            return <Clock3 size={15} />;
        }

        return <CircleDashed size={15} />;
    };


    const filteredproject = project?.filter((project) => {

        const matchesSearch =
            project?.title
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            project?.category
                .toLowerCase()
                .includes(search.toLowerCase()) ||
            project?.location
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" ||
            project?.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const handleDeleteProject = async (id) => {
        if (!id) return;
        try {

            setDeleteLoading(id);
            const resp = await getDeleteProject(id);

            if (resp?.status === 200) {

                showAlert({
                    message: "Project deleted successfully!",
                    duration: 3000,
                    severity: "success",
                    variant: "filled",
                });
                setShowDeleteModal(false);
                setSelectedProjectId(null);
                fetchProject();

            }

        } catch (error) {
            showAlert({
                message: error?.response?.data?.msg || "Something wents wrong",
                duration: 3000,
                severity: "error",
                variant: "filled",
            });

        } finally {

            setDeleteLoading(null);
            setShowDeleteModal(false);
            setSelectedProjectId(null);

        }
    };

    return (
        <div className="village-project-list">

            {loading ? <Loading borderColor="#000000" /> :

                <div >
                    <section className="village-project-list__header">

                        <div className="village-project-list__header-content">

                            <div className="village-project-list__header-icon">
                                <FolderKanban size={28} />
                            </div>

                            <div>
                                <span>
                                    VILLAGE DEVELOPMENT
                                </span>

                                <h1>All Village project</h1>

                                <p>
                                    View and monitor all development project
                                    of your village.
                                </p>
                            </div>

                        </div>

                        <BackButton path={"/project"} />

                    </section>

                    <section className="village-project-list__filters">

                        <div className="village-project-list__search">

                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search project..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>


                        <div className="village-project-list__status-filter">

                            <button
                                className={
                                    statusFilter === "ALL"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setStatusFilter("ALL")
                                }
                            >
                                All
                            </button>

                            <button
                                className={
                                    statusFilter === "PLANNED"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setStatusFilter("PLANNED")
                                }
                            >
                                Planned
                            </button>

                            <button
                                className={
                                    statusFilter === "IN_PROGRESS"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setStatusFilter("IN_PROGRESS")
                                }
                            >
                                In Progress
                            </button>

                            <button
                                className={
                                    statusFilter === "COMPLETED"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setStatusFilter("COMPLETED")
                                }
                            >
                                Completed
                            </button>

                        </div>

                    </section>

                    <div className="village-project-list__result">

                        <div>
                            <span>project</span>

                            <h2>
                                Total Project - {filteredproject?.length}
                            </h2>
                        </div>

                    </div>

                    {filteredproject?.length > 0 ? (

                        <section className="village-project-list__grid">

                            {filteredproject?.map((project) => (

                                <article
                                    className="village-project-list__card"
                                    key={project?.id}
                                >


                                    <div className="village-project-list__card-header">

                                        <div className="village-project-list__category">
                                            {project?.category}
                                        </div>

                                        <div
                                            className={`village-project-list__status village-project-list__status--${project?.status.toLowerCase()}`}
                                        >
                                            {getStatusIcon(project?.status)}

                                            {project?.status.replace(
                                                "_",
                                                " "
                                            )}
                                        </div>

                                    </div>

                                    <h3>
                                        {project?.title}
                                    </h3>

                                    <div className="village-project-list__info">

                                        <div>
                                            <MapPin size={16} />

                                            <span>
                                                {project?.location}
                                            </span>
                                        </div>

                                    </div>

                                    <div className="village-project-list__dates">

                                        <div>
                                            <span>Start Date</span>

                                            <strong>
                                                <CalendarDays size={14} />
                                                {formatDate(
                                                    project?.startDate
                                                )}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Expected End</span>

                                            <strong>
                                                <CalendarDays size={14} />
                                                {formatDate(
                                                    project?.expectedEndDate
                                                )}
                                            </strong>
                                        </div>

                                    </div>

                                    <div className="news-card-footer">
                                        <button
                                            type="button"
                                            className="news-view-btn"
                                            title="View News"
                                            onClick={() =>
                                                navigate(
                                                    `/project/details/${project?.id}`
                                                )
                                            }
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </button>

                                        {role === "ADMIN" &&
                                            <div className="news-card-actions">
                                                <button
                                                    type="button"
                                                    className="news-action-btn news-edit-btn"
                                                    title="Edit News"
                                                    aria-label={`Edit ${project?.title}`}
                                                    onClick={() => { navigate(`/project/update/${project?.id}`) }}
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="news-action-btn news-delete-btn"
                                                    title="Delete News"
                                                    onClick={() => {
                                                        setShowDeleteModal(true);
                                                        setSelectedProjectId(project?.id);
                                                    }}
                                                    aria-label={`Delete ${project?.title}`}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        }
                                    </div>

                                </article>

                            ))}

                        </section>

                    ) : (


                        <div className="village-project-list__empty">

                            <FolderKanban size={45} />

                            <h3>
                                No project Found
                            </h3>

                            <p>
                                No project matches your search or
                                selected status.
                            </p>

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setStatusFilter("ALL");
                                }}
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}
                </div>
            }


            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setSelectedProjectId(null);
                }}
                onConfirm={() => handleDeleteProject(selectedProjectId)}
                title="Delete Project?"
                message="Are you sure you want to remove your project? All your project information will be removed and this action cannot be undone."
                confirmText="Yes, Delete project"
                cancelText="Cancel"
                loading={deleteLoading === selectedProjectId}
                loadingText="Deleting..."
                icon={Trash2}
            />
        </div>
    );
};

export default VillageProjectList;
