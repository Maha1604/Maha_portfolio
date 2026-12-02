import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-purple-500/20">
      <div className="container mx-auto text-center">
        <p className="text-gray-400 flex items-center justify-center">
          {/* Made with <Heart className="text-purple-400 mx-2" size={16} fill="currentColor" /> by  */}
          Mahalakshmi Vinayagamoorthy
        </p>
        <p className="text-gray-500 text-sm mt-2">
          © 2025 All rights reserved.
        </p>
      </div>
    </footer>
  );
}
