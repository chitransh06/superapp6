import React from 'react';
import { X, QrCode, Upload } from 'lucide-react';
interface ScanQRModalProps {
  onClose: () => void;
}
export function ScanQRModal({
  onClose
}: ScanQRModalProps) {
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Scan QR Code</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gray-900 rounded-2xl aspect-square mb-6 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent animate-pulse"></div>
            <div className="w-64 h-64 border-4 border-white/30 rounded-2xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <QrCode size={80} className="text-white/50" />
            </div>
          </div>

          <p className="text-center text-gray-600 mb-6">
            Position the QR code within the frame to scan
          </p>

          <button className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 mb-4">
            <Upload size={20} />
            Upload QR from Gallery
          </button>

          <button onClick={onClose} className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors">
            Start Scanning
          </button>
        </div>
      </div>
    </div>;
}