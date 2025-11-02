import React from 'react'

const CountArea = () => {
  return (
    <div className="counting linear-bg">
    <div className="box">
      <i className="fa-solid fa-users" />
      <div className="text">
        <div className="count" data-count={200}>
          200+
        </div>
        <h3>Players</h3>
      </div>
    </div>
    <div className="box">
      <i className="fa-solid fa-award" />
      <div className="text">
        <div className="count" data-count={50}>
          50+
        </div>
        <h3>awards</h3>
      </div>
    </div>
    <div className="box">
      <i className="fa-solid fa-baseball-bat-ball" />
      <div className="text">
        <div className="count" data-count={2000}>
          1000+
        </div>
        <h3>matches</h3>
      </div>
    </div>
    <div className="box">
      <i className="fa-solid fa-user-tie" />
      <div className="text">
        <div className="count" data-count={10}>
          10+
        </div>
        <h3>Staff</h3>
      </div>
    </div>
    {/* <div className="image">
      <img src="assets/images/Logo/GNCCLogo3.png" alt="logo" />
    </div> */}
  </div>
  )
}

export default CountArea
