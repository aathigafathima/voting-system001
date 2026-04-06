'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { candidates } from '@/lib/data'
import { useApp } from '@/context/AppContext'

export default function Results() {
  const router = useRouter()
  const { votes, resultsReleased } = useApp()
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    if (resultsReleased) {
      setShowResults(true)
    } else {
      // Redirect if results not released
      router.push('/')
    }
  }, [resultsReleased, router])

  const totalVotes = Object.values(votes).reduce((sum, v) => sum + v, 0)

  const getWinner = () => {
    let maxVotes = 0
    let winner = null
    candidates.forEach(c => {
      if (c.name !== 'NOTA' && votes[c.id] > maxVotes) {
        maxVotes = votes[c.id]
        winner = c.name
      }
    })
    return winner
  }

  const notaPercentage = totalVotes > 0 ? ((votes[6] || 0) / totalVotes) * 100 : 0
  const isReElection = notaPercentage > 50

  if (!showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full text-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Results Not Yet Released
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Please wait for the admin to release the results.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-2xl w-full"
      >
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-800 dark:text-white">
          Election Results
        </h1>

        <div className="space-y-4 mb-8">
          {candidates.map((candidate) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: candidate.id * 0.1 }}
              className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <span className="text-xl font-semibold text-gray-800 dark:text-white">
                {candidate.name}
              </span>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {votes[candidate.id] || 0} votes
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl font-bold mb-2">
            Winner: {getWinner() || 'No winner'}
          </h2>
          {isReElection && (
            <p className="text-red-600 font-semibold text-xl">
              NOTA has more than 50% votes. Re-election will be held!
            </p>
          )}
        </motion.div>

        <div className="text-center">
          <button
            onClick={() => router.push('/')}
            className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  )
}