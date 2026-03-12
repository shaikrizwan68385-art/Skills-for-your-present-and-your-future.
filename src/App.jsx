import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Courses from './components/Courses'
import AuthModal from './components/AuthModal'
import PaymentModal from './components/PaymentModal'
import CoursePlayer from './components/CoursePlayer'
import AIChatModal from './components/AIChatModal'

function App() {
  const [authModal, setAuthModal] = useState({ isOpen: false, type: 'login' }); // type: 'login' | 'signup'
  const [paymentModal, setPaymentModal] = useState({ isOpen: false, courseId: null });
  const [aiChatModalOpen, setAIChatModalOpen] = useState(false);
  const [purchasedCourseId, setPurchasedCourseId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const openAuthModal = (type) => setAuthModal({ isOpen: true, type });
  const closeAuthModal = () => setAuthModal({ isOpen: false, type: 'login' });

  const openPaymentModal = (courseId) => setPaymentModal({ isOpen: true, courseId });
  const closePaymentModal = () => setPaymentModal({ isOpen: false, courseId: null });

  const handlePaymentSuccess = (courseId) => {
    setPurchasedCourseId(courseId);
    closePaymentModal();
  };

  return (
    <div className="app">
      <Navbar 
        onLoginClick={() => openAuthModal('login')} 
        onSignupClick={() => openAuthModal('signup')} 
        onAIAssistantClick={() => setAIChatModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className="main-content">
        {purchasedCourseId ? (
          <CoursePlayer courseId={purchasedCourseId} onBack={() => setPurchasedCourseId(null)} />
        ) : (
          <>
            <Hero onSignupClick={() => openAuthModal('signup')} />
            <Courses onCourseClick={openPaymentModal} searchQuery={searchQuery} />
          </>
        )}
      </main>

      {authModal.isOpen && (
        <AuthModal type={authModal.type} onClose={closeAuthModal} />
      )}

      {paymentModal.isOpen && (
        <PaymentModal 
          courseId={paymentModal.courseId} 
          onClose={closePaymentModal} 
          onSuccess={() => handlePaymentSuccess(paymentModal.courseId)}
        />
      )}

      <AIChatModal isOpen={aiChatModalOpen} onClose={() => setAIChatModalOpen(false)} />
    </div>
  )
}

export default App
