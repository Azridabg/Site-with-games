import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <img className="icon" src="./images/icon.png" alt="Game Center" />
      <ul className="nav-list">
        <li>
          <NavLink to="/login" className={({ isActive }) => isActive ? "active-link" : ""}>
            Влез
          </NavLink>
        </li>
        <li>
          <NavLink to="/register" className={({ isActive }) => isActive ? "active-link" : ""}>
            Регистрация
          </NavLink>
        </li>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
            Начало
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>
            За нас
          </NavLink>
        </li>

        {/* Dropdown за Игри */}
        <li 
          className="dropdown" 
          ref={dropdownRef} 
          onClick={() => setOpen(o => !o)}
        >
          <span className="dropbtn">Игри</span>
          {open && (
            <ul className="dropdown-menu">
              <li>
                <NavLink to="/games/tiktactoe" className="dropdown-item">
                  Tik tac toe
                </NavLink>
              </li>
              <li>
                <NavLink to="/games/guessTheNumber" className="dropdown-item">
                  NumberGuesser
                </NavLink>
              </li>
              <li>
                <NavLink to="/games/floppyBird" className="dropdown-item">
                  Floppy Bird
                </NavLink>
              </li>
              <li>
                <NavLink to="/games/pacman" className="dropdown-item">
                  Pac-Man
                </NavLink>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
