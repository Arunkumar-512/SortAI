import React from 'react'
import { Protect, useClerk, useUser } from '@clerk/clerk-react'
import {
  Eraser, FileText, Hash, House, Image,
  LogOut,
  Scissors, SquarePen, Users
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
  { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
  { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
  { to: '/ai/review-resume', label: 'Resume Reviewer', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  if (!user) return null;

  return (
    <div className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 ${sidebar ? 'translate-x-0' : 'max-sm:translate-x-full'} transition-all duration-300 ease-in-out`}>
      <div className='my-6 w-full'>
        <img
          src={user.imageUrl}
          alt="user avatar"
          className='w-14 h-14 rounded-full mx-auto'
        />
        <h1 className='mt-2 text-center text-sm font-medium'>{user.fullName}</h1>

        <div className="mt-6 px-4 space-y-2 text-sm text-gray-500 font-medium">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded transition 
                ${isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white' : 'hover:bg-gray-100 text-gray-700'}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  <span className='text-sm'>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
      <div className='w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between'>
        <div onClick={openUserProfile} className='flex gap-2 items-center cursor-pointer'>
          <img src={user.imageUrl} alt="user avatar" className='w-8 rounded-full' />
          <div>
            <h1 className='text-sm font-medium'>{user.fullName}</h1>
            <p className='text-xs text-gray-400'>
              <Protect plan='premium' fallback="Free">Premium</Protect>Plan
            </p>
          </div>
        </div>
        <LogOut onClick={signOut} className='w-4 text-gray-400 hover:text-gray-700 transition cursor-pointer' />
      </div>
    </div>
  );
};

export default Sidebar;
