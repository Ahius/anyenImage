'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const Header = () => {
    const navItems = ['Portfolio', 'Bảng giá', 'Liên hệ', 'Giới thiệu', 'Feedback'];
    const [activeTab, setActiveTab] = useState(0);
    const indicatorRef = useRef<HTMLDivElement>(null);
    const navItemRefs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        // Khởi tạo vị trí ban đầu của sao chổi
        if (indicatorRef.current && navItemRefs.current[activeTab]) {
            const activeItem = navItemRefs.current[activeTab];
            if (activeItem) {
                const { offsetLeft, offsetWidth } = activeItem;
                gsap.set(indicatorRef.current, {
                    left: offsetLeft + offsetWidth / 2,
                    opacity: 1
                });
            }
        }
    }, []);

    const handleHover = (index: number) => {
        const targetItem = navItemRefs.current[index];
        if (targetItem && indicatorRef.current) {
            const { offsetLeft, offsetWidth } = targetItem;
            const targetX = offsetLeft + offsetWidth / 2;

            // Animation lăn và di chuyển sao chổi
            gsap.to(indicatorRef.current, {
                left: targetX,
                duration: 0.6,
                ease: 'power2.out',
                rotation: '+=360', // Xoay 360 độ khi di chuyển
            });
        }
    };

    const handleClick = (index: number) => {
        setActiveTab(index);
        handleHover(index);
    };

    return (
        <header className='flex justify-between items-start p-4 px-8'>
            <div className='mt-2'>
                <h1 className='text-2xl font-bold text-white drop-shadow-lg'>AnyenImage</h1>
            </div>
            <nav className='relative'>
                <div className='relative pb-8 pt-4 px-8'>
                    <ul className='flex items-center space-x-8 mb-1'>
                        {navItems.map((item, index) => (
                            <li
                                key={item}
                                ref={(el) => {
                                    navItemRefs.current[index] = el;
                                }}
                                onMouseEnter={() => handleHover(index)}
                                onClick={() => handleClick(index)}
                                className='cursor-pointer transition-colors hover:text-white/80'
                            >
                                <a 
                                    href='/' 
                                    className={`text-sm font-medium ${
                                        activeTab === index ? 'text-white' : 'text-white/70'
                                    }`}
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                    {/* Sao chổi indicator */}
                    <div
                        ref={indicatorRef}
                        className='absolute  bottom-2 opacity-0 pointer-events-none'
                        style={{ transform: 'translateX(-50%)' }}
                    >
                    <svg
                        width='28'
                        height='28'
                        viewBox='0 0 24 24'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                        className='text-white drop-shadow-xl'
                    >
                        {/* Sao chính */}
                        <path
                            d='M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z'
                            fill='currentColor'
                        />
                        {/* Đuôi sao chổi */}
                        {/* <path
                            d='M12 18L11 22'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            opacity='0.6'
                        /> */}
                        {/* Sparkles nhỏ */}
                        {/* <circle cx='8' cy='16' r='1' fill='currentColor' opacity='0.5' />
                        <circle cx='16' cy='16' r='1' fill='currentColor' opacity='0.5' /> */}
                    </svg>
                </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;