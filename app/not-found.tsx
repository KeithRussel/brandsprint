import { FileQuestion, Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <FileQuestion className="w-16 h-16 text-purple-600" />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">404</h2>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Page Not Found</h3>

        <p className="text-gray-600 mb-6">
          The page you're looking for doesn't exist. Let's get you back to creating amazing design systems!
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
