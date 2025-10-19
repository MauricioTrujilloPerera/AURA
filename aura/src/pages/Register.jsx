import { useState, useEffect } from 'react'
import StarField from './StarField'

export default function Register() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div className="min-h-screen relative overflow-hidden">
        {/* Dynamic Gradient Background */}
        <div 
          className="fixed inset-0 -z-10 transition-all duration-300 ease-out"
          style={{
            background: `linear-gradient(180deg, 
              hsl(${320 + scrollY * 0.05}, 60%, ${Math.max(20, 80 - scrollY * 0.02)}%) 0%, 
              hsl(${310 + scrollY * 0.08}, 55%, ${Math.max(15, 60 - scrollY * 0.025)}%) 25%,
              hsl(${300 + scrollY * 0.1}, 50%, ${Math.max(10, 40 - scrollY * 0.03)}%) 50%,
              hsl(${290 + scrollY * 0.12}, 45%, ${Math.max(8, 25 - scrollY * 0.035)}%) 75%,
              hsl(0, 0%, 0%) 100%
            )`
          }}
        />
        
        {/* Star Field */}
        <StarField scrollY={scrollY} />
        
        {/* Content */}
        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-4xl font-lemon text-white mb-4">
              Begin Your Journey
            </h1>
            <p className="text-lg text-white/80 mb-12 font-extralight">
              Create your account to get started
            </p>
            
            <div className="mt-1">
              <button className="px-16 py-8 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-lemon font-semibold text-2xl transition-all duration-300 ease-out hover:bg-white hover:text-black hover:border-white/40 hover:scale-105">
                Begin
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
