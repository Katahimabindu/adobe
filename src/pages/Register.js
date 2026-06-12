import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [agency, setAgency] = useState("yes");

  return (
    <div className="mobile-container register-page">
      <div className="register-content">
        <h1>Create your PopX account</h1>

        <div className="input-group">
          <label>Full Name*</label>
          <input
            type="text"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-group">
          <label>Phone number*</label>
          <input
            type="text"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-group">
          <label>Email address*</label>
          <input
            type="email"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-group">
          <label>Password*</label>
          <input
            type="password"
            placeholder="Marry Doe"
          />
        </div>

        <div className="input-group">
          <label>Company name</label>
          <input
            type="text"
            placeholder="Marry Doe"
          />
        </div>

        <div className="agency-section">
          <p>Are you an Agency?*</p>

          <div className="radio-group">
            <label className="radio-option">
              <input
                type="radio"
                checked={agency === "yes"}
                onChange={() => setAgency("yes")}
              />
              Yes
            </label>

            <label className="radio-option">
              <input
                type="radio"
                checked={agency === "no"}
                onChange={() => setAgency("no")}
              />
              No
            </label>
          </div>
        </div>

        <button
          className="create-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;