import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [celsius, setCelsius] = useState('');

  const fahrenheit = celsius !== '' ? ((celsius * 9) / 5 + 32).toFixed(1) : '';

  const handleCelsius = (val) => setCelsius(val);
  const handleFahrenheit = (val) => setCelsius(val !== '' ? (((val - 32) * 5) / 9).toFixed(1) : '');

  return (
    <div style={{ fontFamily: 'sans-serif', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <TemperatureInput temperature={celsius} onTemperatureChange={handleCelsius} />
        <span style={{ color: '#888' }}>°C</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <TemperatureInput temperature={fahrenheit} onTemperatureChange={handleFahrenheit} />
        <span style={{ color: '#888' }}>°F</span>
      </div>
      <p style={{ color: celsius ? '#333' : '#aaa' }}>
        {celsius ? `${celsius} °C = ${fahrenheit} °F` : 'Aucune température saisie'}
      </p>
    </div>
  );
}

export default TemperatureConvertor;