import React from 'react'
import Image from 'next/image'
import ICON from "@/assets/images/logo.png";

export default function Icon () {
  return (
    <Image
      className="w-40"
      alt="Logo"
      src={ICON}
      width={150}
      height={150}
      priority
    />
  )
}
