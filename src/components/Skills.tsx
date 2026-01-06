import { Badge } from '@/components/ui/badge'

const education = [
    {
        institution: 'Institut Teknologi Adhitama Surabaya',
        degree: "Master's Degree - Software Engineering",
        years: '2022 - 2026',
    },
    {
        institution: 'Institut Teknologi Adhitama Surabaya',
        degree: "Master's Degree - Software Engineering",
        years: '2022 - 2026',
    },
    {
        institution: 'Institut Teknologi Adhitama Surabaya',
        degree: "Master's Degree - Software Engineering",
        years: '2022 - 2026',
    },
]

const skills = [
    'React JS',
    'Node JS',
    'MongoDB',
    'HTML',
    'VUE JS',
    'CSS',
    'TypeScript',
    'Next JS',
    'GraphQL',
    'Angular',
]

export function Skills() {
    return (
        <section id="skills" className="py-20 bg-gray-50/50">
            <div className="max-w-5xl mx-auto px-4">
                {/* Section Header */}
                <div className="mb-16">
                    <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-medium mb-4 relative pl-10 before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-8 before:h-px before:bg-gray-300">
                        Learning Path
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Skills & Education
                    </h2>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Education Timeline */}
                    <div className="space-y-0">
                        {education.map((edu, index) => (
                            <div key={index} className="flex gap-4 group">
                                {/* Timeline Line */}
                                <div className="flex flex-col items-center">
                                    <div className="w-4 h-4 rounded-full bg-primary/20 border-2 border-primary group-hover:bg-primary group-hover:scale-125 transition-all duration-300"></div>
                                    {index < education.length - 1 && (
                                        <div className="w-0.5 h-full bg-gray-200 min-h-[100px]"></div>
                                    )}
                                </div>

                                {/* Education Info */}
                                <div className="pb-8">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-primary transition-colors">
                                        {edu.institution}
                                    </h3>
                                    <p className="text-gray-600 mb-2">{edu.degree}</p>
                                    <span className="text-sm text-gray-500 font-medium">
                                        {edu.years}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Skills */}
                    <div>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            For 5+ years, I have been continuously learning in the field of
                            front-end and experimenting with new technologies and frameworks.
                            Here you can see a summary of my skills.
                        </p>

                        {/* Skills Grid */}
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill, index) => (
                                <Badge
                                    key={index}
                                    className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:bg-primary hover:text-white hover:border-primary hover:scale-105 transition-all duration-300 cursor-default"
                                >
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
