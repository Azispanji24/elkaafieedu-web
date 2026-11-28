"use client";

import React, { useState } from "react";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SiteNavbar from "@/components/SiteNavbar";
import Footer from "@/components/Footer";
import RegistrationModal from "@/components/RegistrationModal";

interface SiteShellProps {
  children: React.ReactNode | ((onOpenRegister: (programId?: string) => void) => React.ReactNode);
}

export default function SiteShell({ children }: SiteShellProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string | undefined>(
    undefined
  );

  const handleOpenRegister = (programId?: string) => {
    setSelectedProgramId(programId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      <ScrollProgressBar />
      <SiteNavbar onOpenRegister={handleOpenRegister} />
      <main className="flex-1 pt-24 sm:pt-28">
        {typeof children === "function" ? children(handleOpenRegister) : children}
      </main>
      <Footer onOpenRegister={handleOpenRegister} />
      <RegistrationModal
        isOpen={modalOpen}
        initialProgramId={selectedProgramId}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
