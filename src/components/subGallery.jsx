import React from 'react'

const SubGallery = ({ portfolioData, onImageClick }) => {
    
    const handleImageClick = (e, imageSrc) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Image clicked:', imageSrc);
        if (onImageClick) {
            onImageClick(imageSrc);
        }
    };

    const handleViewClick = (e, imageSrc) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('View icon clicked:', imageSrc);
        if (onImageClick) {
            onImageClick(imageSrc);
        }
    };

    const handleLinkClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Link clicked - navigation prevented');
    };

    return (
        <section className="portfolio">
            <div className="heading">
                <h2>Players Gallery</h2>
                <p>
                    <i className="fa-solid fa-trophy" /> Highlights &amp; Successes{' '}
                    <i className="fa-solid fa-trophy" />
                </p>
            </div>
            
            <div className="box-container">
                {portfolioData.map((item) => (
                    <div key={item.id} className={`portfolio-item image ${item.category}`}>
                        <img 
                            src={item.image} 
                            alt={item.title}
                            style={{ cursor: 'pointer' }}
                            onClick={(e) => handleImageClick(e, item.image)}
                        />
                        <div className="content">
                            <div className="text">
                                <a 
                                    href="#" 
                                    onClick={handleLinkClick}
                                    style={{ textDecoration: 'none' }}
                                >
                                    <h3>{item.title}</h3>
                                </a>
                                <p>{item.category} Event</p>
                            </div>
                            <div className="link-container">
                                <a 
                                    className="view" 
                                    href="#"
                                    onClick={(e) => handleViewClick(e, item.image)}
                                >
                                    <i className="fa-solid fa-up-right-and-down-left-from-center" />
                                </a>
                                <a 
                                    href="#" 
                                    onClick={handleLinkClick}
                                >
                                    <i className="fa-solid fa-link" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default SubGallery;