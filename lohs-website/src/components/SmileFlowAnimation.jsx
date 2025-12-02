import React from "react"
import { motion } from "framer-motion"

const SmileFlowAnimation = () => {
  return (
    <motion.div
      className="smile-flow-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 2 }}
    >
      <svg viewBox="0 0 1200 200" className="smile-flow-svg">
        <motion.path
          d="M0,100 Q300,50 600,100 T1200,100"
          fill="none"
          stroke="url(#flowGradient)"
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C62828" />
            <stop offset="50%" stopColor="#F9A825" />
            <stop offset="100%" stopColor="#AD1E1E" />
          </linearGradient>
        </defs>
      </svg>

      {/* Flowing dots */}
      <motion.div
        className="flow-dot"
        animate={{
          x: [0, 1200],
          y: [100, 100, 100, 100]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          times: [0, 0.33, 0.66, 1]
        }}
      />
      <motion.div
        className="flow-dot"
        animate={{
          x: [0, 1200],
          y: [100, 100, 100, 100]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
          times: [0, 0.33, 0.66, 1]
        }}
      />
    </motion.div>
  )
}

export default SmileFlowAnimation
