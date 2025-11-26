import React from 'react';
import { motion } from 'framer-motion';

const SwipeContainer = ({ activePage, onPageChange, children }) => {
    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            {children}

            {/* Bottom Navigation Dots */}
            <div className="fixed bottom-8 left-0 right-0 flex justify-center space-x-3 z-50">
                {[0, 1, 2].map((index) => (
                    <button
                        key={index}
                        onClick={() => onPageChange(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${activePage === index
                                ? 'bg-white w-4'
                                : 'bg-gray-600 hover:bg-gray-500'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default SwipeContainer;
