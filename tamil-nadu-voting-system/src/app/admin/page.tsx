'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { candidates } from '@/lib/data'
import { useApp } from '@/context/AppContext'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function Admin() {
  const router = useRouter()
  const { votes, votedUsers, usedFaces, setResultsReleased, blockchain, isChainValid, resetElection } = useApp()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem('adminLoggedIn')
    if (!loggedIn) {
      router.push('/admin-login')
    } else {
      setIsLoggedIn(true)
    }
  }, [router])

  const totalUsers = 6 // Fixed users
  const totalVotes = votedUsers.length
  const totalFaces = usedFaces.length

  const voteData = {
    labels: candidates.map(c => c.name),
    datasets: [
      {
        label: 'Votes',
        data: candidates.map(c => votes[c.id] || 0),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Election Results',
      },
    },
  }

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

  const handleReleaseResults = () => {
    setResultsReleased(true)
    alert('Results released!')
  }

  const handleExportResults = () => {
    const data = {
      totalUsers,
      totalVotes,
      totalFaces,
      votes,
      blockchain: blockchain.slice(1),
      winner: getWinner(),
      reElection: isReElection
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'election-results.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleResetElection = () => {
    if (window.confirm('Are you sure you want to reset the entire election? This will clear all votes, faces, and blockchain data.')) {
      resetElection()
      alert('Election Reset Successful 🔄')
    }
  }

  if (!isLoggedIn) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl mb-8"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
            Admin Panel
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-200">Total Users</h3>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalUsers}</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 dark:text-green-200">Total Votes</h3>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">{totalVotes}</p>
            </div>
            <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-lg">
              <h3 className="text-xl font-semibold text-purple-800 dark:text-purple-200">Unique Faces</h3>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{totalFaces}</p>
            </div>
          </div>

          <div className="mb-8">
            <Bar data={voteData} options={options} />
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Winner: {getWinner() || 'No votes yet'}</h2>
            {isReElection && (
              <p className="text-red-600 font-semibold">
                NOTA has more than 50% votes. Re-election required!
              </p>
            )}
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Blockchain Audit Trail</h3>
            <div className={`p-4 rounded-lg mb-4 ${isChainValid() ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              <p className="font-semibold">
                Blockchain Integrity: {isChainValid() ? '✅ Valid' : '❌ Compromised'}
              </p>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {blockchain.slice(1).map((block) => (
                <div key={block.index} className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
                  <p><strong>Block #{block.index}</strong></p>
                  <p>Voter: {block.voteData.voterID}</p>
                  <p>Candidate: {candidates.find(c => c.id === block.voteData.candidateId)?.name}</p>
                  <p>Hash: {block.hash.slice(0, 16)}...</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReleaseResults}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors mr-4"
            >
              Release Results
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExportResults}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors mr-4"
            >
              Export Results 📊
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleResetElection}
              className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
            >
              🔄 Reset Election
            </motion.button>
          </div>
        </motion.div>

        <div className="text-center">
          <button
            onClick={() => {
              localStorage.removeItem('adminLoggedIn')
              router.push('/')
            }}
            className="text-gray-600 hover:text-gray-800 dark:text-gray-400"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}