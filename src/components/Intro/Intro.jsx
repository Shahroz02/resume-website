import React from "react";
import profilePic from "../../assets/profile.jpg";

export default function Intro() {
  return (
    <section className="section">
      <img src={profilePic} alt="Profile" className="profile-pic" />
      <h1>Shahroz Naseer</h1>
      <p><strong>Email:</strong> shahroznaseer949@gmail.com</p>
      <p><strong>Phone:</strong> 0321-2643010</p>
      <p><strong>Address:</strong> House No E59/A, First Floor, Street No 1, Nadirabad, Bedian Road, Lahore Cantt</p>
    </section>
  );
}



