import React from 'react'
import Image from 'next/image'

const page = () => {
  return (
    <div>
  <Image
    className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto"
    src="/pic.jpg"
    alt=""
    width={384}
    height={512}
  />
  <Image
    className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto"
    src="/pic.jpg"
    alt=""
    width={384}
    height={512}
  />
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “The best way to predict the future is to invent.home page”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        maryam
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        paib
      </div>
    </figcaption>
  </div>
    </div>
  )
}

export default page
