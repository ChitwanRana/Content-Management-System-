import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Zap, Users, TrendingUp } from 'lucide-react';

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          CMS
        </h1>
        {!isAuthenticated && (
          <div className="flex gap-4">
            <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-blue-600">
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Manage Your Content Like a Pro
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A modern, powerful, and easy-to-use Content Management System to create, publish, and manage your content with confidence.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2"
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Start Creating'}
            <span>→</span>
          </Link>
          <Link
            to="/blog"
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50"
          >
            Explore Blog
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Powerful Features</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Built with modern technologies for optimal performance',
            },
            {
              icon: Users,
              title: 'Community Driven',
              description: 'Engage with readers through comments and interactions',
            },
            {
              icon: TrendingUp,
              title: 'Analytics Ready',
              description: 'Track your content performance with detailed insights',
            },
          ].map((feature, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-blue-600" size={24} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h3 className="text-4xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-8">Join thousands of creators using our platform to share their stories.</p>
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            {isAuthenticated ? 'Open Dashboard' : 'Create Free Account'}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 CMS. All rights reserved. | Built with care for content creators</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
