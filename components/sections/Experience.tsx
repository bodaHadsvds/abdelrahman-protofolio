'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            My professional journey in frontend development
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl text-white">Frontend Developer</CardTitle>
                  <p className="text-xl text-blue-400 font-semibold">Waitbuzz Company</p>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <div className="flex items-center text-gray-300">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>2023 - Present</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>ons site</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Developed modern, scalable web applications using React.js and Next.js
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Implemented responsive designs with focus on performance and SEO optimization
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Integrated various APIs and payment gateways including Stripe and MyFatoorah
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Collaborated with design teams to create pixel-perfect user interfaces
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Maintained code quality through testing, code reviews, and best practices
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Next.js', 'TypeScript', 'React Query', 'Tailwind CSS', 'Bootstrap', 'Context API', 'Git'].map((tech, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-orange-600/20 text-orange-300 hover:bg-orange-600/40 transition-colors duration-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-600/30 p-4 rounded-lg">
                  <p className="text-gray-300 italic">
                    "During my time at Waitbuzz, I've successfully delivered multiple high-quality 
                    projects while continuously improving my skills in modern frontend technologies. 
                    I've gained valuable experience in e-commerce development, payment integrations, 
                    and creating performant web applications."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Experience