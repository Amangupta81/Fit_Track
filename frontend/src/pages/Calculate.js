import React, { useState } from 'react';
import UserFooter from '../layout/UserFooter';
import UserNavbar from '../layout/UserNavbar';

function Calculate() {
  const [weight, setWeight] = useState('');
  const [heightValue, setHeightValue] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(heightValue);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      alert('Please enter valid values for weight and height.');
      return;
    }

    const heightInMeters = heightUnit === 'cm' ? h / 100 : h * 0.3048;
    const result = (w / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(result);

    const cat =
      result < 18.5 ? 'Underweight 🥗' :
      result < 24.9 ? 'Normal 🌟' :
      result < 29.9 ? 'Overweight ⚠️' :
                      'Obese 🚨';
    setCategory(cat);
  };

  return (
    <>
      <UserNavbar/>
      <section id="bmi-calculator" className="py-5 mt-5 mb-5">
        <div className="bmi-card container text-center">
          <h2>BMI Calculator</h2>
          <form onSubmit={calculateBMI} className="mx-auto" style={{ maxWidth: '500px' }}>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Enter your weight (kg)"
                min="1"
                step="0.1"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <select
                className="form-select"
                value={heightUnit}
                onChange={(e) => setHeightUnit(e.target.value)}
                required
              >
                <option value="cm">Height in Centimeters (cm)</option>
                <option value="feet">Height in Feet</option>
              </select>
            </div>
            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Enter Height"
                min="0.1"
                step="0.01"
                required
                value={heightValue}
                onChange={(e) => setHeightValue(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Calculate BMI
            </button>
          </form>

          {bmi && (
            <div id="bmi-result" className="bmi-result mt-4">
              <h4>Your BMI: <span>{bmi}</span></h4>
              <p className="category-alert">Category: {category}</p>
            </div>
          )}
        </div>
      </section>

      <UserFooter/>
    </>
  );
}

export default Calculate;
