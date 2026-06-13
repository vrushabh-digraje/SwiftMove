import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery, setActiveCategory } from "../redux/features/blogSlice";
import "./Blog.css";

const Blog = () => {
  const dispatch = useDispatch();
  const { searchQuery, activeCategory } = useSelector((state) => state.blog);

  const categories = ["All", "Packing", "Planning", "Commercial", "Tips"];

  const posts = [
    {
      title: "10 Crucial Tips for Packing Fragile Glassware",
      category: "Packing",
      readTime: "5 min read",
      date: "June 2, 2026",
      icon: "bi-box-seam",
      snippet: "Learn the secrets to wrapping, boxing, and cushioning wine glasses and porcelain so they survive bumpy truck transits.",
      color: "var(--accent-blue)"
    },
    {
      title: "How to Prepare for a Cross-Country Move",
      category: "Planning",
      readTime: "8 min read",
      date: "May 28, 2026",
      icon: "bi-compass",
      snippet: "A complete step-by-step planning schedule detailing what tasks to complete 8 weeks, 4 weeks, and 1 week before departure.",
      color: "var(--primary-orange)"
    },
    {
      title: "The Ultimate Moving Checklist & Timeline",
      category: "Planning",
      readTime: "12 min read",
      date: "May 24, 2026",
      icon: "bi-clipboard-check",
      snippet: "Avoid forgetting important details. Our comprehensive checklist covers mail redirection, utilities, and box numbers.",
      color: "var(--accent-purple)"
    },
    {
      title: "Moving IT Office Equipment Safely & Quickly",
      category: "Commercial",
      readTime: "6 min read",
      date: "May 15, 2026",
      icon: "bi-laptop",
      snippet: "Essential tips for office managers moving servers, workstations, monitors, and complex networking cords with zero downtime.",
      color: "#10b981"
    },
    {
      title: "Settling Into Your New Home: Unpacking Order",
      category: "Tips",
      readTime: "4 min read",
      date: "April 30, 2026",
      icon: "bi-key",
      snippet: "You arrived! Discover the optimal order for unboxing packing cartons, arranging furniture, and setting up utilities first.",
      color: "#f59e0b"
    }
  ];

  // Filtering Logic
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.snippet.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="section-padding blog-section bg-theme-accent border-top border-bottom position-relative" id="blog">
      <div className="bg-blob blob-blue" style={{ width: "300px", height: "300px", bottom: "10%", left: "-10%" }}></div>

      <div className="container">
        {/* Title Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Moving Guides</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Resources &amp; Moving Advice</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Read through our expert tips and schedules to prepare for your move. Discover packing guidelines, planning checklists, and more.
          </p>

          {/* Interactive Search Bar Panel */}
          <div className="blog-search-wrapper mb-4">
            <div className="input-group glass-panel search-input-group shadow-sm">
              <span className="input-group-text bg-transparent border-0 px-3">
                <i className="bi bi-search text-secondary"></i>
              </span>
              <input
                type="text"
                className="form-control bg-transparent border-0 py-3 text-primary placeholder-secondary"
                placeholder="Search moving tips..."
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                style={{ outline: "none", boxShadow: "none" }}
              />
              {searchQuery && (
                <button 
                  className="btn btn-link border-0 text-secondary px-3" 
                  type="button"
                  onClick={() => dispatch(setSearchQuery(""))}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Tag Selector Pills */}
          <div className="filter-tags-container d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                className={`btn btn-sm px-4 py-2 rounded-pill fw-bold border ${
                  activeCategory === cat ? "btn-primary-orange border-0" : "btn-outline-navy text-secondary"
                }`}
                onClick={() => dispatch(setActiveCategory(cat))}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Card deck */}
        <div className="row g-4 justify-content-center">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, idx) => (
              <div className="col-md-6 col-lg-4" key={idx}>
                <div className="glass-panel custom-card h-100 d-flex flex-column justify-content-between overflow-hidden">
                  
                  {/* Card Image Banner header */}
                  <div 
                    className="blog-card-img-placeholder"
                    style={{
                      background: `linear-gradient(135deg, rgba(${
                        post.color.includes("blue") ? "59, 130, 246" : 
                        post.color.includes("orange") ? "255, 94, 20" : 
                        post.color.includes("purple") ? "138, 43, 226" : 
                        post.color.includes("10b981") ? "16, 185, 129" : "245, 158, 11"
                      }, 0.1) 0%, rgba(15, 23, 42, 0.05) 100%)`,
                      color: post.color
                    }}
                  >
                    <div className="blog-icon-circle bg-white shadow-sm">
                      <i className={`bi ${post.icon} fs-3`}></i>
                    </div>
                  </div>

                  {/* Body Text details */}
                  <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                    <div>
                      <span className="blog-category-badge mb-3">{post.category}</span>
                      <h5 className="fw-bold text-primary mb-2 text-lh-base">
                        {post.title}
                      </h5>
                      <p className="text-secondary small mb-4 leading-relaxed">
                        {post.snippet}
                      </p>
                    </div>

                    {/* Metadata footer bar */}
                    <div className="d-flex justify-content-between align-items-center border-top border-opacity-10 pt-3 mt-auto small text-secondary">
                      <span>
                        <i className="bi bi-calendar3 me-1.5"></i> {post.date}
                      </span>
                      <span>
                        <i className="bi bi-clock me-1.5"></i> {post.readTime}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))
          ) : (
            /* Filters empty notice */
            <div className="col-12 text-center py-5">
              <div className="text-secondary display-6 mb-3">
                <i className="bi bi-journal-x"></i>
              </div>
              <h5 className="fw-bold text-primary">No articles matched your criteria</h5>
              <p className="text-secondary small">Try adjusting your keywords or selecting another category.</p>
              <button 
                className="btn btn-outline-orange mt-2"
                onClick={() => {
                  dispatch(setSearchQuery(""));
                  dispatch(setActiveCategory("All"));
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog;
