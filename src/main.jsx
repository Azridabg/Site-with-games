import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import Navbar from './components/Navbar';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';
import Tiktactoe from '../games/tiktactoe';
import GuessNumber from '../games/guessTheNumber';
import FloppyBird from "../games/floppyBird";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginView />}></Route>
        <Route path="/register" element={<RegisterView />}></Route>
        <Route path="/" element={<HomeView />} />
        <Route path="/about" element={<AboutView />} />
        <Route path="/games/tiktactoe" element={<Tiktactoe />} />
        <Route path="/games/guessTheNumber" element={<GuessNumber />} />
        <Route path="/games/floppyBird" element={<FloppyBird />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
