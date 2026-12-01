
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

const MapPicker = dynamic(() => import('./MapPicker'), {
  ssr: false,
  loading: () => <p>نقشہ لوڈ ہو رہا ہے...</p>
});

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [rideType, setRideType] = useState('Bike');
  const [loading, setLoading] = useState(false);

  async function bookRide() {
    if (!pickup.trim() || !drop.trim()) {
      alert('براہ کرم Pickup اور Drop کی جگہ منتخب کریں');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/Rides`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            pickup: pickup.trim(),
            drop: drop.trim(),
            ride_type: rideType,
            status: 'pending'
          })
        }
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      alert('آپ کی رائیڈ درخواست کامیابی سے جمع ہو گئی!');
      setPickup('');
      setDrop('');
    } catch (error) {
      console.error(error);
      alert('رائیڈ محفوظ نہیں ہوئی۔ ڈیٹابیس کی اجازت چیک کریں۔');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#071827',
      color: 'white',
      padding: '20px',
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>
      <h1 style={{ color: '#19c5d5', fontSize: '40px' }}>
        K RIDE 🚕
      </h1>

      <h2>آپ کی منزل، ہماری ذمہ داری</h2>
      <p>کراچی کی آسان اور محفوظ رائیڈ سروس</p>

      <div style={{
        maxWidth: '500px',
        margin: '25px auto',
        padding: '20px',
        background: '#10283a',
        borderRadius: '18px'
      }}>
        <h2>Pickup Location</h2>
        <p>نقشہ حرکت دے کر اپنی پک اپ جگہ منتخب کریں</p>

        <MapPicker
          onLocationChange={(loc) =>
            setPickup(`${loc.lat.toFixed(6)}, ${loc.lng.toFixed(6)}`)
          }
        />

        <input
          placeholder="Pickup Coordinates"
          value={pickup}
          onChange={e => setPickup(e.target.value)}
          style={inputStyle}
        />

        <h2>Drop Location</h2>
        <p>نقشہ حرکت دے کر اپنی منزل منتخب کریں</p>

        <MapPicker
          onLocationChange={(loc) =>
            setDrop(`${loc.lat.toFixed(6)}, ${loc.lng.toFixed(6)}`)
          }
        />

        <input
          placeholder="Drop Coordinates"
          value={drop}
          onChange={e => setDrop(e.target.value)}
          style={inputStyle}
        />

        <h3>رائیڈ کی قسم</h3>

        <select
          value={rideType}
          onChange={e => setRideType(e.target.value)}
          style={inputStyle}
        >
          <option>Bike</option>
          <option>Rickshaw</option>
          <option>Car</option>
        </select>

        <button
          onClick={bookRide}
          disabled={loading}
          style={{
            width: '100%',
            padding: '15px',
            background: '#19c5d5',
            border: 0,
            borderRadius: '10px',
            fontWeight: 'bold',
            fontSize: '17px'
          }}
        >
          {loading ? 'انتظار کریں...' : 'رائیڈ بک کریں'}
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
  width: '100%',
  padding: '14px',
  marginTop: '12px',
  marginBottom: '20px',
  borderRadius: '9px',
  border: '1px solid #345267',
  boxSizing: 'border-box' as const,
  fontSize: '16px'
};
