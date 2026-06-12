import React from "react";

function AccountSettings() {
  return (
    <div className="mobile-container account-page">
      <h2 className="account-title">
        Account Settings
      </h2>

      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-image-wrapper">
            <img
              src="/profile.jpg"
              alt="profile"
              className="profile-image"
            />

            <div className="camera-icon">
              +
            </div>
          </div>

          <div>
            <h3>Marry Doe</h3>
            <p>Marry@gmail.com</p>
          </div>
        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod
          Tempor Invidunt Ut Labore
          Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

export default AccountSettings;