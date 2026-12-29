import React, { useState } from 'react';
import GreetingBanner from './components/GreetingBanner.jsx';
import MentorCard from './components/MentorCard.jsx';
import CustomButton from './components/CustomButton.jsx';
import SessionTimer from './components/SessionTimer.jsx';

export default function App() {
  const [visible, setVisible] = useState(true);
  return <main>
    <header><h1>Panel Sesi Belajar</h1><GreetingBanner name="peserta" /></header>
    <h2>Mentor sesi</h2>
    <div className="cards">
      <MentorCard name="Kayla Asyilaf" expertise="HTML dan CSS" color="#348871" />
      <MentorCard name="Fajar Ramadhan" expertise="JavaScript dan React" color="#7765b1" />
    </div>
    {visible && <SessionTimer />}
    <CustomButton onClick={() => setVisible(previous => !previous)}>
      {visible ? 'Sembunyikan timer' : 'Tampilkan timer'}
    </CustomButton>
  </main>;
}
