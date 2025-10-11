"use client"

import Image from "next/image"
import Link from "next/link"
import React from "react"

interface Memory {
  id: number
  title: string
  year: string
  image: string
}

const GalleryCard = ({ memory }: { memory: Memory }) => {
  return (
    <div>
      <Link
        href={`/gallery/${memory.id}`}
        key={memory.id}
        className="bg-white rounded-lg border border-green-600 shadow-md overflow-hidden flex flex-col transition-transform duration-300 ease-in-out hover:scale-[1.03] hover:shadow-lg"
      >
        <div className="aspect-video relative">
          <Image
            src={memory.image}
            alt={memory.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4 flex-grow bg-green-50">
          <h3 className="text-lg font-semibold mb-1 text-green-800">{memory.title}</h3>
          <p className="text-sm text-green-600">{memory.year}</p>
        </div>
      </Link>
    </div>
  )
}

export default GalleryCard
