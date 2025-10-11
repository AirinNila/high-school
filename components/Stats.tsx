'use client'

import { Users, GraduationCap, Home } from 'lucide-react'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

export function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    { number: 500, label: 'মোট শিক্ষার্থী', icon: Users },
    { number: 44, label: 'শিক্ষকবৃন্দ', icon: GraduationCap },
    { number: 60, label: 'ক্লাস রুম', icon: Home },
  ]

  return (
    <section className="pt-12 pb-6" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="bg-green-100 rounded-full p-4 mb-4">
                  <stat.icon className="w-8 h-8 text-green-600" />
                </div>
                <CountUp
                  end={stat.number}
                  duration={2.5}
                  separator=","
                  start={inView ? 0 : undefined}
                  className="text-3xl font-bold text-gray-800 mb-2"
                />
                <span className="text-sm text-gray-600">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
