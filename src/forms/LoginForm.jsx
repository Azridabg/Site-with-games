import React from 'react';
import '../views/LoginView.css';
export default function LoginForm() {

  function loginClick() {
    // send to backend functionality
  }

  return (
    <div id='loginWrapper'>
      <div id="loginHeader">Влез в акаунта си</div>

      <form id="loginForm" action="/login" method="GET">


        <div className="form-group">
          <label htmlFor="email">Имейл</label>
        </div>

        <input
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          placeholder="example@gmail.com"
        />




        <div className="form-group">
          <label htmlFor="password">Парола</label>
        </div>

        <input
          type="password"
          id="password"
          name="password"
          required
          minLength="6"
          autoComplete="new-password"
          placeholder="Въведи парола"
        />


        <button id="loginBtn" type="submit" onClick={loginClick}>Влез в акаунта си</button>
      </form>

    </div>
  )
}