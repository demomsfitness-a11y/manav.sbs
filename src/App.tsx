import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from './firebase';
import { DataService } from './services/dataService';
import { 
  GymSettings, MembershipPlan, Announcement, GalleryPhoto 
} from './types';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Plans from './components/Plans';
import Gallery from './components/Gallery';
import Announcements from './components/Announcements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MembershipForm from './components/MembershipForm';
import AdminLogin from './components/AdminLogin';
import UserPanel from './components/UserPanel';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [localAdmin, setLocalAdmin] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  
  // Modals
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);

  // App Data States
  const [settings, setSettings] = useState<GymSettings>({
    id: 'gym_settings',
    phone: '+1 (555) 123-4567',
    email: 'info@msfitness.com',
    address: '123 Muscle Boulevard, Strength City, SC 90210',
    whatsapp: '+15551234567',
    footerDetails: '© 2026 MS Fitness Gym. Built for ultimate performance and strength. All rights reserved.'
  });
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);

  // Firebase auth sync
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsub;
  }, []);

  // Is Admin verification
  const isAdmin = localAdmin || (user !== null && user.email === 'singhalmanav58@gmail.com');

  // Load Initial Settings & Content from Firestore / Local Fallback
  useEffect(() => {
    async function fetchAllData() {
      try {
        const [loadedSettings, loadedPlans, loadedAnnouncements, loadedGallery] = await Promise.all([
          DataService.getSettings(),
          DataService.getPlans(),
          DataService.getAnnouncements(),
          DataService.getGallery()
        ]);
        setSettings(loadedSettings);
        setPlans(loadedPlans);
        setAnnouncements(loadedAnnouncements);
        setPhotos(loadedGallery);
      } catch (err) {
        console.error("Error synchronizing gym repository:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchAllData();
  }, []);

  // Check sessionStorage for persistent local admin login
  useEffect(() => {
    const logged = sessionStorage.getItem('ms_admin_logged');
    if (logged === 'true') {
      setLocalAdmin(true);
    }
  }, []);

  const handleAdminLoginSuccess = () => {
    setLocalAdmin(true);
    sessionStorage.setItem('ms_admin_logged', 'true');
    setCurrentPage('admin-panel');
  };

  const handleAdminLogout = () => {
    setLocalAdmin(false);
    sessionStorage.removeItem('ms_admin_logged');
    setCurrentPage('home');
  };

  const handleOpenJoinModal = (planId: string = '') => {
    setSelectedPlanId(planId);
    setIsJoinModalOpen(true);
  };

  const handleNavigate = (pageId: string) => {
    if (pageId === 'home') {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (['services', 'plans', 'gallery', 'contact'].includes(pageId)) {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(pageId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      setCurrentPage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0c0c0c] min-h-screen flex flex-col justify-center items-center space-y-4">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">Initializing MS Fitness Experience...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#0d0d0d] text-zinc-300 min-h-screen selection:bg-red-600 selection:text-white">
      
      {/* Header */}
      <Header 
        user={user} 
        isAdmin={isAdmin}
        onNavigate={handleNavigate}
        currentPage={currentPage}
        onOpenJoinModal={() => handleOpenJoinModal('')}
        settings={settings}
      />

      {/* Main Pages */}
      {currentPage === 'user-panel' && (
        <UserPanel 
          settings={settings}
          announcements={announcements}
          plans={plans}
          onOpenJoinModal={() => handleOpenJoinModal('')}
        />
      )}

      {currentPage === 'admin-panel' && isAdmin && (
        <AdminPanel 
          settings={settings}
          onUpdateSettings={setSettings}
          plans={plans}
          onUpdatePlans={setPlans}
          announcements={announcements}
          onUpdateAnnouncements={setAnnouncements}
          photos={photos}
          onUpdatePhotos={setPhotos}
          onLogout={handleAdminLogout}
        />
      )}

      {currentPage === 'home' && (
        <>
          <Hero 
            settings={settings}
            onOpenJoinModal={() => handleOpenJoinModal('')}
            onNavigate={handleNavigate}
          />
          <Services />
          <Plans 
            plans={plans}
            onJoinPlan={(planId) => handleOpenJoinModal(planId)}
          />
          <Gallery photos={photos} />
          <Announcements announcements={announcements} />
          <Contact settings={settings} />
        </>
      )}

      {/* Footer */}
      {currentPage !== 'admin-panel' && (
        <Footer 
          settings={settings}
          onNavigate={handleNavigate}
          onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        />
      )}

      {/* Modals & Popups */}
      <MembershipForm 
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        plans={plans}
        selectedPlanId={selectedPlanId}
      />

      <AdminLogin 
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Floating WhatsApp trigger button on bottom-right */}
      <a 
        href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-600 hover:bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border border-green-500/30"
        title="Quick Chat with Desk"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.012 14.077.99 11.97.99c-5.441 0-9.866 4.372-9.87 9.802 0 1.76.464 3.479 1.34 5.006L2.347 21.6l5.8-.846zm11.303-7.863c-.302-.15-.178-.25-.3-.413-.122-.163-.122-.947-.563-1.848-.401-.82-.827-.869-1.046-.889-.219-.02-.47-.02-.721-.02-.251 0-.658.093-.102.742.556.649.956 1.433 1.144 1.761.188.329.376.658.125.964-.251.306-1.503 1.843-1.503 1.843s-.125.153-.251.306c-.125.153-.251.153-.501-.001-.251-.153-1.066-.393-2.032-1.254-.75-.67-1.257-1.5-1.404-1.75-.147-.251-.016-.387.11-.513.111-.113.251-.291.376-.437.125-.146.166-.251.251-.418.084-.167.042-.313-.021-.438-.063-.125-.563-1.354-.771-1.854-.202-.483-.408-.413-.563-.42-.147-.007-.314-.008-.481-.008-.167 0-.439.063-.669.313-.23.25-1.129 1.104-1.129 2.688 0 1.583 1.15 3.117 1.313 3.325.163.208 2.261 3.45 5.481 4.843.766.331 1.363.528 1.83.676.77.244 1.471.21 2.025.128.619-.092 1.848-.755 2.11-1.485.262-.73.262-1.354.184-1.485-.079-.13-.29-.21-.592-.36z" />
        </svg>
      </a>

    </div>
  );
}
