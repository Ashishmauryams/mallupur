
import React from "react";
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
} from "lucide-react";

import "./NewsPage.scss";
import { useNavigate } from "react-router";

const newsData = [
  {
    id: 1,
    title: "Government Launches New Scheme for Rural Development",
    category: "Government",
    date: "20 Oct 2026",
    readTime: "5 min read",
    description:
      "The government has announced a new initiative to improve village infrastructure, create employment opportunities and support rural communities.",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
    featured: true,
  },
  {
    id: 2,
    title: "New School Building Inaugurated in Village",
    category: "Education",
    date: "18 Oct 2026",
    readTime: "4 min read",
    description:
      "A new school building has been inaugurated to provide better educational facilities and a comfortable learning environment for village children.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    title: "Farmers Get Support for Better Agriculture",
    category: "Agriculture",
    date: "16 Oct 2026",
    readTime: "3 min read",
    description:
      "Local farmers are receiving support and guidance to improve crop production and adopt modern agricultural practices.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    title: "Free Health Camp Organized for Villagers",
    category: "Health",
    date: "14 Oct 2026",
    readTime: "4 min read",
    description:
      "A free health camp provided medical checkups, health consultations and essential guidance to residents of the village.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    title: "Clean Water Project Brings Relief to Residents",
    category: "Development",
    date: "12 Oct 2026",
    readTime: "3 min read",
    description:
      "A new clean drinking water initiative aims to improve water access and living conditions for families across the village.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    title: "Village Youth Team Wins Local Tournament",
    category: "Sports",
    date: "10 Oct 2026",
    readTime: "3 min read",
    description:
      "The village sports team celebrated a memorable victory after an exciting tournament featuring teams from nearby areas.",
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85",
  },
];

function NewsPage() {

  const navigate = useNavigate();


  return (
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

        <button
          type="button"
          className="news-create-btn"
          onClick={()=>navigate("/news/create")}
        >
          <Plus size={19} />
          Create News
        </button>
      </section>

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
          Community Updates
        </span>
      </section>

      {/* Featured news */}
      {newsData
        .filter((item) => item.featured)
        .map((item) => (
          <article className="news-featured" key={item.id}>
            <div className="news-featured-image">
              <img src={item.image} alt={item.title} />

              <span className="news-featured-label">
                Featured News
              </span>
            </div>

            <div className="news-featured-content">
              <span className="news-category">{item.category}</span>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <div className="news-meta">
                <span>
                  <CalendarDays size={15} />
                  {item.date}
                </span>

                <span>
                  <Clock3 size={15} />
                  {item.readTime}
                </span>

                <span>
                  <MapPin size={15} />
                  Village Updates
                </span>
              </div>

              <div className="news-featured-actions">
                <button type="button" className="news-read-btn">
                  Read Full News
                  <ArrowRight size={17} />
                </button>

                <button
                  type="button"
                  className="news-action-btn news-edit-btn"
                  aria-label="Edit featured news"
                  title="Edit News"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  type="button"
                  className="news-action-btn news-delete-btn"
                  aria-label="Delete featured news"
                  title="Delete News"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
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
            {newsData.filter((item) => !item.featured).length} articles
          </span>
        </div>

        <div className="news-grid">
          {newsData
            .filter((item) => !item.featured)
            .map((item) => (
              <article className="news-card" key={item.id}>
                <div className="news-card-image">
                  <img src={item.image} alt={item.title} />

                  <span className="news-category">
                    {item.category}
                  </span>
                </div>

                <div className="news-card-content">
                  <div className="news-card-meta">
                    <span>
                      <CalendarDays size={14} />
                      {item.date}
                    </span>

                    <span>
                      <Clock3 size={14} />
                      {item.readTime}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="news-card-footer">
                    <button
                      type="button"
                      className="news-view-btn"
                      title="View News"
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    <div className="news-card-actions">
                      <button
                        type="button"
                        className="news-action-btn news-edit-btn"
                        title="Edit News"
                        aria-label={`Edit ${item.title}`}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="news-action-btn news-delete-btn"
                        title="Delete News"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>
    </main>
  );
}

export default NewsPage;
