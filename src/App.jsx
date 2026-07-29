import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroCinematic from './components/HeroCinematic';
import UnifiedSolarStudio from './components/UnifiedSolarStudio';
import FuelSavingsCalculator from './components/FuelSavingsCalculator';
import PackagesSection from './components/PackagesSection';
import LagosProofShowcase from './components/LagosProofShowcase';
import Footer from './components/Footer';
import LoadRightReportModal from './components/LoadRightReportModal';
import FloatingCallBar from './components/FloatingCallBar';

export default function App() {
  const [selectedPresetId, setSelectedPresetId] = useState(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [activeConfigData, setActiveConfigData] = useState(null);

  const handleSelectPreset = (presetId) => {
    setSelectedPresetId(presetId);
  };

  const handleOpenAuditModalWithConfig = (configData) => {
    setActiveConfigData(configData);
    setAuditModalOpen(true);
  };

  const handleOpenAuditModal = () => {
    setAuditModalOpen(true);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-gold-500 selection:text-navy-900 overflow-x-hidden">
      
      {/* Fixed Navbar */}
      <Navbar
        onOpenAuditModal={handleOpenAuditModal}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* 1. Hero Section */}
        <HeroCinematic
          onSelectPreset={handleSelectPreset}
          onOpenAuditModal={handleOpenAuditModal}
          scrollToSection={scrollToSection}
        />

        {/* 2. UNIFIED MASTER GUIDED SOLAR STUDIO */}
        <UnifiedSolarStudio
          onOpenAuditWithConfig={handleOpenAuditModalWithConfig}
          onOpenAuditModal={handleOpenAuditModal}
        />

        {/* 3. Generator Fuel Savings ROI */}
        <FuelSavingsCalculator
          onOpenAuditModal={handleOpenAuditModal}
        />

        {/* 4. Standard Engineered Lagos Packages */}
        <PackagesSection
          onSelectPackage={(pkg) => handleOpenAuditModalWithConfig({ recommendedPackage: pkg })}
          onOpenAuditModal={handleOpenAuditModal}
        />

        {/* 5. Lagos Proof Case Studies */}
        <LagosProofShowcase />

      </main>

      {/* Footer */}
      <Footer
        onOpenAuditModal={handleOpenAuditModal}
        scrollToSection={scrollToSection}
      />

      {/* Custom Proposal Modal */}
      <LoadRightReportModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        initialData={activeConfigData}
      />

      {/* Persistent Floating Call Bar */}
      <FloatingCallBar
        onOpenAuditModal={handleOpenAuditModal}
      />

    </div>
  );
}
