import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import { X, QrCode, UserPlus, Globe, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const LIVE_SITE_URL = 'https://akshaykrishna012.github.io/AKSHAY_KRISHNA_012/';

export default function QrCardModal({ isOpen, onClose, onVcfDownloaded }) {
  const [mode, setMode] = useState('vcard');
  const [qrDataUrl, setQrDataUrl] = useState('');

  const vcardText = useMemo(
    () =>
      [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:A;Akshay;Krishna;;',
        `FN:${PROFILE.name}`,
        'ORG:SETORA Private Limited',
        'TITLE:Founder & CEO (Director) | Full-Stack & AI Engineer',
        'TEL;TYPE=CELL:+919495339212',
        `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
        `URL:${LIVE_SITE_URL}`,
        `ADR;TYPE=HOME:;;Nedumangad;Thiruvananthapuram;Kerala;;India`,
        `NOTE:GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
        'END:VCARD',
      ].join('\r\n'),
    []
  );

  const portfolioUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      return `${window.location.origin}${import.meta.env.BASE_URL}`;
    }
    return LIVE_SITE_URL;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const payload = mode === 'vcard' ? vcardText : portfolioUrl;

    QRCode.toDataURL(payload, {
      width: 260,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0B0F19',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, mode, vcardText, portfolioUrl]);

  const handleDownloadVcf = () => {
    const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Akshay_Krishna_A.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onVcfDownloaded?.();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Networking QR Code and Contact Card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-md rounded-2xl border border-white/15 p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300">
                  <QrCode className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                    Instant Networking
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    {PROFILE.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close QR contact modal"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Switch */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/[0.04] border border-white/10 mb-5">
              <button
                type="button"
                onClick={() => setMode('vcard')}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  mode === 'vcard'
                    ? 'bg-cyan-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Save Contact QR</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('url')}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  mode === 'url'
                    ? 'bg-amber-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Portfolio URL QR</span>
              </button>
            </div>

            {/* QR Stage */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-5 mb-5 shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={
                    mode === 'vcard'
                      ? 'Scan to save Akshay Krishna A contact card'
                      : 'Scan to open Akshay Krishna A portfolio'
                  }
                  className="w-52 h-52"
                />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-xs font-mono text-slate-500">
                  Generating QR...
                </div>
              )}
              <p className="mt-2 font-mono text-[11px] text-slate-700 text-center">
                {mode === 'vcard'
                  ? 'Scan with phone camera to add directly to Contacts'
                  : 'Scan to open AKSHAY.DEV on mobile'}
              </p>
            </div>

            {/* 1-Tap VCF Download */}
            <button
              type="button"
              onClick={handleDownloadVcf}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download .vcf Contact Card</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
