'use client';

import { useState } from 'react';

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [rideType, setRideType] = useState('Bike');

  return (
    <main style={{
      minHeight: '100vh',
      background: '#071827',
      color: 'white',
      padding: '24px',
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>
      <h1 style={{color:'#19c5d5',fontSize:'40px'}}>
        K RIDE 🚕
      </h1>
      <h2>آپ کی منزل، ہماری ذمہ داری</h2>
      <p>کراچی کی آسان اور محفوظ رائیڈ سروس</p>

      <div style={{
        maxWidth:'450px',
        margin:'30px auto',
        padding:'22px',
        background:'#10283a',
        borderRadius:'18px'
      }}>
        <h2>اپنی رائیڈ منتخب کریں</h2>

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

        <h3>رائیڈ کی قسم</h3>
        <select
          value={rideType}
          onChange={e=>setRideType(e.target.value)}
          style={inputStyle}
        >
          <option>Bike</option>
          <option>Rickshaw</option>
          <option>Car</option>
        </select>

        <button
          onClick={() => {
            if (!pickup || !drop) {
              alert('براہ کرم Pickup اور Drop Location درج کریں');
              return;
            }
            alert('آپ کی درخواست تیار ہے۔ اصل رائیڈ بکنگ کا نظام ابھی بن رہا ہے۔');
          }}
          style={{
            width:'100%',
            padding:'15px',
            background:'#19c5d5',
            border:0,
            borderRadius:'10px',
            fontWeight:'bold',
            fontSize:'17px'
          }}
        >
          رائیڈ تلاش کریں
        </button>
      </div>

      <p>Bike | Rickshaw | Car</p>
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
  boxSizing:'border-box' as const,
  fontSize:'16px'
};
