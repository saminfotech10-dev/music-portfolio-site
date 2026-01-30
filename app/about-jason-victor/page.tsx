import type { Metadata } from 'next'
import Image from 'next/image'
import { Music2, Award, Users, Heart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Jason Victor - Professional Keyboard Tutor',
  description: 'Learn about Jason Victor\'s musical journey, teaching philosophy, and achievements as a professional keyboard instructor and musician.',
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Jason Victor</h1>
            <p className="text-xl text-slate-300">
              Musician, Educator, and Passionate Advocate for Musical Excellence
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/jason-victor-profile.jpg"
                  alt="Jason Victor playing keyboard"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              
              <div>
                <h2 className="text-3xl font-bold mb-6 text-slate-900">My Musical Journey</h2>
                <div className="space-y-4 text-slate-600">
                  <p>
                    Music has been an integral part of my life for as long as I can remember. 
                    What began as a childhood fascination with melodies and rhythms has evolved 
                    into a lifelong passion for keyboard performance and teaching.
                  </p>
                  <p>
                    Over the years, I've had the privilege of performing at various venues, 
                    collaborating with talented musicians, and most importantly, sharing my 
                    love for music with students from diverse backgrounds and skill levels.
                  </p>
                  <p>
                    My approach to teaching is rooted in the belief that everyone has the 
                    capacity to create beautiful music. It's not about perfection—it's about 
                    expression, growth, and finding joy in the learning process.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-slate-900">
              Achievements & Experience
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Award className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Professional Performer
                </h3>
                <p className="text-slate-600">
                  Extensive performance experience at venues, events, and online platforms. 
                  Specialized in contemporary and classical keyboard styles.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Users className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Experienced Educator
                </h3>
                <p className="text-slate-600">
                  Years of teaching experience with students ranging from complete beginners 
                  to intermediate level players, both online and in-person.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Music2 className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Content Creator
                </h3>
                <p className="text-slate-600">
                  Active on social media platforms, sharing performance reels, lesson snippets, 
                  and musical insights with a growing community of music enthusiasts.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Heart className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Student Success
                </h3>
                <p className="text-slate-600">
                  Proud to have helped numerous students achieve their musical goals, from 
                  playing their first song to performing confidently at events.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-slate-900">
              My Teaching Philosophy
            </h2>
            
            <div className="space-y-6 text-lg text-slate-700">
              <p>
                <strong className="text-slate-900">Every student is unique.</strong> I believe 
                in tailoring my teaching approach to match individual learning styles, goals, 
                and musical interests. Whether you want to play classical pieces, contemporary 
                hits, or explore your own compositions, I'm here to guide you.
              </p>
              
              <p>
                <strong className="text-slate-900">Fundamentals first.</strong> Building a strong 
                foundation in technique, theory, and rhythm is essential. But learning should 
                never feel like a chore—I make sure lessons are engaging, practical, and 
                immediately applicable.
              </p>
              
              <p>
                <strong className="text-slate-900">Practice with purpose.</strong> It's not about 
                how many hours you practice, but how effectively you practice. I provide structured 
                practice routines and actionable feedback to help you progress faster.
              </p>
              
              <p>
                <strong className="text-slate-900">Music is meant to be enjoyed.</strong> Above all, 
                I want my students to fall in love with music. The technical skills will come, but 
                the joy of creating and sharing music is what makes this journey worthwhile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Make Music Together</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Whether you're taking your first steps or looking to refine your skills, 
            I'm here to support your musical journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/courses" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-all"
            >
              View Courses
            </a>
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
