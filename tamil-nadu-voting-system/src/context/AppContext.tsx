'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { candidates } from '@/lib/data'

interface Block {
  index: number
  timestamp: number
  voteData: {
    voterID: string
    candidateId: number
    faceId: string
  }
  previousHash: string
  hash: string
}

interface VoteCounts {
  [key: number]: number
}

interface User {
  username: string
  voterID: string
}

interface AppContextType {
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
  otp: string | null
  setOtp: (otp: string | null) => void
  currentFaceId: string | null
  setCurrentFaceId: (faceId: string | null) => void
  usedFaces: string[]
  addUsedFace: (faceId: string) => void
  votes: VoteCounts
  addVote: (candidateId: number) => void
  votedUsers: string[]
  addVotedUser: (voterId: string) => void
  blockchain: Block[]
  addBlock: (voteData: { voterID: string; candidateId: number; faceId: string }) => void
  isChainValid: () => boolean
  resultsReleased: boolean
  setResultsReleased: (released: boolean) => void
  fraudAlerts: string[]
  addFraudAlert: (alert: string) => void
  loginAttempts: { [key: string]: number }
  incrementLoginAttempt: (username: string) => void
  resetLoginAttempts: () => void
  resetElection: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [otp, setOtp] = useState<string | null>(null)
  const [currentFaceId, setCurrentFaceId] = useState<string | null>(null)
  const [usedFaces, setUsedFaces] = useState<string[]>([])
  const [votes, setVotes] = useState<VoteCounts>(
    candidates.reduce((acc, candidate) => ({ ...acc, [candidate.id]: 0 }), {})
  )
  const [votedUsers, setVotedUsers] = useState<string[]>([])
  const [blockchain, setBlockchain] = useState<Block[]>([
    {
      index: 0,
      timestamp: Date.now(),
      voteData: { voterID: '', candidateId: 0, faceId: '' },
      previousHash: '0',
      hash: 'genesis'
    }
  ])
  const [resultsReleased, setResultsReleased] = useState(false)
  const [fraudAlerts, setFraudAlerts] = useState<string[]>([])
  const [loginAttempts, setLoginAttempts] = useState<{ [key: string]: number }>({})

  const calculateHash = (index: number, timestamp: number, voteData: any, previousHash: string) => {
    return btoa(`${index}${timestamp}${JSON.stringify(voteData)}${previousHash}`).slice(0, 32)
  }

  const addBlock = (voteData: { voterID: string; candidateId: number; faceId: string }) => {
    const previousBlock = blockchain[blockchain.length - 1]
    const newBlock: Block = {
      index: previousBlock.index + 1,
      timestamp: Date.now(),
      voteData,
      previousHash: previousBlock.hash,
      hash: ''
    }
    newBlock.hash = calculateHash(newBlock.index, newBlock.timestamp, newBlock.voteData, newBlock.previousHash)
    setBlockchain(prev => [...prev, newBlock])
  }

  const isChainValid = () => {
    for (let i = 1; i < blockchain.length; i++) {
      const currentBlock = blockchain[i]
      const previousBlock = blockchain[i - 1]

      if (currentBlock.hash !== calculateHash(currentBlock.index, currentBlock.timestamp, currentBlock.voteData, currentBlock.previousHash)) {
        return false
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false
      }
    }
    return true
  }

  const addUsedFace = (faceId: string) => {
    setUsedFaces(prev => [...prev, faceId])
  }

  const addVote = (candidateId: number) => {
    setVotes(prev => ({ ...prev, [candidateId]: prev[candidateId] + 1 }))
  }

  const addVotedUser = (voterId: string) => {
    setVotedUsers(prev => [...prev, voterId])
  }

  const addFraudAlert = (alert: string) => {
    setFraudAlerts(prev => [...prev, alert])
  }

  const incrementLoginAttempt = (username: string) => {
    setLoginAttempts(prev => ({ ...prev, [username]: (prev[username] || 0) + 1 }))
  }

  const resetLoginAttempts = () => {
    setLoginAttempts({})
  }

  const resetElection = () => {
    // Reset all election-related state
    setCurrentUser(null)
    setOtp(null)
    setCurrentFaceId(null)
    setUsedFaces([])
    setVotes(candidates.reduce((acc, candidate) => ({ ...acc, [candidate.id]: 0 }), {}))
    setVotedUsers([])
    setBlockchain([
      {
        index: 0,
        timestamp: Date.now(),
        voteData: { voterID: '', candidateId: 0, faceId: '' },
        previousHash: '0',
        hash: 'genesis'
      }
    ])
    setResultsReleased(false)
    setFraudAlerts([])
    setLoginAttempts({})
  }

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      otp,
      setOtp,
      currentFaceId,
      setCurrentFaceId,
      usedFaces,
      addUsedFace,
      votes,
      addVote,
      votedUsers,
      addVotedUser,
      blockchain,
      addBlock,
      isChainValid,
      resultsReleased,
      setResultsReleased,
      fraudAlerts,
      addFraudAlert,
      loginAttempts,
      incrementLoginAttempt,
      resetLoginAttempts,
      resetElection,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}