'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useApp } from '@/context/AppContext'

export default function Home() {
  const { theme, setTheme } = useTheme()
  const { votedUsers } = useApp()
  const totalVotes = votedUsers.length
  const totalUsers = 6
  const turnout = totalUsers > 0 ? ((totalVotes / totalUsers) * 100).toFixed(1) : '0.0'

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-yellow-500 to-green-500 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-white max-w-4xl"
      >
        <motion.h1
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-6xl md:text-8xl font-bold mb-4 text-shadow-lg"
        >
          தமிழ்நாடு தேர்தல் மையம்
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-3xl md:text-4xl font-semibold mb-6"
        >
          Tamil Nadu Smart Election System
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-xl md:text-2xl mb-12 font-medium"
        >
          🔒 ஒருவருக்கு ஒரு ஓட்டு – பாதுகாப்பான வாக்கு அமைப்பு
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link href="/candidates">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-600 text-white px-8 py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              View Candidates 👥
            </motion.button>
          </Link>
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              Start Voting 🗳️
            </motion.button>
          </Link>

          <Link href="/admin-login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              Admin Login 👨‍💼
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="mt-12 text-lg bg-white/10 backdrop-blur-sm rounded-lg p-4 inline-block"
        >
          <p className="text-center mb-2">Live Election Stats</p>
          <div className="flex justify-center space-x-6">
            <span>Total Votes: {totalVotes}</span>
            <span>Turnout: {turnout}%</span>
          </div>
          <div className="mt-4 flex justify-center space-x-4">
            <Link href="/help" className="text-white hover:text-yellow-300 underline">
              Help & FAQ
            </Link>
            <span>|</span>
            <Link href="/candidates" className="text-white hover:text-yellow-300 underline">
              View Candidates
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}