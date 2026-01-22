import React from 'react';
import '../views/RegisterView.css';
export default function RegisterForm() {

  function registerClick() {
    // send to backend functionality
  }

  return (
    <div id='registerWrapper'>
      <div id="registerHeader">Регистрация</div>

      <form id="registerForm" action="/register" method="POST">

        <div className="form-group">
          <label htmlFor="name">Никнейм</label>
        </div>

        <input
          type="text"
          id="name"
          name="name"
          required
          autoComplete="name"
          placeholder="Въведи име"
        />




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





        <div className="form-group">
          <label htmlFor="confirmPassword">Повтори парола</label>
        </div>

        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          required
          minLength="6"
          autoComplete="new-password"
          placeholder="Повтори паролата"
        />





        <button id="registrationBtn" type="submit" onClick={registerClick}>Регистрация</button>
      </form>

    </div>
  )
}