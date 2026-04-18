/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, createContext, useContext } from 'react';
import { Navbar } from './components/layout/Navbar';
import { MarketplaceContainer } from './components/marketplace/MarketplaceContainer';
import { UserContextType } from './types';
import { motion, AnimatePresence } from 'motion/react';

const UserContext = createContext<UserContextType | null>(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};

export default function App() {
  const [user, setUser] = useState<UserContextType['user']>(null);

  useEffect(() => {
    // Check local storage for persistent mock session
    const savedUser = localStorage.getItem('bizconnect_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = () => {
    const mockUser = { id: 'user_dev', name: 'Dev User', role: 'Freelancer' };
    setUser(mockUser);
    localStorage.setItem('bizconnect_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bizconnect_user');
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      <div className="min-h-screen bg-[#F5F5F5] font-sans text-[#1A1A1A]">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <MarketplaceContainer />
        </main>
        
        {/* Simple Auth Overlay if not logged in */}
        {!user && (
          <AnimatePresence>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full text-center"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white shadow-lg shadow-blue-200">
                  <span className="text-2xl font-bold">B</span>
                </div>
                <h2 className="text-2xl font-bold mb-2">Welcome to BizConnect</h2>
                <p className="text-gray-500 mb-8">Connect with businesses, find opportunities, and collaborate with ease.</p>
                <button 
                  onClick={login}
                  className="w-full bg-[#1A1A1A] text-white py-4 rounded-xl font-medium hover:bg-black transition-colors shadow-lg shadow-gray-200"
                >
                  Enter as Guest Dev
                </button>
                <p className="mt-4 text-xs text-gray-400 italic">This is a demonstration environment. No real account required.</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </UserContext.Provider>
  );
}
