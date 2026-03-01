import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../layout/UserNavbar";
import UserFooter from "../layout/UserFooter";
import { ProgressBar } from "react-bootstrap";

function NutritionTracker() {
  const userDetails = useSelector((state) => state.userDetails);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/logout");
  };

  const goals = [
    { title: "Calories", target: 2000, consumed: 1450, unit: "kcal" },
    { title: "Protein", target: 150, consumed: 95, unit: "g" },
    { title: "Carbohydrates", target: 250, consumed: 180, unit: "g" },
    { title: "Fats", target: 70, consumed: 50, unit: "g" },
  ];

  const tips = [
    {
      title: "Hydration",
      text: "Drink at least 8 glasses of water a day to stay hydrated.",
    },
    {
      title: "Fruits & Veggies",
      text: "Fill half your plate with a colorful variety of fruits and vegetables.",
    },
    {
      title: "Whole Grains",
      text: "Choose whole-grain bread, pasta, and rice instead of refined grains.",
    },
    {
      title: "Mindful Eating",
      text: "Eat slowly, avoid distractions, and listen to your hunger cues.",
    },
    {
      title: "Balanced Diet",
      text: "Include lean proteins, healthy fats, and complex carbs in your meals.",
    },
  ];

  const meals = [
    { meal: "Breakfast", items: ["Oats with fruits", "Boiled eggs", "Green tea"] },
    { meal: "Lunch", items: ["Grilled chicken", "Brown rice", "Salad"] },
    { meal: "Dinner", items: ["Paneer curry", "Whole wheat chapati", "Steamed veggies"] },
  ];

  return (
    <div>
      <UserNavbar />

      {/* Nutritional Goals Section */}
      <div className="container nutrition-section mt-5">
        <h2 className="mb-4 text-center fw-bold">Your Nutritional Goals</h2>
        <div className="row">
          {goals.map((item, i) => {
            const progress = Math.min(
              Math.round((item.consumed / item.target) * 100),
              100
            );
            return (
              <div
                className="col-lg-3 col-md-6 col-sm-12 animate-fadeIn"
                key={i}
              >
                <div className="card mb-4 shadow-sm border-0 rounded-4">
                  <div className="card-body text-center">
                    <h5 className="card-title fw-bold">{item.title}</h5>
                    <p className="card-text">
                      {item.consumed} / {item.target} {item.unit}
                    </p>
                    <ProgressBar
                      now={progress}
                      label={`${progress}%`}
                      variant={
                        progress < 50
                          ? "danger"
                          : progress < 80
                          ? "warning"
                          : "success"
                      }
                      className="mb-2"
                    />
                    <a href="#" className="btn btn-sm btn-outline-primary">
                      Update
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Meal Section */}
      <div className="container my-5">
        <h2 className="mb-4 text-center fw-bold">Your Meals</h2>
        <div className="row">
          {meals.map((meal, i) => (
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={i}>
              <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{meal.meal}</h5>
                  <ul className="list-group list-group-flush">
                    {meal.items.map((food, idx) => (
                      <li className="list-group-item" key={idx}>
                        {food}
                      </li>
                    ))}
                  </ul>
                  <button className="btn btn-success btn-sm mt-3">
                    Add Food
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="container my-5">
        <h2 className="mb-4 text-center fw-bold">Nutrition Tips</h2>
        <div className="row">
          {tips.map((tip, i) => (
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={i}>
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{tip.title}</h5>
                  <p className="card-text">{tip.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Motivation Section */}
      <div className="container my-5 text-center">
        <div className="alert alert-info shadow-sm rounded-4">
          🌟 <strong>Consistency is key!</strong> Small, healthy choices every
          day add up to big results over time. Stay on track!
        </div>
      </div>

      <UserFooter />
    </div>
  );
}

export default NutritionTracker;
