import Link from 'next/link'
import { Music2, Instagram, Youtube, Mail } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5"></div>
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              <Music2 className="w-16 h-16 text-white/90" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Jason Victor
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-4">
              Keyboard Tutor & Musician
            </p>
            <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Unlock your musical potential with professional keyboard instruction. 
              From beginner foundations to intermediate mastery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/courses" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-all shadow-lg"
              >
                Explore Courses
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all"
              >
                Get in Touch
              </Link>
            </div>
            
            {/* Social Links */}
            <div className="mt-12 flex gap-6 justify-center">
              <a 
                href="https://instagram.com/jasonvictor.music" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://www.youtube.com/@JasonVictorD" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-6 h-6" />
              </a>
              <a 
                href="mailto:hello@jasonvictormusic.com"
                className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reels Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Featured Performances</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Watch highlights from recent lessons, performances, and musical explorations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="aspect-[9/16] bg-slate-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <div className="text-center">
                    <Music2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Reel {item}</p>
                    <p className="text-xs text-slate-400">Coming Soon</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn With Me Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Why Learn With Me</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A teaching approach focused on building solid fundamentals while nurturing creativity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-slate-900">Structured Curriculum</h3>
              <p className="text-slate-600">
                Step-by-step lessons designed to take you from beginner to confident player
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-slate-900">Flexible Learning</h3>
              <p className="text-slate-600">
                Learn at your own pace with online lessons accessible anytime, anywhere
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-slate-900">Personal Attention</h3>
              <p className="text-slate-600">
                Private tutoring options available for personalized guidance and feedback
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Musical Journey?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join the waitlist for upcoming courses or reach out for private lessons
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/courses" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-all"
            >
              View Courses
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
