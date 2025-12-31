'use client';

import { motion } from 'framer-motion';

const AuroraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Aurora 1 - Purple/Blue */}
        <motion.div 
            animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [-50, 50, -50]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-purple-900/30 rounded-full blur-[120px]" 
        />
        
        {/* Aurora 2 - Orange/Gold (Theme color) */}
        <motion.div 
             animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                y: [0, -50, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] bg-orange-900/20 rounded-full blur-[100px]" 
        />

        {/* Aurora 3 - Bottom Blue */}
        <motion.div 
             animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.5, 0.2],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 5 }}
            className="absolute -bottom-[20%] left-[20%] w-[80vw] h-[50vh] bg-blue-900/20 rounded-full blur-[120px]" 
        />
    </div>
  );
};

export default AuroraBackground;
