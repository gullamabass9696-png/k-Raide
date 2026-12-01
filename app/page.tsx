'use client';

import { useState } from 'react';

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');

  return (
    <main style={{
      minHeight: '100vh',
      background: '#071827',
      color: 'white',
      padding: '25px',
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>
      <h1 style={{color:'#19c5d5',fontSize:'42px'}}>
        K RIDE 🚕
      </h1>

      <h2>آپ کی منزل، ہماری ذمہ داری</h2>
      <p>Karachi Ride Booking Platform</p>

      <div style={{
        maxWidth:'450px',
        margin:'35px auto',
        padding:'25px',
        background:'#10283a',
        borderRadius:'18px'
      }}>
        <h2>اپنی رائیڈ بک کریں</h2>

        <input
          placeholder="Pickup Location"
          value={pickup}
          onChange={e=>setPickup(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Drop Location"
          value={drop}
          onChange={e=>setDrop(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={()=>alert('K RIDE جلد آپ کے لیے دستیاب ہوگی!')}
          style={{
            width:'100%',
            padding:'15px',
            background:'#19c5d5',
            border:0,
            borderRadius:'10px',
            fontWeight:'bold'
          }}
        >
          رائیڈ بک کریں
        </button>
      </div>

      <p>Cash + Online Payment</p>
      <p>Karachi, Pakistan</p>
      <small>© 2026 K RIDE</small>
    </main>
  );
}

const inputStyle = {
  width:'100%',
  padding:'14px',
  marginBottom:'15px',
  borderRadius:'9px',
  border:'1px solid #345267',
  boxSizing:'border-box' as const
};
