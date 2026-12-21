
// import React, { useEffect, useState } from "react";
// import {
//   Newspaper,
//   Plus,
//   CalendarDays,
//   Clock3,
//   MapPin,
//   ArrowRight,
//   Pencil,
//   Trash2,
//   Eye,
//   FileText,
// } from "lucide-react";

// import "./NewsPage.scss";
// import { useNavigate } from "react-router";
// import { getAllNews, getDeleteNews, getNewsByUser } from "../../api/apiService";
// import { getImageSrc } from "../../utils/dateUtils";
// import Loading from "../loader/Loading";
// import ConfirmModal from "../reuseableCopmonent/ConfirmModal/ConfirmModal";
// import { useAlert } from "../../contextApi/AlertContext";
// import { useAuth } from "../../contextApi/AuthContext";


// function NewsPage() {

//   const [loading, setLoading] = useState(false);
//   const [newsData, setNewsData] = useState([]);
//   const [deleteLoading, setDeleteLoading] = useState(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedUserId, setSelectedUserId] = useState(null);

//   const navigate = useNavigate();
//   const { showAlert } = useAlert();
//   const { user } = useAuth();
//   const role = user?.role;

//   useEffect(() => {
//     fetchNews();
//   }, []);

//   const fetchNews = async () => {
//     try {
//       setLoading(true);
//       const resp = await getNewsByUser();
//       if (resp?.status === 200) {
//         console.log("resp", resp);
//         setNewsData(resp?.data);
//       }
//     } catch (err) {
//       console.log("error", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleDeleteClick = (id) => {
//     setSelectedUserId(id);
//     setShowDeleteModal(true);
//   };

//   const handleDelete = async (id) => {

//     try {

//       setDeleteLoading(id);
//       const resp = await getDeleteNews(id);

//       if (resp?.status === 200) {

//         showAlert({
//           message: "News deleted successfully!",
//           duration: 3000,
//           severity: "success",
//           variant: "filled",
//         });
//         setShowDeleteModal(false);
//         setSelectedUserId(null);

//         setNewsData((prev) =>
//           prev.filter((news) => news?.id !== id)
//         );

//       }

//     } catch (error) {

//       showAlert({
//         message: error?.msg || "Something wents wrong",
//         duration: 3000,
//         severity: "error",
//         variant: "filled",
//       });
//       setShowDeleteModal(false);

//     } finally {

//       setDeleteLoading(null);

//     }
//   };

//   return (
//     <div>
//       <main className="news-page">
//         {/* Page heading */}
//         <section className="news-page-heading">
//           <div className="news-heading-content">
//             <span className="news-eyebrow">
//               <Newspaper size={15} />
//               VILLAGE NEWS & UPDATES
//             </span>

//             <h1>News & Announcements</h1>

//             <p>
//               Stay informed about the latest news, developments and important
//               updates from your village.
//             </p>
//           </div>

//           {role === "ADMIN" &&
//             <button
//               type="button"
//               className="news-create-btn"
//               onClick={() => navigate("/news/create")}
//             >
//               <Plus size={19} />
//               Create News
//             </button>
//           }
//         </section>

//         {!loading ?
//           <div>
//             {/* News summary */}
//             <section className="news-summary">
//               <div className="news-summary-icon">
//                 <FileText size={23} />
//               </div>

//               <div className="news-summary-text">
//                 <span>Total News Articles</span>
//                 <h3>{newsData.length} Articles</h3>
//               </div>

//               <span className="news-summary-status">
//                 <span />
//                 Community Updates
//               </span>
//             </section>

//             {/* Featured news */}
//             {newsData
//               .filter((item) => item?.featured)
//               .map((item) => (
//                 <article className="news-featured" key={item?.id}>
//                   <div className="news-featured-image">
//                     <img src={getImageSrc(item?.imageData)} alt={item?.title} />

//                     <span className="news-featured-label">
//                       Featured News
//                     </span>
//                   </div>

//                   <div className="news-featured-content">
//                     <span className="news-category">{item?.category}</span>

//                     <h2>{item?.title}</h2>

//                     <p>{item?.description}</p>

//                     <div className="news-meta">
//                       <span>
//                         <CalendarDays size={15} />
//                         {item?.date}
//                       </span>

//                       <span>
//                         <Clock3 size={15} />
//                         {item?.readTime}
//                       </span>

//                       <span>
//                         <MapPin size={15} />
//                         Village Updates
//                       </span>
//                     </div>

//                     <div className="news-featured-actions">
//                       <button type="button" className="news-read-btn">
//                         Read Full News
//                         <ArrowRight size={17} />
//                       </button>
//                       {role === "ADMIN" &&
//                         <div>

//                           <button
//                             type="button"
//                             className="news-action-btn news-edit-btn"
//                             aria-label="Edit featured news"
//                             title="Edit News"
//                             onClick={() => navigate(`/news/edit/${item?.id}`)}
//                           >
//                             <Pencil size={16} />
//                             Edit
//                           </button>

//                           <button
//                             type="button"
//                             className="news-action-btn news-delete-btn"
//                             aria-label="Delete featured news"
//                             title="Delete News"
//                             onClick={() => handleDeleteClick(item?.id)}
//                           >
//                             <Trash2 size={16} />
//                             Delete
//                           </button>

//                         </div>
//                       }
//                     </div>
//                   </div>
//                 </article>
//               ))}

//             {/* Latest news */}
//             <section className="news-latest-section">
//               <div className="news-section-heading">
//                 <div>
//                   <h2>Latest News</h2>
//                   <p>Explore the latest updates from your community.</p>
//                 </div>

//                 <span className="news-total-count">
//                   {newsData?.filter((item) => !item?.featured).length} articles
//                 </span>
//               </div>

//               <div className="news-grid">
//                 {newsData
//                   .filter((item) => !item?.featured)
//                   .map((item) => (
//                     <article className="news-card" key={item?.id}>
//                       <div className="news-card-image">
//                         <img src={getImageSrc(item?.imageData)} alt={item?.title} />

//                         <span className="news-category">
//                           {item?.category}
//                         </span>
//                       </div>

//                       <div className="news-card-content">
//                         <div className="news-card-meta">
//                           <span>
//                             <CalendarDays size={14} />
//                             {item?.date}
//                           </span>

//                           <span>
//                             <Clock3 size={14} />
//                             {item?.readTime}
//                           </span>
//                         </div>

//                         <h3>{item?.title}</h3>

//                         <p>{item?.description}</p>

//                         <div className="news-card-footer">
//                           <button
//                             type="button"
//                             className="news-view-btn"
//                             title="View News"
//                             onClick={() => navigate(`/news/details/${item?.id}`)}
//                           >
//                             <Eye size={16} />
//                             View Details
//                           </button>

//                           {role === "ADMIN" &&
//                             <div className="news-card-actions">
//                               <button
//                                 type="button"
//                                 className="news-action-btn news-edit-btn"
//                                 title="Edit News"
//                                 aria-label={`Edit ${item?.title}`}
//                                 onClick={() => navigate(`/news/edit/${item?.id}`)}
//                               >
//                                 <Pencil size={16} />
//                               </button>

//                               <button
//                                 type="button"
//                                 className="news-action-btn news-delete-btn"
//                                 title="Delete News"
//                                 aria-label={`Delete ${item?.title}`}
//                                 onClick={() => handleDeleteClick(item?.id)}
//                               >
//                                 <Trash2 size={16} />
//                               </button>
//                             </div>
//                           }

//                         </div>
//                       </div>
//                     </article>
//                   ))}
//               </div>
//             </section>
//           </div>
//           : <Loading borderColor="#000000" height="45vh" />
//         }
//       </main>

//       <ConfirmModal
//         isOpen={showDeleteModal}
//         onClose={() => {
//           setShowDeleteModal(false);
//           setSelectedUserId(null);
//         }}
//         onConfirm={() => handleDelete(selectedUserId)}
//         title="Delete News?"
//         message="Are you sure you want to remove this News? All this News information will be removed and this action cannot be undone."
//         confirmText="Yes, Delete News"
//         cancelText="Cancel"
//         loading={deleteLoading === selectedUserId}
//         loadingText="Deleting..."
//         icon={Trash2}
//       />
//     </div>
//   );
// }

// export default NewsPage;
import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import {
  Newspaper,
  Plus,
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
  Pencil,
  Trash2,
  Eye,
  FileText,
  RefreshCw,
} from "lucide-react";

import "./NewsPage.scss";
import { useNavigate } from "react-router";
import { getDeleteNews, getNewsByUser } from "../../api/apiService";
import { getImageSrc } from "../../utils/dateUtils";
import {
  getCachedNews,
  setCachedNews,
  isCacheFresh,
  clearNewsCache,
} from "../../utils/newsCache";
import ConfirmModal from "../reuseableCopmonent/ConfirmModal/ConfirmModal";
import { useAlert } from "../../contextApi/AlertContext";
import { useAuth } from "../../contextApi/AuthContext";
import DynamicLoader from "../reuseableCopmonent/DynamicLoader/DynamicLoader";

const NewsImage = React.memo(function NewsImage({ imageData, alt, className }) {
  const src = useMemo(() => getImageSrc(imageData), [imageData]);
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
    />
  );
});

function NewsPage() {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const { user } = useAuth();

  const role = user?.role;
  const cacheScope = user?.id ? `user_${user.id}` : "default";
  const initialCache = getCachedNews(cacheScope);

  const [loading, setLoading] = useState(!initialCache?.data?.length);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newsData, setNewsData] = useState(initialCache?.data || []);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedNewsId, setSelectedNewsId] = useState(null);

  const isFetchingRef = useRef(false);

  const fetchNews = useCallback(
    async ({ force = false, silent = false } = {}) => {
      if (isFetchingRef.current) return;

      const cached = getCachedNews(cacheScope);
      if (!force && cached?.data?.length && isCacheFresh(cached)) {
        setNewsData(cached.data);
        setLoading(false);
        return;
      }

      isFetchingRef.current = true;
      try {
        if (!cached?.data?.length && !silent) {
          setLoading(true);
        } else {
          setIsRefreshing(true);
        }

        const resp = await getNewsByUser();
        if (resp?.status === 200 && Array.isArray(resp?.data)) {
          const nextData = resp.data;
          setCachedNews(cacheScope, nextData);

          setNewsData((prev) => {
            const prevSig = JSON.stringify(prev);
            const nextSig = JSON.stringify(nextData);
            return prevSig === nextSig ? prev : nextData;
          });
        }
      } catch (err) {
        console.log("error", err);
      } finally {
        isFetchingRef.current = false;
        setLoading(false);
        setIsRefreshing(false);
      }
    },
    [cacheScope]
  );

  useEffect(() => {
    const cached = getCachedNews(cacheScope);
    if (cached?.data?.length) {
      setNewsData(cached.data);
      setLoading(false);
      fetchNews({ silent: true });
    } else {
      fetchNews();
    }
  }, [cacheScope, fetchNews]);

  const handleDeleteClick = (id) => {
    setSelectedNewsId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async (id) => {
    try {
      setDeleteLoading(id);
      const resp = await getDeleteNews(id);

      if (resp?.status === 200) {
        showAlert({
          message: "News deleted successfully!",
          duration: 3000,
          severity: "success",
          variant: "filled",
        });
        setShowDeleteModal(false);
        setSelectedNewsId(null);

        setNewsData((prev) => {
          const updated = prev.filter((news) => news?.id !== id);
          setCachedNews(cacheScope, updated);
          return updated;
        });
      }
    } catch (error) {
      showAlert({
        message: error?.msg || "Something wents wrong",
        duration: 3000,
        severity: "error",
        variant: "filled",
      });
      setShowDeleteModal(false);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleViewDetails = (item) => {
    navigate(`/news/details/${item?.id}`, { state: { news: item } });
  };

  const featuredNews = useMemo(
    () => newsData.filter((item) => item?.featured),
    [newsData]
  );

  const latestNews = useMemo(
    () => newsData.filter((item) => !item?.featured),
    [newsData]
  );

  return (
    <div>
      <main className="news-page">
        {/* Page heading */}
        <section className="news-page-heading">
          <div className="news-heading-content">
            <span className="news-eyebrow">
              <Newspaper size={15} />
              VILLAGE NEWS & UPDATES
            </span>

            <h1>News & Announcements</h1>

            <p>
              Stay informed about the latest news, developments and important
              updates from your village.
            </p>
          </div>

          <div className="news-heading-actions">
            <button
              type="button"
              className="news-refresh-btn"
              onClick={() => {
                clearNewsCache(cacheScope);
                fetchNews({ force: true });
              }}
              disabled={isRefreshing}
              title="Refresh News"
            >
              <RefreshCw size={17} className={isRefreshing ? "spin" : ""} />
              {isRefreshing ? "Syncing..." : "Refresh"}
            </button>

            {role === "ADMIN" && (
              <button
                type="button"
                className="news-create-btn"
                onClick={() => {
                  clearNewsCache(cacheScope);
                  navigate("/news/create");
                }}
              >
                <Plus size={19} />
                Create News
              </button>
            )}
          </div>
        </section>

        {!loading ? (
          <div>
            {/* News summary */}
            <section className="news-summary">
              <div className="news-summary-icon">
                <FileText size={23} />
              </div>

              <div className="news-summary-text">
                <span>Total News Articles</span>
                <h3>{newsData.length} Articles</h3>
              </div>

              <span className="news-summary-status">
                <span />
                {isRefreshing ? "Updating..." : "Community Updates"}
              </span>
            </section>

            {/* Featured news */}
            {featuredNews.map((item) => (
              <article className="news-featured" key={item?.id}>
                <div className="news-featured-image">
                  <NewsImage imageData={item?.imageData} alt={item?.title} />

                  <span className="news-featured-label">Featured News</span>
                </div>

                <div className="news-featured-content">
                  <span className="news-category">{item?.category}</span>

                  <h2>{item?.title}</h2>

                  <p>{item?.description}</p>

                  <div className="news-meta">
                    <span>
                      <CalendarDays size={15} />
                      {item?.date}
                    </span>

                    <span>
                      <Clock3 size={15} />
                      {item?.readTime}
                    </span>

                    <span>
                      <MapPin size={15} />
                      Village Updates
                    </span>
                  </div>

                  <div className="news-featured-actions">
                    <button
                      type="button"
                      className="news-read-btn"
                      onClick={() => handleViewDetails(item)}
                    >
                      Read Full News
                      <ArrowRight size={17} />
                    </button>

                    {role === "ADMIN" && (
                      <div>
                        <button
                          type="button"
                          className="news-action-btn news-edit-btn"
                          aria-label="Edit featured news"
                          title="Edit News"
                          onClick={() => {
                            clearNewsCache(cacheScope);
                            navigate(`/news/edit/${item?.id}`);
                          }}
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="news-action-btn news-delete-btn"
                          aria-label="Delete featured news"
                          title="Delete News"
                          onClick={() => handleDeleteClick(item?.id)}
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Latest news */}
            <section className="news-latest-section">
              <div className="news-section-heading">
                <div>
                  <h2>Latest News</h2>
                  <p>Explore the latest updates from your community.</p>
                </div>

                <span className="news-total-count">
                  {latestNews.length} articles
                </span>
              </div>

              <div className="news-grid">
                {latestNews.map((item) => (
                  <article className="news-card" key={item?.id}>
                    <div className="news-card-image">
                      <NewsImage imageData={item?.imageData} alt={item?.title} />

                      <span className="news-category">{item?.category}</span>
                    </div>

                    <div className="news-card-content">
                      <div className="news-card-meta">
                        <span>
                          <CalendarDays size={14} />
                          {item?.date}
                        </span>

                        <span>
                          <Clock3 size={14} />
                          {item?.readTime}
                        </span>
                      </div>

                      <h3>{item?.title}</h3>

                      <p>{item?.description}</p>

                      <div className="news-card-footer">
                        <button
                          type="button"
                          className="news-view-btn"
                          title="View News"
                          onClick={() => handleViewDetails(item)}
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        {role === "ADMIN" && (
                          <div className="news-card-actions">
                            <button
                              type="button"
                              className="news-action-btn news-edit-btn"
                              title="Edit News"
                              aria-label={`Edit ${item?.title}`}
                              onClick={() => {
                                clearNewsCache(cacheScope);
                                navigate(`/news/edit/${item?.id}`);
                              }}
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              className="news-action-btn news-delete-btn"
                              title="Delete News"
                              aria-label={`Delete ${item?.title}`}
                              onClick={() => handleDeleteClick(item?.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div style={{ position: "relative", width: "100%", minHeight: "220px" }}>
            <DynamicLoader loading={loading} size={50} color="#059669" blur={0} />
          </div>

        )}
      </main>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedNewsId(null);
        }}
        onConfirm={() => handleDelete(selectedNewsId)}
        title="Delete News?"
        message="Are you sure you want to remove this News? All this News information will be removed and this action cannot be undone."
        confirmText="Yes, Delete News"
        cancelText="Cancel"
        loading={deleteLoading === selectedNewsId}
        loadingText="Deleting..."
        icon={Trash2}
      />
    </div>
  );
}

export default NewsPage;
