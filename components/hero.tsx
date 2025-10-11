"use client"
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { useEffect } from 'react';

const animateFadeInUp = `
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}
`;

export function Hero() {

  useEffect(() => {
    document.head.insertAdjacentHTML('beforeend', `<style>${animateFadeInUp}</style>`);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50">
      {/* Video Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="https://bpi-edu.vercel.app/10000000_7168133513239049_7629560633267414952_n.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-white opacity-80"></div>
        {/* Gradient overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-transparent to-white"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-gray-800 px-4 max-w-4xl mx-auto">
        <div className="space-y-6 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-green-600 tracking-tight">
            স্বাগতম
          </h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            গুণগত শিক্ষা ও শৃঙ্খলা নিয়ে উজ্জ্বল ভবিষ্যতের পথে
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <Link href="#about" >
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg w-full sm:w-auto"
              >
                আমাদের সম্পর্কে
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent text-green-600 hover:bg-green-50 hover:text-green-500 border-green-600 px-8 py-3 text-lg w-full sm:w-auto"
              >
                যোগাযোগ করুন
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
