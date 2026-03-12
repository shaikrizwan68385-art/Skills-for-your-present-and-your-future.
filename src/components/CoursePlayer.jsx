import React, { useState, useEffect } from 'react';
import './CoursePlayer.css';

const COURSE_CONTENT_MAP = {
  'ts-2023': [
    { id: 1, title: '1. Introduction to TypeScript', duration: '15:20', type: 'video', youtubeId: 'BwuLxPH8IDs' },
    { id: 2, title: '2. TS Setup and Config', duration: '20:15', type: 'video', youtubeId: 'd56mG7DezGs' },
    { id: 3, title: '3. Types and Interfaces', duration: '35:10', type: 'video', youtubeId: 'zQnBQ4tB3ZA' },
  ],
  'docker': [
    { id: 1, title: '1. What is Docker?', duration: '22:10', type: 'video', youtubeId: 'Gjnup-PuquQ' },
    { id: 2, title: '2. Images & Containers', duration: '41:21', type: 'video', youtubeId: 'pTFZFxd4hOI' },
    { id: 3, title: '3. Docker Compose', duration: '25:00', type: 'video', youtubeId: 'Qw9zlE3t8Ko' },
  ],
  'sql-mastery': [
    { id: 1, title: '1. Intro to Databases', duration: '30:38', type: 'video', youtubeId: 'HXV3zeQKqGY' },
    { id: 2, title: '2. SELECT and WHERE', duration: '45:10', type: 'video', youtubeId: '7S_tz1z_5bA' },
    { id: 3, title: '3. JOINs Explained', duration: '50:20', type: 'video', youtubeId: '9yeOJ0ZMUYw' },
  ],
  'python-ds': [
    { id: 1, title: '1. Python Basics', duration: '45:00', type: 'video', youtubeId: 'kqtD5dpn9C8' },
    { id: 2, title: '2. Variables & Types', duration: '32:15', type: 'video', youtubeId: 'vKqVnr0BEJQ' },
    { id: 3, title: '3. Lists & Data Structures', duration: '40:10', type: 'video', youtubeId: 'W8KRzm-HUcc' },
    { id: 4, title: '4. Functions', duration: '28:20', type: 'video', youtubeId: '9Os0o3wzS_I' },
    { id: 5, title: '5. Pandas Introduction', duration: '55:30', type: 'video', youtubeId: 'vmEHCJofslg' },
  ],
  'java-apna-college': [
    { id: 1, title: '1. Intro to Java (Apna College)', duration: '55:23', type: 'video', youtubeId: 'yRpLlJmRo2w' },
    { id: 2, title: '2. Variables & Data Types', duration: '42:15', type: 'video', youtubeId: 'bQssjD20zck' },
    { id: 3, title: '3. Conditional Statements', duration: '38:10', type: 'video', youtubeId: '9dJp1-gTz40' },
    { id: 4, title: '4. Loops in Java', duration: '50:45', type: 'video', youtubeId: '0bJkgQLMECA' },
  ],
  'sigma-apna-college': [
    { id: 1, title: '1. HTML/CSS Crash Course', duration: '1:30:15', type: 'video', youtubeId: 'HcOc7P5BMi4' },
    { id: 2, title: '2. JavaScript Basics', duration: '2:15:00', type: 'video', youtubeId: 'W6NZfCO5SIk' },
    { id: 3, title: '3. React Initialization', duration: '1:45:20', type: 'video', youtubeId: 'bMknfKXIFA8' },
  ],
  'machine-learning': [
    { id: 1, title: '1. ML Explained', duration: '35:20', type: 'video', youtubeId: 'i_LwzRmA_08' },
    { id: 2, title: '2. Regression Models', duration: '42:10', type: 'video', youtubeId: 'J_LnPL3Qg70' },
  ],
  'ui-ux-design': [
    { id: 1, title: '1. UI/UX Basics', duration: '45:00', type: 'video', youtubeId: 'c9Wg6Cb_YlM' },
    { id: 2, title: '2. Figma Tutorial', duration: '1:12:30', type: 'video', youtubeId: 'jwNmEW_E1E' }
  ],
  'cyberpunk-security': [
    { id: 1, title: '1. Introduction to Ethical Hacking', duration: '2:10:00', type: 'video', youtubeId: '3Kq1MIfTWCE' },
    { id: 2, title: '2. Linux for Hackers', duration: '1:50:20', type: 'video', youtubeId: 'lZAoFs75_cs' },
  ],
  'digital-marketing': [
    { id: 1, title: '1. Marketing Fundamentals', duration: '55:10', type: 'video', youtubeId: 'bixR-KIJKYM' },
    { id: 2, title: '2. SEO Crash Course', duration: '1:05:00', type: 'video', youtubeId: 'DvwHL0AEYkM' },
  ]
};

const DEFAULT_PLAYLIST = [
  { id: 1, title: 'Welcome to the Course', duration: '10:00', type: 'video', youtubeId: 'jNQXAC9IVRw' } // Me at the zoo (fallback)
];

const CoursePlayer = ({ courseId, onBack }) => {
  const [playlist, setPlaylist] = useState(DEFAULT_PLAYLIST);
  const [activeVideo, setActiveVideo] = useState(DEFAULT_PLAYLIST[0]);

  useEffect(() => {
    const courseContent = COURSE_CONTENT_MAP[courseId] || DEFAULT_PLAYLIST;
    setPlaylist(courseContent);
    setActiveVideo(courseContent[0]);
  }, [courseId]);

  return (
    <div className="course-player-container">
      <div className="course-player-header">
        <button className="back-btn" onClick={onBack}>
          &larr; Back to Dashboard
        </button>
        <h2 className="playing-course-title">Playing: {courseId}</h2>
      </div>

      <div className="course-player-layout">
        <div className="video-section">
          <div className="video-player-placeholder">
            {activeVideo.type === 'video' ? (
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                title={activeVideo.title}
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            ) : (
              <div className="dummy-quiz-screen">
                <span className="quiz-icon">📝</span>
                <p>Quiz: {activeVideo.title}</p>
                <button className="button button-primary" onClick={() => alert("Quiz features coming soon!")}>Start Quiz</button>
              </div>
            )}
          </div>
          <div className="video-details">
            <h3>{activeVideo.title}</h3>
            <p className="instructor-note">Instructor: Please watch the video carefully and follow along with the code.</p>
          </div>
        </div>

        <div className="playlist-sidebar">
          <div className="playlist-header">
            <h3>Course Content</h3>
            <span className="playlist-stats">{playlist.length} items</span>
          </div>
          <div className="playlist-items">
            {playlist.map((item) => (
              <div 
                key={item.id} 
                className={`playlist-item ${activeVideo.id === item.id ? 'active' : ''}`}
                onClick={() => setActiveVideo(item)}
              >
                <div className="item-icon">
                  {item.type === 'video' ? '📺' : '❓'}
                </div>
                <div className="item-info">
                  <div className="item-title">{item.title}</div>
                  <div className="item-duration">{item.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePlayer;
