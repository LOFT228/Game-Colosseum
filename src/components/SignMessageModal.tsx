import { useState } from 'react';
import { X } from 'lucide-react';

interface SignMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSign: () => Promise<void>;
  message: string;
  isSigning: boolean;
}

export function SignMessageModal({ isOpen, onClose, onSign, message, isSigning }: SignMessageModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        className="relative rounded-2xl p-6 max-w-md w-full mx-4"
        style={{
          background: 'rgba(30, 30, 46, 0.95)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0px 6px 4px rgba(0, 0, 0, 0.1), inset -1px -1px 0.5px rgba(255, 255, 255, 0.25), inset 1px 1px 0.5px rgba(255, 255, 255, 0.8)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Sign Message to Login</h2>
          <p className="text-gray-400 text-sm">
            Please sign this message to authenticate and access GameColosseum
          </p>
        </div>

        <div
          className="mb-6 p-4 rounded-lg break-all text-sm font-mono text-gray-300 bg-black/20"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {message}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isSigning}
            className="btn-figma btn-figma-sm flex-1 text-white font-medium opacity-70 hover:opacity-100 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onSign}
            disabled={isSigning}
            className="btn-figma btn-figma-sm flex-1 text-white font-medium disabled:opacity-50"
          >
            {isSigning ? 'Signing...' : 'Sign Message'}
          </button>
        </div>
      </div>
    </div>
  );
}






