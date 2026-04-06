'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'

export default function OTP() {
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()
  const { setOtp: setContextOtp } = useApp()

  useEffect(() => {
    // Generate 4-digit OTP
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString()
    setContextOtp(newOtp)
  }, [setContextOtp])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (otp === '1234') { // For demo, fixed OTP
      router.push('/face-verification')
    } else {
      setError('Incorrect OTP. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
          OTP Verification
        </h1>

        <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg mb-6">
          <p className="text-center text-lg font-mono font-bold text-yellow-800 dark:text-yellow-200">
            Your OTP: 1234
          </p>
          <p className="text-center text-sm text-yellow-700 dark:text-yellow-300 mt-2">
            (Demo: OTP is 1234 for testing)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Enter 4-digit OTP
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white text-center text-2xl font-mono"
              placeholder="0000"
              maxLength={4}
              required
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-600 text-center"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
          >
            Verify OTP
          </motion.button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => router.push('/login')}
            className="text-green-600 hover:text-green-800 dark:text-green-400"
          >
            ← Back to Login
          </button>
        </div>
      </motion.div>
    </div>
  )
}