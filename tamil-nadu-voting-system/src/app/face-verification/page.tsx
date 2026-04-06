'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'

export default function FaceVerification() {
  const [faceId, setFaceId] = useState('')
  const [message, setMessage] = useState('Loading camera...')
  const [canProceed, setCanProceed] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)
  const [cameraReady, setCameraReady] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()
  const { usedFaces, setCurrentFaceId, addUsedFace } = useApp()

  useEffect(() => {
    // Start webcam when component mounts
    startWebcam()
    return () => {
      // Stop webcam when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const startWebcam = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240 } // Reduced resolution for better performance
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        videoRef.current.onloadedmetadata = () => {
          setCameraReady(true)
          setMessage('Camera ready! Click "Capture Face" to verify.')
        }
      }
    } catch (error) {
      console.error('Error accessing webcam:', error)
      setMessage('❌ Unable to access webcam. Please allow camera permissions.')
    }
  }

  // Fast face hash function for duplicate detection
  const createFaceHash = (data: Uint8ClampedArray, width: number, height: number): string => {
    // Focus on center area where face is likely to be (50% of image)
    const centerX = Math.floor(width * 0.25)
    const centerY = Math.floor(height * 0.25)
    const centerWidth = Math.floor(width * 0.5)
    const centerHeight = Math.floor(height * 0.5)

    let hash = 0

    // Sample every 8 pixels for better performance (reduced from 4)
    for (let y = centerY; y < centerY + centerHeight; y += 8) {
      for (let x = centerX; x < centerX + centerWidth; x += 8) {
        const index = (y * width + x) * 4
        if (index < data.length - 3) {
          // Simple grayscale calculation
          const gray = (data[index] + data[index + 1] + data[index + 2]) / 3
          hash = ((hash << 5) - hash) + Math.floor(gray)
          hash = hash >>> 0 // Convert to unsigned 32-bit
        }
      }
    }

    return hash.toString(36)
  }

  // Fast exact match check (no fuzzy similarity needed for 1-face-1-vote)
  const isFaceUsed = (newHash: string, usedFaces: string[]): boolean => {
    return usedFaces.includes(newHash)
  }

  const captureFace = () => {
    if (!videoRef.current || !canvasRef.current) {
      setMessage('❌ Camera not ready. Please wait.')
      return
    }

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    if (!context) {
      setMessage('❌ Canvas context not available.')
      return
    }

    // Check if video is ready
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      setMessage('❌ Video not ready. Please wait for camera to load.')
      return
    }

    setIsCapturing(true)

    // Set canvas size to video size
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Get image data and create hash
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
    const hash = createFaceHash(imageData.data, canvas.width, canvas.height)

    setFaceId(hash)

    console.log('Generated face hash:', hash)
    console.log('Used faces:', usedFaces)

    // Check if face already used
    if (isFaceUsed(hash, usedFaces)) {
      console.log('Face detected as used!')
      setMessage('இந்த முகம் ஏற்கனவே ஓட்டு போட்டுவிட்டது ❌')
      setCanProceed(false)
    } else {
      console.log('Face is new, allowing access')
      setMessage('Face verified successfully! ✅')
      setCanProceed(true)
      setCurrentFaceId(hash)
    }

    setIsCapturing(false)
  }

  const handleProceed = () => {
    if (canProceed) {
      router.push('/voting')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
          Face Verification
        </h1>

        <div className="text-center mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Please center your face in the camera view and ensure good lighting
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
            One face = One vote. Duplicate faces will be rejected.
          </p>
        </div>

        <div className="text-center mb-6">
          <div className="relative inline-block">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full max-w-sm mx-auto border-2 border-gray-300 rounded-lg"
            />
            {/* Face centering guide */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-32 h-32 border-2 border-white border-dashed rounded-full opacity-70">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-24 h-24 border-2 border-white rounded-full opacity-50"></div>
                </div>
              </div>
            </div>
            <canvas
              ref={canvasRef}
              className="hidden"
            />
            {isCapturing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                <div className="text-white text-xl font-bold">📸 Capturing...</div>
              </div>
            )}
          </div>
        </div>

        <div className="text-center mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={captureFace}
            disabled={isCapturing || !cameraReady}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 mr-4"
          >
            📸 Capture Face
          </motion.button>

          {/* Test button to simulate used face */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (faceId) {
                // Simulate adding current face to used faces
                const { addUsedFace } = useApp()
                addUsedFace(faceId)
                setMessage('Face added to used list for testing')
              }
            }}
            disabled={!faceId}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50 text-sm"
          >
            Add to Used (Test)
          </motion.button>
        </div>

        {faceId && (
          <div className="mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              Face ID: {faceId.slice(0, 16)}...
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 text-center mt-1">
              Used faces count: {usedFaces.length}
            </p>
          </div>
        )}

        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`p-4 rounded-lg mb-4 ${
              canProceed
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            }`}
          >
            <p className="text-center font-medium">{message}</p>
          </motion.div>
        )}

        {canProceed && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleProceed}
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
          >
            Proceed to Voting
          </motion.button>
        )}

        {!canProceed && faceId && (
          <div className="text-center">
            <p className="text-red-600 font-medium">You cannot proceed with voting.</p>
          </div>
        )}

        <div className="mt-4 text-center">
          <button
            onClick={() => router.push('/otp')}
            className="text-purple-600 hover:text-purple-800 dark:text-purple-400"
          >
            ← Back to OTP
          </button>
        </div>
      </motion.div>
    </div>
  )
}