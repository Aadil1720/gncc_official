import React from "react";
import { useLocation, Link } from "react-router-dom";

const PageTitle = () => {
  const location = useLocation();

  // Function to extract and format the page title from the current path
  const getPageTitle = () => {
    const path = location.pathname.split("/").filter(Boolean);
    if (path.length === 0) return "Home";
    const title = path[path.length - 1];
    return title
      .replace(/-/g, " ")
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Function to generate breadcrumb links
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    if (pathSegments.length === 0) return null;
    
    return pathSegments.map((segment, index) => {
      const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
      const label = segment.replace(/-/g, " ");
      return (
        <span key={path}>
          {index < pathSegments.length - 1 ? (
            <Link to={path}>{label}</Link>
          ) : (
            <span>{label}</span>
          )}
          {index < pathSegments.length - 1 && (
            <i className="fa-solid fa-chevron-right" />
          )}
        </span>
      );
    });
  };

  const pageTitle = getPageTitle();

  return (
    <div className="page-title">
      <div className="page-title-overlay"></div>
      <div className="page-title-content">
        <div className="container">
          <h1 className="page-title-main" data-aos="fade-up">
            {pageTitle}
          </h1>
          <div className="page-breadcrumb" data-aos="fade-up" data-aos-delay="100">
            <Link to="/" className="breadcrumb-home">
              <i className="fa-solid fa-house" />
              <span>Home</span>
            </Link>
            <i className="fa-solid fa-chevron-right breadcrumb-divider" />
            {generateBreadcrumbs()}
          </div>
        </div>
      </div>
      <div className="page-title-pattern"></div>
    </div>
  );
};

export default PageTitle;