"use client";

import React, { useState } from "react";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import DaytakeLandingPage from "@/components/ui/daytake-photo-landing";
import ProgramShowcase from "@/components/ProgramShowcase";
import SelectionTimeline from "@/components/SelectionTimeline";
import ArticlesSection from "@/components/ArticlesSection";
import TestimonialFaqSection from "@/components/TestimonialFaqSection";
import Footer from "@/components/Footer";
import RegistrationModal from "@/components/RegistrationModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string | undefined>(undefined);

  const handleOpenRegister = (programId?: string) => {
    setSelectedProgramId(programId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <DaytakeLandingPage onOpenRegister={handleOpenRegister}>
        <ProgramShowcase onOpenRegister={handleOpenRegister} />
        <SelectionTimeline />
      </DaytakeLandingPage>
      <TestimonialFaqSection />
      <ArticlesSection />
      <Footer onOpenRegister={handleOpenRegister} />
      <RegistrationModal
        isOpen={modalOpen}
        initialProgramId={selectedProgramId}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
