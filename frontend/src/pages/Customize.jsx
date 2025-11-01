import React, { useState } from 'react';
import './Customize.css';

const Customize = () => {
  const [shoeType, setShoeType] = useState("sneakers");
  const [material, setMaterial] = useState("leather");
  const [color, setColor] = useState("red");
  const [sole, setSole] = useState("rubber");
  const [size, setSize] = useState(6);
  const [laces, setLaces] = useState("flat");
  const [branding, setBranding] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const customizationDetails = {
      shoeType,
      material,
      color,
      sole,
      size,
      laces,
      branding
    };
    console.log("Shoe Customization Details:", customizationDetails);
    alert("Customization submitted! ");
  };

  return (
    <div className="container">
      <h2 className="title">Shoe Customization</h2>
      <form className="customization-form" onSubmit={handleSubmit}>
        <label htmlFor="shoe-type">Customize Your Shoe:</label>
        <select id="shoe-type" value={shoeType} onChange={(e) => setShoeType(e.target.value)}>
          <option value="sneakers">Sneakers</option>
          <option value="boots">Boots</option>
          <option value="heels">Heels</option>
        </select>

        <label htmlFor="material">Material:</label>
        <select id="material" value={material} onChange={(e) => setMaterial(e.target.value)}>
          <option value="leather">Leather</option>
          <option value="suede">Suede</option>
          <option value="mesh">Mesh</option>
        </select>

        <label htmlFor="color">Color:</label>
        <select id="color" value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="red">Red</option>
          <option value="black">Black</option>
          <option value="white">White</option>
        </select>

        <label htmlFor="sole">Sole Type:</label>
        <select id="sole" value={sole} onChange={(e) => setSole(e.target.value)}>
          <option value="rubber">Rubber</option>
          <option value="foam">Foam</option>
          <option value="leather">Leather</option>
        </select>

        <label htmlFor="size">Shoe Size:</label>
        <input
          type="number"
          id="size"
          min="5"
          max="12"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />

        <label htmlFor="laces">Laces Type:</label>
        <select id="laces" value={laces} onChange={(e) => setLaces(e.target.value)}>
          <option value="flat">Flat</option>
          <option value="round">Round</option>
          <option value="no-laces">No Laces</option>
        </select>

        <label htmlFor="branding">Custom Branding / Logo:</label>
        <input
          type="text"
          id="branding"
          placeholder="Enter text or upload a logo"
          value={branding}
          onChange={(e) => setBranding(e.target.value)}
        />

        <button type="submit">Submit Customization</button>
      </form>
    </div>
  );
};

export default Customize;