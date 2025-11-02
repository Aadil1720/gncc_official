import React, { useState } from "react";

const FaqsArea = () => {
  const [activeIndex, setActiveIndex] = useState(null);


  

  const faqData = [
    {
      question: "Where is the GNCC located?",
      answer:
        "GNCC (Greater Noida Cricket Club) is located in Greater Noida, Uttar Pradesh. Our facility is equipped with world-class amenities for both players and coaches.",
    },
    {
      question: "Do you provide hostel facilities?",
      answer:
        "Yes, GNCC offers comfortable hostel facilities for players who come from outside Greater Noida. The hostels are well-equipped with all necessary amenities, including Wi-Fi, meals, and a study area.",
    },
    {
      question: "What are extra special classes offered at GNCC?",
      answer:
        "We offer extra special classes for players who wish to enhance their skills. These classes focus on specific areas like batting techniques, fast bowling, and mental conditioning to help players reach their full potential.",
    },
    {
      question: "How can I enroll for the extra special classes?",
      answer:
        "To enroll for extra special classes, you can visit our office or contact our coaching staff. We will assist you in choosing the best program based on your current skill level and areas of interest.",
    },
    {
      question: "Are there any age restrictions for joining GNCC?",
      answer:
        "No, GNCC welcomes players of all ages. We have age-specific coaching programs to ensure every player receives the appropriate training according to their age and skill level.",
    },
    {
      question: "Can parents watch practice sessions?",
      answer:
        "Yes, parents are welcome to watch practice sessions. We encourage parental involvement to support their child's development, though we request that parents maintain a respectful distance to avoid distractions during training.",
    },
  ];
  
  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  
  const isAccordionOpen = activeIndex !== null;
  
  return (
    <>
      <section >
      <div className="heading">
          <h2>Facts Check</h2>
        </div>
        <div className="faq">
      <div className="videoContainer"
  style={{
    flex: isAccordionOpen ? "1 1 45rem" : "1 1 50rem", // Adjust width dynamically
    height: isAccordionOpen ? "45rem" : "50rem", // Adjust height dynamically
  }}>
         {/* Replace Image with Video */}
      
        {/* For a locally stored video */}
        {/* Uncomment this block if using a local video */}
        {/* 
        <video
          src="/assets/videos/advertisement.mp4"
          controls
          autoPlay
          loop
          muted
          style={{ width: "100%", borderRadius: "10px" }}
        ></video> 
        */}

        {/* For YouTube Video */}
       
        <iframe
   width="100%"
    height="100%"
  src="https://www.youtube.com/embed/fJO7pGDL0RI?autoplay=1&loop=1&playlist=fJO7pGDL0RI&mute=1"
  title="Advertisement Video"
  frameBorder="0"
  allow="autoplay; encrypted-media"
  allowFullScreen
  style={{ borderRadius: ".5rem" }}
  className="video"
></iframe>
      </div>
        <div className="accordion-container">
          {faqData.map((faq, index) => (
            <div
              className={`accordion ${activeIndex === index ? "active" : ""}`}
              key={index}
            >
              <div
                className="accordion-heading"
                onClick={() => toggleAccordion(index)}
                style={{ cursor: "pointer" }}
              >
                <h3>{faq.question}</h3>
                <i
                  className={`fa-solid ${
                    activeIndex === index ? "fa-minus" : "fa-plus"
                  }`}
                />
              </div>
              <p
                className="accordion-content"
                style={{
                  maxHeight: activeIndex === index ? "200px" : "0",
                  overflow: "hidden",
                  transition: "max-height 0.3s ease",
                }}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
        </div>
      </section>
    </>
  );
};

export default FaqsArea;
