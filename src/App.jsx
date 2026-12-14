import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorksSection from './components/WorksSection';
import AboutSection from './components/AboutSection';
import CurriculumSection from './components/CurriculumSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <WorksSection onSelectVideo={setSelectedVideo} />
        <AboutSection />
        <CurriculumSection />
        <ContactSection />
      </main>
      <Footer />

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
