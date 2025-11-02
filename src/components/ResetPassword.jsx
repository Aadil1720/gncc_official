import React from 'react'

const ResetPassword = () => {
  return (
    <section className="reset-pwd">
  <form
    className="form"
    action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Pages/example.php"
  >
    <h3>forgot password!</h3>
    <input
      type="email"
      name="email"
      placeholder="enter your email"
      id="email"
      className="box"
    />
    <button type="submit" className="btn" name="reset-link" id="reset-link">
      send reset link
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

export default ResetPassword
