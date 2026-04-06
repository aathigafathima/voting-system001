'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { candidates } from '@/lib/data'
import { useApp } from '@/context/AppContext'

export default function Voting() {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null)
  const [voted, setVoted] = useState(false)
  const router = useRouter()
  const { currentUser, votedUsers, addVotedUser, addVote, addUsedFace, currentFaceId, addBlock } = useApp()

  const handleVote = () => {
    if (!selectedCandidate || !currentUser) return

    // Check if user already voted
    if (votedUsers.includes(currentUser.voterID)) {
      alert('You have already voted!')
      return
    }

    // Add vote
    addVote(selectedCandidate)
    addVotedUser(currentUser.voterID)

    // Add face to used faces
    if (currentFaceId) {
      addUsedFace(currentFaceId)
    }

    // Add to blockchain
    addBlock({
      voterID: currentUser.voterID,
      candidateId: selectedCandidate,
      faceId: currentFaceId || ''
    })

    setVoted(true)

    // Redirect to results after a delay
    setTimeout(() => {
      router.push('/results')
    }, 2000)
  }

  if (voted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="text-6xl mb-4"
          >
            ✅
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            Vote Submitted Successfully!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Redirecting to results...
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-2xl w-full"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
          🗳️ Vote Here
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {candidates.map((candidate) => (
            <motion.div
              key={candidate.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                selectedCandidate === candidate.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
              }`}
              onClick={() => setSelectedCandidate(candidate.id)}
            >
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {candidate.id === 11 ? `❌ ${candidate.name}` : `${candidate.name} (${candidate.party})`}
              </h3>
              {candidate.id !== 11 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {candidate.manifesto}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: selectedCandidate ? 1.02 : 1 }}
          whileTap={{ scale: selectedCandidate ? 0.98 : 1 }}
          onClick={handleVote}
          disabled={!selectedCandidate}
          className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
            selectedCandidate
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          🗳️ Submit Vote
        </motion.button>

        <div className="mt-4 text-center">
          <button
            onClick={() => router.push('/face-verification')}
            className="text-orange-600 hover:text-orange-800 dark:text-orange-400"
          >
            ← Back to Face Verification
          </button>
        </div>
      </motion.div>
    </div>
  )
}