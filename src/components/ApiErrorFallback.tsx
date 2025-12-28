"use client";

import { motion } from "framer-motion";
import { WifiOff, RefreshCw } from "lucide-react";

interface ApiErrorFallbackProps {
  message?: string;
  onRetry?: () => void;
}

export default function ApiErrorFallback({
  message = "Impossible de charger les données",
  onRetry,
}: ApiErrorFallbackProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-12 px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="w-12 h-12 rounded-full bg-[#D4541E]/10 flex items-center justify-center mb-4"
      >
        <WifiOff className="w-6 h-6 text-[#D4541E]" />
      </motion.div>

      <p className="text-[#A1A1AA] text-sm text-center mb-4">{message}</p>

      {onRetry && (
        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-full hover:bg-white/20 transition-colors"
        >
          <RefreshCw size={14} />
          Réessayer
        </motion.button>
      )}
    </motion.div>
  );
}
