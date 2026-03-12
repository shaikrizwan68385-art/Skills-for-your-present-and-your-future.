import React, { useState } from 'react';
import CourseCard from './CourseCard';
import './Courses.css';

const MOCK_COURSES = [
  {
    id: 'sql-mastery',
    title: 'The Complete SQL Bootcamp 2024',
    instructor: 'Database Training',
    rating: 4.9,
    reviews: 21000,
    price: 3499,
    image: 'https://images.unsplash.com/photo-1544383835-b2861c8c50c0?auto=format&fit=crop&q=80&w=400',
    category: 'SQL'
  },
  {
    id: 'java-apna-college',
    title: 'Alpha 5.0 - Java Data Structures & Algorithms',
    instructor: 'Apna College (Shradha Didi & Aman Bhaiya)',
    rating: 4.9,
    reviews: 125000,
    price: 4999,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
    category: 'Java'
  },
  {
    id: 'sigma-apna-college',
    title: 'Sigma 2.0 - Complete DSA + Web Dev',
    instructor: 'Apna College',
    rating: 4.9,
    reviews: 156000,
    price: 6499,
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400',
    category: 'All'
  },
  {
    id: 'python-ds',
    title: 'Python for Data Science and Machine Learning',
    instructor: 'Python Master',
    rating: 4.8,
    reviews: 35000,
    price: 3999,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=400',
    category: 'Python'
  },
  {
    id: 'stats-prob',
    title: 'Statistics & Probability for Data Science',
    instructor: 'Math Academics',
    rating: 4.7,
    reviews: 18000,
    price: 2999,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400',
    category: 'Data Science'
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning A-Z™: Hands-On Artificial Neural Networks',
    instructor: 'AI Experts',
    rating: 4.8,
    reviews: 42000,
    price: 4599,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=400',
    category: 'Data Science'
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning A-Z: AI, Python & R',
    instructor: 'AI Experts',
    rating: 4.9,
    reviews: 50000,
    price: 4599,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=400',
    category: 'Data Science'
  },
  {
    id: 'data-cleaning',
    title: 'Data Cleaning and Preprocessing for Machine Learning',
    instructor: 'Data Ninja',
    rating: 4.6,
    reviews: 9500,
    price: 2499,
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=400',
    category: 'Data Science'
  },
  {
    id: 'data-viz',
    title: 'Data Visualization with Python & Tableau',
    instructor: 'Viz Master',
    rating: 4.7,
    reviews: 14000,
    price: 3199,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400',
    category: 'Data Science'
  },
  {
    id: 'ui-ux-design',
    title: 'Complete UI/UX Design from Zero to Hero',
    instructor: 'Design Academy',
    rating: 4.8,
    reviews: 28000,
    price: 2499,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=400',
    category: 'Design'
  },
  {
    id: 'cyberpunk-security',
    title: 'The Complete Cyber Security Course: Ethical Hacking',
    instructor: 'Security Ninja',
    rating: 4.9,
    reviews: 65000,
    price: 5999,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
    category: 'Cybersecurity'
  },
  {
    id: 'digital-marketing',
    title: 'The Complete Digital Marketing Course',
    instructor: 'Marketing Pros',
    rating: 4.6,
    reviews: 80000,
    price: 1999,
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=400',
    category: 'Marketing'
  }
];

const TABS = ['All courses', 'Data Science', 'Python', 'Java', 'SQL', 'Design', 'Cybersecurity', 'Marketing'];
const Courses = ({ onCourseClick, searchQuery }) => {
  const [activeTab, setActiveTab] = useState('All courses');

  let filteredCourses = activeTab === 'All courses' 
    ? MOCK_COURSES 
    : MOCK_COURSES.filter(c => c.category === activeTab || c.category === 'All');

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredCourses = filteredCourses.filter(c => 
      c.title.toLowerCase().includes(query) || 
      c.instructor.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query)
    );
  }

  return (
    <section className="courses-section">
      <div className="courses-container">
        <h2 className="courses-title">
          {searchQuery ? 'Search Results' : 'All courses'}
        </h2>
        <p className="courses-subtitle">
          {searchQuery 
            ? `Showing results for "${searchQuery}"` 
            : '10 courses — new content added every month'}
        </p>
        
        <div className="tabs-container">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="courses-grid">
          {filteredCourses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onClick={() => onCourseClick(course.id)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
