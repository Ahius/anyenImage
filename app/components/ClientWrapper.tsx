'use client';

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface ClientWrapperProps {
    children: React.ReactNode;
}

const ClientWrapper: React.FC<ClientWrapperProps> = ({ children }) => {
    const [showIntro, setShowIntro] = useState(true);
    const [mounted, setMounted] = useState(false);
    const introRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        setMounted(true);
        
        // Check nếu user đã xem intro rồi (trong session này)
        const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
        if (hasSeenIntro === 'true') {
            setShowIntro(false);
        }

        // Thử unmute sau khi video bắt đầu phát
        const handlePlay = () => {
            if (videoRef.current) {
                // Delay một chút rồi unmute
                setTimeout(() => {
                    if (videoRef.current) {
                        videoRef.current.muted = false;
                    }
                }, 100);
            }
        };

        const video = videoRef.current;
        if (video) {
            video.addEventListener('playing', handlePlay);
        }

        return () => {
            if (video) {
                video.removeEventListener('playing', handlePlay);
            }
        };
    }, []);

    const handleVideoEnd = () => {
        // Animation fade out khi video kết thúc
        gsap.to(introRef.current, {
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut',
            onComplete: () => {
                setShowIntro(false);
                sessionStorage.setItem('hasSeenIntro', 'true');
            }
        });
    };

    const handleSkip = () => {
        // Cho phép skip intro
        handleVideoEnd();
    };

    // Tránh hydration mismatch
    if (!mounted) {
        return null;
    }

    return (
        <>
            {showIntro && (
                <div 
                    ref={introRef}
                    className='fixed inset-0 z-50 bg-black flex items-center justify-center'
                >
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        preload='auto'
                        onEnded={handleVideoEnd}
                        className='w-full h-full object-cover'
                    >
                        <source src='/video/intro.mp4' type='video/mp4' />
                        Your browser does not support the video tag.
                    </video>
                    
                    {/* Skip button */}
                    <button
                        onClick={handleSkip}
                        className='absolute bottom-8 right-8 text-white/70 hover:text-white text-sm font-medium transition-colors z-10 px-4 py-2 border border-white/30 rounded-lg hover:bg-white/10 backdrop-blur-sm'
                    >
                        Bỏ qua →
                    </button>
                </div>
            )}
            
            <div style={{ opacity: showIntro ? 0 : 1, transition: 'opacity 0.5s' }}>
                {children}
            </div>
        </>
    );
};

export default ClientWrapper;

