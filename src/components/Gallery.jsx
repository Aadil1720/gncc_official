import React from 'react';


const teamData = [
    {
      name: 'beck harvey',
      role: 'Head Coach',
      image: '../../assets/images/Team/Management/1.jpg',
      socialLinks: [
        { icon: 'fa-facebook-f', url: '#' },
        { icon: 'fa-linkedin-in', url: '#' },
        { icon: 'fa-x-twitter', url: '#' },
        { icon: 'fa-instagram', url: '#' },
      ],
    },
    {
      name: 'harper cohen',
      role: 'Team Manager',
      image: '../../assets/images/Team/Management/2.jpg',
      socialLinks: [
        { icon: 'fa-facebook-f', url: '#' },
        { icon: 'fa-linkedin-in', url: '#' },
        { icon: 'fa-x-twitter', url: '#' },
        { icon: 'fa-instagram', url: '#' },
      ],
    },
    // More team members here...
  ];
const Gallery = ({ teamData }) => {
  return (
    <section className="management">
      <div className="heading">
        <h2>management</h2>
        <p>
          <i className="fa-solid fa-user-tie"></i>
          Our Leadership & Staff
          <i className="fa-solid fa-user-tie"></i>
        </p>
      </div>

      <div className="box-container">
        {teamData.map((member, index) => (
          <div className="team-item" key={index}>
            <div className="image">
              <img src={member.image} alt={`Management-Image-${index + 1}`} />
              <div className="icon-container">
                {member.socialLinks.map((link, i) => (
                  <a href={link.url} key={i}>
                    <i className={`fa-brands ${link.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div className="content">
              <h2>{member.name}</h2>
              <h5>{member.role}</h5>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
