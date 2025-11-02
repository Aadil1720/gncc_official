import React, { useEffect, useState, useCallback } from 'react';
import cloudinaryConfig from '../../cloudinaryConfig';
import Spinner from './Spinner';
import SubGallery from './subGallery';
import './PlayersGallery.css'

const { cloudName } = cloudinaryConfig;

const PlayersGallery = () => {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [visibleImages, setVisibleImages] = useState(12);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageLoaded, setImageLoaded] = useState(false);
    
    // Close modal function
    const closeModal = useCallback(() => {
        console.log('Closing modal');
        setSelectedImage(null);
        setImageLoaded(false);
        document.body.classList.remove('modal-open');
    }, []);

    // Open modal function
    const openModal = useCallback((imageSrc) => {
        console.log('Opening modal with image:', imageSrc);
        setSelectedImage(imageSrc);
        setImageLoaded(false);
        document.body.classList.add('modal-open');
    }, []);

    // Handle escape key
    const handleEscapeKey = useCallback((event) => {
        if (event.key === 'Escape') {
            closeModal();
        }
    }, [closeModal]);

    // Handle backdrop click
    const handleBackdropClick = useCallback((event) => {
        if (event.target === event.currentTarget) {
            closeModal();
        }
    }, [closeModal]);

    // Add event listeners when modal is open
    useEffect(() => {
        if (selectedImage) {
            console.log('Modal opened, adding event listeners');
            document.addEventListener('keydown', handleEscapeKey);
            
            return () => {
                console.log('Modal closed, removing event listeners');
                document.removeEventListener('keydown', handleEscapeKey);
                document.body.classList.remove('modal-open');
            };
        }
    }, [selectedImage, handleEscapeKey]);

    useEffect(() => {
        const getData = async (tag) => {
            try {
                const response = await fetch(
                    `https://res.cloudinary.com/${cloudName}/image/list/${tag}.json`
                );
                const data = await response.json();
                setPhotos(data.resources);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching images from Cloudinary:', error);
                setLoading(false);
            }
        };

        getData('gnccGallery-image');
    }, []);

    // Transform Cloudinary images
    const portfolioData = photos.slice(0, visibleImages).map((photo, index) => ({
        id: photo.public_id || index + 1,
        title: `Cricket Event ${index + 1}`,
        category: index % 2 === 0 ? 'National' : 'International',
        link: '#',
        image: `https://res.cloudinary.com/${cloudName}/image/upload/${photo.public_id}.jpg`,
    }));

    const handleLoadMore = () => {
        if (visibleImages + 12 >= photos.length) {
            setVisibleImages(photos.length);
        } else {
            setVisibleImages(visibleImages + 12);
        }
    };

    const handleImageLoad = () => {
        setImageLoaded(true);
    };

    // Handle image click from SubGallery
    const handleImageClick = useCallback((imageSrc) => {
        openModal(imageSrc);
    }, [openModal]);

    return (
        <>
            {loading ? (
                <Spinner />
            ) : (
                <>
                    <SubGallery 
                        portfolioData={portfolioData} 
                        onImageClick={handleImageClick}
                    />
                    {visibleImages < photos.length ? (
                        <button className="load-more-button" onClick={handleLoadMore}>
                            Load More
                        </button>
                    ) : (
                        <p className="no-more-images">No More Images</p>
                    )}
                </>
            )}

            {/* Image Modal */}
            {selectedImage && (
                <div className="modal" onClick={handleBackdropClick}>
                    <div className="modal-backdrop"></div>
                    <div className="modal-content-wrapper">
                        <span 
                            className="close" 
                            onClick={closeModal}
                            title="Close (Esc)"
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && closeModal()}
                        >
                            &times;
                        </span>
                        
                        <img 
                            className="modal-content" 
                            src={selectedImage} 
                            alt="Full View" 
                            onLoad={handleImageLoad}
                            style={{ 
                                opacity: imageLoaded ? 1 : 0.5,
                                transition: 'opacity 0.3s ease'
                            }}
                        />
                        
                        {!imageLoaded && (
                            <div style={{ 
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)'
                            }}>
                                <Spinner />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default PlayersGallery;