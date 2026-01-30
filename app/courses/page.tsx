import type { Metadata } from 'next'
import { BookOpen, Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Keyboard Courses - Jason Victor Music',
  description: 'Comprehensive online keyboard courses for beginners to intermediate students. Structured curriculum, flexible learning, and expert instruction.',
}

const courses = [
  {
    id: 'beginner-foundations',
    title: 'Keyboard Foundations for Beginners',
    level: 'Beginner',
    duration: '8 weeks',
    students: '250+',
    description: 'Start your musical journey with the fundamentals. Learn proper technique, basic theory, and play your first songs with confidence.',
    features: [
      'Proper hand positioning and posture',
      'Reading basic sheet music',
      'Understanding rhythm and timing',
      'Playing simple melodies and chords',
      '10+ beginner-friendly songs',
    ],
    status: 'coming-soon',
  },
  {
    id: 'chord-progressions',
    title: 'Mastering Chord Progressions',
    level: 'Intermediate',
    duration: '6 weeks',
    students: '180+',
    description: 'Unlock the power of chords. Learn to play and create beautiful chord progressions that form the foundation of most music.',
    features: [
      'Major and minor chord families',
      'Common chord progressions',
      'Chord inversions and voicings',
      'Playing by ear',
      'Creating your own progressions',
    ],
    status: 'coming-soon',
  },
  {
    id: 'contemporary-styles',
    title: 'Contemporary Keyboard Styles',
    level: 'Intermediate',
    duration: '10 weeks',
    students: '150+',
    description: 'Learn modern playing techniques for pop, rock, and contemporary worship music. Perfect for performing popular songs.',
    features: [
      'Pop and rock keyboard techniques',
      'Playing with backing tracks',
      'Improvisation basics',
      'Song arrangement',
      '15+ contemporary songs',
    ],
    status: 'coming-soon',
  },
]

export default function CoursesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Keyboard Courses</h1>
            <p className="text-xl text-slate-300 mb-8">
              Structured, comprehensive courses designed to take you from beginner to confident player
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-200">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Courses launching soon! Join the waitlist</span>
            </div>
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-8">
            {courses.map((course, index) => (
              <div
                key={course.id}
                className="p-8 bg-white border-2 border-slate-200 rounded-2xl shadow-sm hover:shadow-lg transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Course Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-semibold rounded-full">
                        {course.level}
                      </span>
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-sm font-semibold rounded-full">
                        Coming Soon
                      </span>
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-4 text-slate-900">
                      {course.title}
                    </h2>
                    
                    <p className="text-lg text-slate-600 mb-6">
                      {course.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-slate-900">What you'll learn:</h3>
                      <ul className="space-y-2">
                        {course.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-600">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Course Stats & CTA */}
                  <div className="flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-3 text-slate-700 mb-3">
                          <Clock className="w-5 h-5" />
                          <div>
                            <div className="text-sm text-slate-500">Duration</div>
                            <div className="font-semibold">{course.duration}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                          <Users className="w-5 h-5" />
                          <div>
                            <div className="text-sm text-slate-500">Students Interested</div>
                            <div className="font-semibold">{course.students}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button className="w-full mt-6 px-6 py-4 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                      Join Waitlist
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why These Courses Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-slate-900">
              Why Choose These Courses?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-white rounded-lg shadow-sm">
                <BookOpen className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Structured Curriculum
                </h3>
                <p className="text-slate-600">
                  Each course follows a proven learning path, building skills progressively from 
                  foundational concepts to advanced techniques.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Clock className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Learn at Your Pace
                </h3>
                <p className="text-slate-600">
                  Access lessons anytime, anywhere. Watch at your own speed, rewind as needed, 
                  and practice on your own schedule.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <Users className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Community Support
                </h3>
                <p className="text-slate-600">
                  Join a community of fellow learners. Share your progress, ask questions, 
                  and stay motivated together.
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-slate-700 mb-4" />
                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  Practical Application
                </h3>
                <p className="text-slate-600">
                  Every lesson includes real songs and practical exercises. You'll apply what 
                  you learn immediately, not just memorize theory.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Be the First to Know</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join the waitlist to get early access, exclusive discounts, and updates 
            on course launch dates.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition-all whitespace-nowrap"
            >
              Join Waitlist
            </button>
          </form>
          <p className="mt-4 text-sm text-slate-400">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Private Lessons CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-slate-900">
            Looking for Personalized Instruction?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Private one-on-one lessons are available for students who want personalized 
            guidance and faster progress.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all"
          >
            Inquire About Private Lessons
          </a>
        </div>
      </section>
    </div>
  )
}
