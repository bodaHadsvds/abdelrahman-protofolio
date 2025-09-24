'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Technologies',
      skills: [
        'React.js',
        'Next.js', 
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap'
      ]
    },
    {
      title: 'State Management & Data',
      skills: [
        'React Query',
        'Redux Toolkit',
        'Context API',
        'React Hook Form',
        'Formik',
        'REST APIs',
        'GraphQL'
      ]
    },
    {
      title: 'Tools & Development',
      skills: [
        'VS Code',
        'Git & GitHub',
        'npm',
        'Webpack',
        'Vite',
        'ESLint',
        'Prettier'
      ]
    },
    {
      title: 'Backend & Database',
      skills: [
        'Node.js',
        'Sanity CMS',
        'Stripe Integration',
        'MyFatoorah',
        'PostgreSQL',
        'MongoDB'
      ]
    },
    {
      title: 'Additional Skills',
      skills: [
        'SEO Optimization',
        'Performance Optimization',
        'Responsive Design',
        'Accessibility',
        'Analytics Tracking',
        'Localization (i18n)',
        'Testing'
      ]
    }
  ]

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <CardHeader>
                <CardTitle className="text-white text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-blue-600/20 text-blue-300 hover:bg-blue-600/40 transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills