import React from 'react'
import { Users, Monitor, Award } from 'lucide-react'
export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Our Coaching Center
          </h2>
          <div className="w-20 h-1 bg-[#6C63FF] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide exceptional science coaching to help students achieve
            their academic goals and build a strong foundation for future
            success.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Users className="h-7 w-7 text-[#6C63FF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Experienced Tutors
            </h3>
            <p className="text-gray-600">
              Our team consists of highly qualified educators with years of
              experience in teaching science subjects for competitive exams.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Monitor className="h-7 w-7 text-[#6C63FF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Flexible Classes
            </h3>
            <p className="text-gray-600">
              Choose between online and onsite learning options that fit your
              schedule, with personalized attention in small groups.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <Award className="h-7 w-7 text-[#6C63FF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Proven Results
            </h3>
            <p className="text-gray-600">
              Our students consistently achieve top scores in JAMB, SAT, and
              IGCSE exams, with 90% scoring in the top percentile.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
