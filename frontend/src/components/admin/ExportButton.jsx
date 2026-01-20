import React, { useState } from 'react';

const ExportButton = ({ onExport }) => {
  const [exporting, setExporting] = useState(false);
  const [format, setFormat] = useState('csv');

  const handleExport = async () => {
    try {
      setExporting(true);
      await onExport(format);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <select
        value={format}
        onChange={(e) => setFormat(e.target.value)}
        className="border rounded px-3 py-1 text-sm"
        disabled={exporting}
      >
        <option value="csv">CSV</option>
        <option value="json">JSON</option>
        <option value="excel">Excel</option>
        <option value="pdf">PDF</option>
      </select>
      <button
        onClick={handleExport}
        disabled={exporting}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium disabled:opacity-50"
      >
        {exporting ? 'Exporting...' : 'Export Data'}
      </button>
    </div>
  );
};

export default ExportButton;