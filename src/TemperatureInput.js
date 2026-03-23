function TemperatureInput({ temperature, onTemperatureChange }) {
  return (
    <input
      type="number"
      value={temperature}
      onChange={(e) => onTemperatureChange(e.target.value)}
      placeholder="Température °C"
      style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px', width: '100%' }}
    />
  );
}

export default TemperatureInput;