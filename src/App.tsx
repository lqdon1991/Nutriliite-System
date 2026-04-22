/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar.tsx';
import TopNav from './components/TopNav.tsx';
import Dashboard from './components/Dashboard.tsx';
import Customers from './components/Customers.tsx';
import Training from './components/Training.tsx';
import Permissions from './components/Permissions.tsx';
import Survey from './components/Survey.tsx';
import NutritionPlan from './components/NutritionPlan.tsx';
import { SurveyProvider } from './context/SurveyContext.tsx';

const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex min-h-screen bg-surface-muted">
    <Sidebar />
    <div className="flex-1 flex flex-col md:ml-64 relative min-h-screen">
      <TopNav />
      <main className="flex-1 mt-16 p-6 lg:p-10 max-w-[1400px] mx-auto w-full">
        {children}
      </main>
    </div>
  </div>
);

export default function App() {
  return (
    <SurveyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
          <Route path="/customers" element={<AppLayout><Customers /></AppLayout>} />
          <Route path="/training" element={<AppLayout><Training /></AppLayout>} />
          <Route path="/permissions" element={<AppLayout><Permissions /></AppLayout>} />
          <Route path="/survey" element={<AppLayout><Survey /></AppLayout>} />
          <Route path="/plan" element={<AppLayout><NutritionPlan /></AppLayout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SurveyProvider>
  );
}

