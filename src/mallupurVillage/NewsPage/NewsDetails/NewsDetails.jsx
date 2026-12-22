import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './NewsDetails.scss';
import { getNewsByID } from '../../../api/apiService';
import { getImageSrc } from '../../../utils/dateUtils';
import BackButton from '../../reuseableCopmonent/BackButton/BackButton';

const NewsDetails = () => {
    const { id } = useParams(); // URL से ID प्राप्त करें (जैसे /news/7)
    const navigate = useNavigate();

    const [news, setNews] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);


    useEffect(() => {

        if (id) {
            fetchNewsById();
        }
    }, [id]);

    const fetchNewsById = async () => {
        setLoading(true);
        try {

            const resp = await getNewsByID(id);
            if (resp?.status === 200) {
                const data = resp?.data;
                setTimeout(() => {
                    setNews(data || null);
                    setLoading(false);
                }, 300);
            }

        } catch (error) {
            console.error('Error fetching news details:', error);
            setNews(null);
        } finally {
            setLoading(false);
        }
    };


    // लिंक कॉपी करने के लिए
    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    // पढ़ने का अनुमानित समय (Reading Time)
    const calculateReadTime = (text) => {
        if (!text) return 1;
        const words = text.trim().split(/\s+/).length;
        return Math.max(1, Math.ceil(words / 180));
    };

    // 1. लोडिंग स्टेट
    if (loading) {
        return (
            <div className="news-details-page">
                <div className="news-container">
                    <div className="skeleton-wrapper">
                        <div className="skeleton-btn"></div>
                        <div className="skeleton-card">
                            <div className="skeleton-badge"></div>
                            <div className="skeleton-title"></div>
                            <div className="skeleton-title short"></div>
                            <div className="skeleton-image"></div>
                            <div className="skeleton-text"></div>
                            <div className="skeleton-text"></div>
                            <div className="skeleton-text short"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // 2. एरर / डेटा न मिलने पर स्टेट
    if (!news) {
        return (
            <div className="news-details-page">
                <div className="news-container">
                    <div className="not-found-card">
                        <div className="not-found-icon">!</div>
                        <h2>समाचार उपलब्ध नहीं है</h2>
                        <p>क्षमा करें, ID <strong>#{id}</strong> से संबंधित कोई समाचार नहीं मिला।</p>
                        <button className="btn-primary" onClick={() => navigate(-1)}>
                            ← वापस जाएं
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // पैराग्राफ में तोड़ना (\n\n या \n के आधार पर)
    const paragraphs = news?.description
        ? news?.description.split(/\n+/).filter((p) => p?.trim() !== '')
        : [];

    return (
        <div className="news-details-page">
            <div className="news-container">
                {/* टॉप नेविगेशन बार */}
                <nav className="top-nav-bar">
                    <BackButton/>

                    <div className="article-id-tag">Article ID: #{news?.id}</div>
                </nav>

                {/* मुख्य न्यूज़ आर्टिकल कार्ड */}
                <article className="article-card">
                    {/* मेटा और कैटेगरी हेडर */}
                    <header className="article-header">
                        <div className="meta-top">
                            {news?.category && (
                                <span className="category-badge">{news?.category}</span>
                            )}
                            <span className="read-time">
                                • {calculateReadTime(news?.description)} मिनट का पठन
                            </span>
                        </div>

                        <h1 className="article-title">{news?.title}</h1>

                        <div className="meta-footer">
                            <div className="source-info">
                                <span className="dot"></span>
                                <span>सत्यापित समाचार स्रोत</span>
                            </div>

                            <button
                                className={`share-btn ${copied ? 'copied' : ''}`}
                                onClick={handleCopyLink}
                                title="लिंक कॉपी करें"
                            >
                                {copied ? (
                                    <>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span>लिंक कॉपी हो गया</span>
                                    </>
                                ) : (
                                    <>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="18" cy="5" r="3" />
                                            <circle cx="6" cy="12" r="3" />
                                            <circle cx="18" cy="19" r="3" />
                                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                                        </svg>
                                        <span>शेयर करें</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </header>

                    {/* फीचर्ड इमेज */}
                    {news?.imageData && (
                        <figure className="article-media">
                            <div className="image-wrapper">
                                <img
                                    src={getImageSrc(news?.imageData)}
                                    alt={news?.title}
                                    loading="lazy"
                                />
                            </div>
                        </figure>
                    )}

                    {/* समाचार का मुख्य विवरण (Description) */}
                    <div className="article-body">
                        {paragraphs?.map((para, index) => (
                            <p key={index} className={index === 0 ? 'lead-paragraph' : ''}>
                                {para}
                            </p>
                        ))}
                    </div>

                    {/* फुटर और मूल स्रोत लिंक (Source URL) */}
                    <footer className="article-footer">
                        <div className="footer-divider"></div>
                        <div className="footer-actions">
                            <div className="source-note">
                                इस खबर की पूरी जानकारी मूल प्रकाशक की वेबसाइट पर भी उपलब्ध है।
                            </div>

                            {news?.sourceUrl && (
                                <a
                                    href={news?.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="source-cta-btn"
                                >
                                    <span>मूल खबर पढ़ें (Read Full Source)</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                        <polyline points="15 3 21 3 21 9" />
                                        <line x1="10" y1="14" x2="21" y2="3" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </footer>
                </article>
            </div>
        </div>
    );
};

export default NewsDetails;