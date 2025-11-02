import React from 'react';

const historyData = [
  {
    period: '1990 - 1995',
    title: 'Founding Years',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur quia cupiditate consequatur quam quisquam amet aspernatur adipisci, sunt eius perferendis? Lorem ipsum dolor sit. Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit.',
  },
  {
    period: '1996 - 2000',
    title: 'Early Achievements',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur quia cupiditate consequatur quam quisquam. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet consectetur adipisicing.',
  },
  {
    period: '2001 - 2010',
    title: 'Expansion and Development',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur quia cupiditate consequatur quam quisquam amet aspernatur adipisci, sunt eius perferendis? Lorem ipsum dolor sit, amet consectetur.',
  },
  {
    period: '2011 - Present',
    title: 'Modern Era',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur quia cupiditate consequatur quam quisquam amet aspernatur adipisci, sunt eius perferendis? Lorem ipsum dolor sit amet. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorum, incidunt.',
  },
];

const History = () => {
  return (
    <section className="history">
      <div className="heading">
        <h2>our history</h2>
        <p>
          <i className="fa-solid fa-baseball-bat-ball"></i>
          Milestones & Achievements
          <i className="fa-solid fa-baseball-bat-ball"></i>
        </p>
      </div>

      <div className="box-container">
        <div className="content">
          {historyData.map((item, index) => (
            <div
              className={`content-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={index}
            >
              <div className="year">
                <span>{item.period}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
          <div className="image">
            <img
              src="../../assets/images/About/History/History.png"
              alt="History Image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
