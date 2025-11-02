import React from "react";
import { useLocation, Link } from "react-router-dom";

const PageTitle = () => {
  const location = useLocation();

  // Function to extract and format the page title from the current path
  const getPageTitle = () => {
    const path = location.pathname.split("/").filter(Boolean);
    return path[path.length - 1]?.replace(/-/g, " ") || "Home";
  };

  // Function to generate breadcrumb links
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    return pathSegments.map((segment, index) => {
      const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
      const label = segment.replace(/-/g, " ");
      return (
        <span key={path}>
          <Link to={path}>{label}</Link>
          {index < pathSegments.length - 1 && (
            <i className="fa-solid fa-angles-right" />
          )}
        </span>
      );
    });
  };

  return (
    <div className="page-title">
      <div className="title">
        <h2>{getPageTitle()}</h2>
      </div>
      <div className="link">
        <Link to="/">Home</Link>
        <i className="fa-solid fa-angles-right" />
        {generateBreadcrumbs()}
      </div>
    </div>
  );
};

export default PageTitle;
