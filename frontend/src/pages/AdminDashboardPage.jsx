import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminLayout from '../components/admin/AdminLayout';
import MetricsPanel from '../components/admin/MetricsPanel';
import RegistrationsTable from '../components/admin/RegistrationsTable';
import DonationsTable from '../components/admin/DonationsTable';

const AdminDashboardPage = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route index element={<MetricsPanel />} />
        <Route path="registrations" element={<RegistrationsTable />} />
        <Route path="donations" element={<DonationsTable />} />
        {/* Add more admin routes as needed */}
      </Routes>
    </AdminLayout>
  );
};

export default AdminDashboardPage;