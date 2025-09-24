'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'
import { projects } from '@/lib/projects'

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState(6)

  const loadMore = () => {
    setVisibleProjects(prev => Math.min(prev + 3, projects.length))
  }

  const extractSkills = (text: string) => {
    const skillsIndex = text.toLowerCase().indexOf('skills:')
    if (skillsIndex === -1) return []
    
    const skillsText = text.substring(skillsIndex + 7)
    return skillsText
      .split('·')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0)
      .slice(0, 6) // Limit to 6 skills for better display
  }

  const truncateDescription = (text: string, maxLength: number = 150) => {
    const skillsIndex = text.toLowerCase().indexOf('skills:')
    const description = skillsIndex > -1 ? text.substring(0, skillsIndex).trim() : text
    
    if (description.length <= maxLength) return description
    return description.substring(0, maxLength) + '...'
  }

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, visibleProjects).map((project, index) => (
            <Card 
              key={project.id} 
              className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-200"
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-600 rounded-full hover:bg-slate-700 transition-colors duration-200"
                  >
                    <Github className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {truncateDescription(project.text)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {extractSkills(project.text).slice(0, 4).map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="bg-purple-600/20 text-purple-300 hover:bg-purple-600/40 transition-colors duration-200 text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                      onClick={() => window.open(project.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-gray-300 hover:bg-slate-700 flex-1"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {visibleProjects < projects.length && (
          <div className="text-center mt-12">
            <Button 
              onClick={loadMore}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
            >
              Load More Projects ({projects.length - visibleProjects} remaining)
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects