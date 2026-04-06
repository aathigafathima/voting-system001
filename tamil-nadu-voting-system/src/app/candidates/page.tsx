'use client'

import { motion } from 'framer-motion'
import { candidates } from '@/lib/data'
import Link from 'next/link'

export default function Candidates() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 p-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Election Candidates</h1>
          <p className="text-xl">Learn about the candidates before casting your vote</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {candidates.filter(c => c.name !== 'NOTA').map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {candidate.name}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">
                {candidate.party}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                <strong>Experience:</strong> {candidate.experience}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Manifesto:</strong> {candidate.manifesto}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-shadow mr-4"
            >
              Back to Home
            </motion.button>
          </Link>
          <Link href="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Start Voting
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}