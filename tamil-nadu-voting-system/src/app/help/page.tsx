'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Help() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-cyan-600 p-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Help & FAQ</h1>
          <p className="text-xl">Everything you need to know about secure online voting</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">How to Vote</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">1</span>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Login</h3>
                <p className="text-gray-600 dark:text-gray-400">Enter your username and voter ID to authenticate.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">2</span>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">OTP Verification</h3>
                <p className="text-gray-600 dark:text-gray-400">Enter the OTP code (demo: 1234) for additional security.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">3</span>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Face Verification</h3>
                <p className="text-gray-600 dark:text-gray-400">Capture your face to prevent duplicate voting.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">4</span>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Cast Your Vote</h3>
                <p className="text-gray-600 dark:text-gray-400">Select your preferred candidate and submit.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Security Features</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>🔐 <strong>Blockchain Audit Trail:</strong> Every vote is recorded in an immutable blockchain</li>
            <li>👤 <strong>One User, One Vote:</strong> Prevents multiple voting by the same user</li>
            <li>📸 <strong>Face Lock:</strong> Unique face identification prevents proxy voting</li>
            <li>🔒 <strong>Encrypted Data:</strong> All sensitive information is securely stored</li>
            <li>✅ <strong>Integrity Checks:</strong> Admin can verify blockchain integrity</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl"
        >
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Is my vote anonymous?</h3>
              <p className="text-gray-600 dark:text-gray-400">Yes, your vote is recorded anonymously while maintaining accountability through the blockchain.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">What if I forget my voter ID?</h3>
              <p className="text-gray-600 dark:text-gray-400">Contact election officials with proper identification to retrieve your credentials.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Can I change my vote?</h3>
              <p className="text-gray-600 dark:text-gray-400">No, once submitted, votes cannot be changed for security reasons.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">How do I know my vote was counted?</h3>
              <p className="text-gray-600 dark:text-gray-400">You will receive a confirmation, and results are verified through the blockchain.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Why does the face verification need camera access?</h3>
              <p className="text-gray-600 dark:text-gray-400">The system captures a unique digital signature of your face to prevent duplicate voting while maintaining privacy.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-teal-600 px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Back to Home
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}