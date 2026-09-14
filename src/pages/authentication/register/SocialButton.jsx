import React from 'react'
import Facebook from '../../../assets/icons/facebook_icon.webp'
import Google from '../../../assets/icons/google_icon.webp'
import { Link } from 'react-router-dom'

const SocialButton = () => {
  return (
    <>
      {/* Divider */}
      <div className="flex items-center gap-4 py-6">
        <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
        <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">
          Or continue with
        </span>
        <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
      </div>
    

      {/* Social Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Link
          to={'#'}
          className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition font-bold text-slate-700 dark:text-slate-200 text-sm shadow-sm"
        >
          <img className="w-5 h-5" src={Google} />
          Google
        </Link>
        <Link
          to={'#'}
          className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition font-bold text-slate-700 dark:text-slate-200 text-sm shadow-sm"
        >
          <img className="w-5 h-5" src={Facebook} />
          Facebook
        </Link>
      </div>
    </>
  )
}

export default SocialButton
