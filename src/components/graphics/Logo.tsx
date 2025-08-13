import React from 'react'
import Image from 'next/image'
import LOGO from '@/assets/images/logo.png'

export default function Icon() {
  return (
    <Image
      className="h-20 object-contain"
      alt="Logo"
      src={LOGO}
      width={150}
      height={150}
      priority
    />
  )
}
