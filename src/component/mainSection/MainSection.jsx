import React from "react";
import "./MainSection.css";
import { FaStar } from "react-icons/fa";
import { MdContentPaste } from "react-icons/md";
import { MdWatchLater } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
export default function MainSection() {
  const navigate = useNavigate()
  return (
    <div className="main-section">
      {/* Left Side */}
      <div className="course-details">
        <img className="course-image" src="/img/course.jpg" alt="Course" />

        <h3 className="rating">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} color="#FFD700" /> 
          ))}
          <span style={{ marginLeft: "8px", color: "#555" }}>(4.7)</span>
        </h3>
        <h1 className="course-title">
          Web Development Fully Complete Guideline
        </h1>

        <div className="course-info">
          <p>
            <span>
              {" "}
              <MdContentPaste />{" "}
            </span>
            Lesson 10
          </p>
          <p>
            {" "}
            <span>
              <MdWatchLater />
            </span>
            9.00AM - 01.00PM
          </p>

          <p>
            <span>
              <FaUser />{" "}
            </span>
            Students 20+
          </p>
        </div>
        <hr />
        <div className="tabs">
          <button className="active">Overview</button>
          <button>Curriculum</button>
          <button>Instructor</button>
          <button>Reviews</button>
        </div>

        <h2 className="descriptio-course">Course Description</h2>
        <p className="about-course">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim.. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          Duis aute irure dolor in reprehenderit in voluptate velit esse
          cillum..
        </p>

        <h2 className="descriptio-course">
          What Will I Learn From This Course?
        </h2>
        <p className="about-course">
          Himenaeos. Vestibulum sollicitudin varius mauris non dignissim. Sed
          quis iaculis est. Nulla quam neque, interdum vitae fermentum lacinia,
          interdum eu magna. Mauris non posuere tellus. Donec quis euismod
          tellus. Nam vel lacus eu nisl bibendum accumsan vitae vitae nibh. Nam
          nec eros id magna hendrerit sagittis Nullam sed mi non odio feugiat
          volutpat sit amet nec elit. Maecenas id hendrerit ipsum
        </p>
      </div>

      {/* Right Side */}
      <div className="course-sidebar">
        <img src="/img/course1.jpg" alt="Students" className="sidebar-image" />

        <div className="price">
          <p style={{ color: "#333931" }}>Courses Free</p>
          <div style={{ flexGrow: 1 }}></div>
          <span className="old-price">$120</span>
          <span className="new-price">$60</span>
        </div>

        <p className="guarantee">29-Day Money-Back Guarantee</p>
        <button onClick={
          () => {
            navigate("/payment")
          }
        } className="buy-btn">BUY NOW</button>

        <ul className="sidebar-list">
          <li>
            <b>Duration:</b> 4 Hours
          </li>
          <li>
            <b>Enrolled:</b> 100
          </li>
          <li>
            <b>Lectures:</b> 80
          </li>
          <li>
            <b>Skill Level:</b> Basic
          </li>
          <li>
            <b>Optional:</b> Monday–Friday
          </li>
          <li>
            <b>Language:</b> English
          </li>
        </ul>
      </div>
    </div>
  );
}
