import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './NewsDetails.scss';
import { getNewsByID } from '../../../api/apiService';
import { getImageSrc } from '../../../utils/dateUtils';
import BackButton from '../../reuseableCopmonent/BackButton/BackButton';

// डेमो के लिए सैंपल डेटा (प्रोडक्शन में आप इसे अपनी API से फेच करेंगे)
const sampleNewsList = [
    {
        id: 7,
        title: "जिन्ना विवाद पर राहुल गांधी का बीजेपी पर पलटवार- 'आडवाणी जी...",
        description:
            "कांग्रेस नेता और लोकसभा में नेता, प्रतिपक्ष राहुल गांधी ने उत्तर प्रदेश के सहारनपुर में 17 दिसंबर को हुई रैली में उत्तर प्रदेश कांग्रेस प्रभारी राजेंद्र पाल गौतम के जिन्ना वाले बयान को लेकर बीजेपी पर पलटवार किया.\n\nउन्होंने कहा कि गौतम ने ग़लती की थी और इसके लिए माफ़ी भी मांग ली थी, लेकिन इसके बावजूद उन पर लगातार हमले किए जा रहे हैं.\n\nराहुल गांधी ने बीजेपी के वरिष्ठ नेता लालकृष्ण आडवाणी का ज़िक्र करते हुए सवाल किया कि जब आडवाणी ने पाकिस्तान जाकर जिन्ना की क़ब्र पर हाथ जोड़े और उनकी तारीफ़ की थी,",
        category: "VILLAGE",
        imageData: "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",
        sourceUrl: "https://www.bbc.com/hindi/articles/cme3ddjg1wvgo.lite"
    }
];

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
                    {/* <button className="back-btn" onClick={() => navigate(-1)}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        <span>सभी समाचार</span>
                    </button> */}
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