import React from 'react'

const Register = () => {
  return (
    <section className="register">
    <form
      className="form"
      action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Pages/example.php"
    >
      <h3>register</h3>
      <input
        type="text"
        name="name"
        placeholder="enter your name"
        id="name"
        className="box"
      />
      <input
        type="email"
        name="email"
        placeholder="enter your email"
        id="email"
        className="box"
      />
      <input
        type="password"
        name="password"
        placeholder="enter your password"
        id="password"
        className="box"
      />
      <input
        type="password"
        name="repeat-password"
        placeholder="repeat your password"
        id="repeat-password"
        className="box"
      />
      <div className="terms">
        <input type="checkbox" name="remember-me" id="remember-me" />
        <label htmlFor="remember-me">
          {" "}
          i agree with the <span>terms &amp; conditions</span>{" "}
        </label>
      </div>
      <button type="submit" className="btn" name="register" id="register">
        register
      </button>
      <p>
        already have an account?{" "}
        <a className="link" href="Login.html">
          login
        </a>
      </p>
    </form>
  </section>
  
  )
}

export default Register
