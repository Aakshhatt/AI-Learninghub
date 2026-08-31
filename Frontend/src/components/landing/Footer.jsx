import React from "react";

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="font-bold text-lg">AI</span>
              </div>
              <span className="text-xl font-bold">AI Learning Hub</span>
            </a>

            <p className="mt-6 max-w-md text-gray-400 leading-7">
              Learn smarter with AI-powered personalized roadmaps,
              skill analysis, course recommendations, career guidance,
              and continuous learning support.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a href="#" aria-label="GitHub" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition">GH</a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition">in</a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/20 transition">X</a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Platform</h3>
            <ul className="mt-5 space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="#how-it-works" className="text-gray-400 hover:text-white transition">How It Works</a></li>
              <li><a href="#features" className="text-gray-400 hover:text-white transition">Features</a></li>
              <li><a href="#goal" className="text-gray-400 hover:text-white transition">Create Roadmap</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Resources</h3>
            <ul className="mt-5 space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Learning Resources</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Career Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

        </div>

        <div className="mt-14 border-t border-white/10" />

        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} AI Learning Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-white transition">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;