'use client';

import { useState } from 'react';
import { Share2, Link2, QrCode, Download, Twitter, Linkedin, Facebook, Check, Copy, AlertCircle } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';
import { generateDesignSystemPDF } from '@/utils/pdfGenerator';
import type { DesignSystem } from '@/types/design-system';

interface SharePanelProps {
  designSystem: DesignSystem;
}

export default function SharePanel({ designSystem }: SharePanelProps) {
  const [showQRCode, setShowQRCode] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const { copied, copy } = useClipboard({ timeout: 2000 });

  // Generate a shareable URL (in a real app, this would be an actual URL with the design system data)
  const shareableUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/design/${encodeURIComponent(designSystem.projectTitle.toLowerCase().replace(/\s+/g, '-'))}`;

  const handleCopyLink = () => {
    copy(shareableUrl);
  };

  const handleGenerateQRCode = () => {
    setShowQRCode(!showQRCode);
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingImage(true);
    try {
      await generateDesignSystemPDF(designSystem);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const socialShareText = `Check out my ${designSystem.projectTitle} design system created with BrandSprint AI!`;
  const encodedShareText = encodeURIComponent(socialShareText);
  const encodedUrl = encodeURIComponent(shareableUrl);

  const socialLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodedShareText}&url=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Share2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Share & Collaborate</h3>
          <p className="text-sm text-gray-600">Share your design system with your team</p>
        </div>
      </div>

      {/* Shareable Link */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Link2 className="w-4 h-4 text-blue-600" />
          Shareable Link
        </h4>
        <div className="flex gap-2">
          <input
            type="text"
            value={shareableUrl}
            readOnly
            className="flex-1 px-4 py-2 bg-white border border-blue-200 rounded-lg text-sm text-gray-700 font-mono"
          />
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Anyone with this link can view your design system
        </p>
      </div>

      {/* Social Media Sharing */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">Share on Social Media</h4>
        <div className="flex gap-3">
          <a
            href={socialLinks.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#1DA1F2] hover:bg-[#1a8cd8] text-white rounded-lg transition-colors"
          >
            <Twitter className="w-5 h-5" />
            <span className="font-medium">Twitter</span>
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#0A66C2] hover:bg-[#095196] text-white rounded-lg transition-colors"
          >
            <Linkedin className="w-5 h-5" />
            <span className="font-medium">LinkedIn</span>
          </a>
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#1877F2] hover:bg-[#1565d8] text-white rounded-lg transition-colors"
          >
            <Facebook className="w-5 h-5" />
            <span className="font-medium">Facebook</span>
          </a>
        </div>
      </div>

      {/* QR Code & Image Export */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* QR Code */}
        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <QrCode className="w-4 h-4 text-blue-600" />
              QR Code
            </h4>
            <button
              onClick={handleGenerateQRCode}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showQRCode ? 'Hide' : 'Show'}
            </button>
          </div>
          {showQRCode ? (
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center">
                <QRCodeSVG url={shareableUrl} />
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Scan to view design system
              </p>
              <button
                onClick={() => {
                  // In a real implementation, this would download the QR code as an image
                  alert('QR Code download feature coming soon!');
                }}
                className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                <Download className="w-4 h-4" />
                Download QR Code
              </button>
            </div>
          ) : (
            <p className="text-sm text-gray-600">
              Generate a QR code for easy mobile sharing
            </p>
          )}
        </div>

        {/* PDF Export */}
        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Download className="w-4 h-4 text-blue-600" />
            Export as PDF
          </h4>
          <p className="text-sm text-gray-600 mb-4">
            Download a comprehensive PDF document of your design system
          </p>
          <button
            onClick={handleDownloadPDF}
            disabled={isGeneratingImage}
            className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGeneratingImage ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preview Card Info */}
      <div className="mt-6 p-4 bg-blue-100 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="font-semibold mb-1">Sharing Preview</p>
            <p className="text-blue-800">
              When you share this design system on social media, a beautiful preview card with your color palette and fonts will be displayed automatically.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple QR Code SVG component (placeholder - in production, use qrcode.react or similar)
function QRCodeSVG({ url }: { url: string }) {
  return (
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Simplified QR code placeholder */}
      <rect width="160" height="160" fill="white"/>
      {/* Top-left finder pattern */}
      <rect x="10" y="10" width="50" height="50" stroke="black" strokeWidth="8" fill="none"/>
      <rect x="22" y="22" width="26" height="26" fill="black"/>
      {/* Top-right finder pattern */}
      <rect x="100" y="10" width="50" height="50" stroke="black" strokeWidth="8" fill="none"/>
      <rect x="112" y="22" width="26" height="26" fill="black"/>
      {/* Bottom-left finder pattern */}
      <rect x="10" y="100" width="50" height="50" stroke="black" strokeWidth="8" fill="none"/>
      <rect x="22" y="112" width="26" height="26" fill="black"/>
      {/* Data pattern (simplified) */}
      <g opacity="0.8">
        <rect x="70" y="30" width="8" height="8" fill="black"/>
        <rect x="82" y="30" width="8" height="8" fill="black"/>
        <rect x="70" y="42" width="8" height="8" fill="black"/>
        <rect x="94" y="42" width="8" height="8" fill="black"/>
        <rect x="70" y="54" width="8" height="8" fill="black"/>
        <rect x="82" y="54" width="8" height="8" fill="black"/>
        <rect x="30" y="70" width="8" height="8" fill="black"/>
        <rect x="42" y="70" width="8" height="8" fill="black"/>
        <rect x="54" y="70" width="8" height="8" fill="black"/>
        <rect x="30" y="82" width="8" height="8" fill="black"/>
        <rect x="54" y="82" width="8" height="8" fill="black"/>
        <rect x="100" y="70" width="8" height="8" fill="black"/>
        <rect x="112" y="70" width="8" height="8" fill="black"/>
        <rect x="124" y="70" width="8" height="8" fill="black"/>
        <rect x="136" y="70" width="8" height="8" fill="black"/>
        <rect x="100" y="82" width="8" height="8" fill="black"/>
        <rect x="124" y="82" width="8" height="8" fill="black"/>
        <rect x="70" y="100" width="8" height="8" fill="black"/>
        <rect x="82" y="100" width="8" height="8" fill="black"/>
        <rect x="94" y="100" width="8" height="8" fill="black"/>
        <rect x="70" y="112" width="8" height="8" fill="black"/>
        <rect x="94" y="112" width="8" height="8" fill="black"/>
        <rect x="70" y="124" width="8" height="8" fill="black"/>
        <rect x="82" y="124" width="8" height="8" fill="black"/>
        <rect x="94" y="136" width="8" height="8" fill="black"/>
        <rect x="106" y="124" width="8" height="8" fill="black"/>
        <rect x="118" y="112" width="8" height="8" fill="black"/>
        <rect x="130" y="100" width="8" height="8" fill="black"/>
      </g>
      <text x="80" y="155" fontSize="6" fill="gray" textAnchor="middle" fontFamily="monospace">
        brandsprint.ai
      </text>
    </svg>
  );
}
