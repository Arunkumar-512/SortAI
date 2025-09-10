import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <div className="relative w-full min-h-screen bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat flex items-center justify-center px-4 sm:px-20 xl:px-32">
      <div className="text-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold leading-[1.2]">
          Create amazing content <br /> with <span className="text-primary">AI tools</span>
        </h1>
        <p className="mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl mx-auto text-gray-600 text-sm sm:text-base">
          Transform your content creation with our suite of premium AI tools. Write articles, generate images, and enhance your workflow.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
          <button
            onClick={() => navigate('/ai')}
            className="bg-primary text-white px-10 py-3 rounded-lg hover:scale-105 active:scale-95 transition"
          >
            Start creating now
          </button>
          <button className="bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-105 active:scale-95 transition">
            Watch demo
          </button>
        </div>
        <div className='flex  items-center gap-4 mt-8 mx-auto text-gray-600 pl-50'>
          <img src={assets.user_group} alt='' className='h-8 ' /> Trusted by 10K people
        </div>
      </div>

    </div>
  )
}

export default Hero
