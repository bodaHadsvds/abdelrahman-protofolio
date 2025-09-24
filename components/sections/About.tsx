'use client'

import { Code, Coffee, Lightbulb, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Finding creative solutions to complex technical challenges'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborating effectively with designers and developers'
    },
    {
      icon: Coffee,
      title: 'Continuous Learning',
      description: 'Always staying updated with the latest technologies'
    }
  ]

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate frontend developer with expertise in modern web technologies. 
            I love creating engaging user experiences and bringing creative designs to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              As a frontend developer, I specialize in building responsive, 
              user-friendly applications using React and Next.js. My experience 
              spans from creating e-commerce platforms to developing complex web applications.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Currently working at Waitbuzz company since 2023, I've had the opportunity 
              to work on various projects that have enhanced my skills in modern frontend 
              technologies and best practices.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">2+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">15+</div>
                <div className="text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">100%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="bg-slate-700/50 border-slate-600 hover:bg-slate-700/70 transition-colors duration-200">
                <CardContent className="p-6 text-center">
                  <highlight.icon className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                  <h4 className="text-white font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-gray-400 text-sm">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About