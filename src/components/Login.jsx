import React from 'react'

const Login = () => {
  return (
    <section className="login">
  <form
    className="form"
    action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Pages/example.php"
  >
    <h3>login</h3>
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
    <div className="info">
      <div className="remember">
        <input type="checkbox" name="remember" id="remember-me" />
        <label htmlFor="remember-me"> remember me </label>
      </div>
      <div className="forgot">
        <a className="link" href="Reset-Password.html">
          forgot password?
        </a>
      </div>
    </div>
    <button type="submit" className="btn" name="login" id="login-btn">
      login
    </button>
    <p>
      don't have an account?{" "}
      <a className="link" href="Register.html">
        register
      </a>
    </p>
  </form>
</section>

  )
}

export default Login
