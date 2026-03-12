import React from 'react';
import './CourseCard.css';

const CourseCard = ({ course, onClick }) => {
  return (
    <div className="course-card" onClick={onClick}>
      <div className="course-image-wrapper">
        <img src={course.image} alt={course.title} className="course-image" />
      </div>
      <div className="course-info">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-instructor">{course.instructor}</p>
        <div className="course-rating">
          <span className="rating-score">{course.rating}</span>
          <div className="rating-stars">
            {/* Simple static stars representation */}
            ★★★★★
          </div>
          <span className="rating-reviews">({course.reviews.toLocaleString()})</span>
        </div>
        <div className="course-price">₹{course.price}</div>
      </div>
    </div>
  );
};

export default CourseCard;
