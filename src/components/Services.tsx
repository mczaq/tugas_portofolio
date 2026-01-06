import { Card, CardContent } from '@/components/ui/card'
import { Lightbulb, Code2, Globe } from 'lucide-react'

const services = [
    {
        icon: Lightbulb,
        title: 'UI/UX Design',
        description:
            'Turn what you have in mind of a digital product into reality. For any platform you consider.',
    },
    {
        icon: Code2,
        title: 'Application Development',
        description:
            'Standard design, building, and implementing your application with documentation.',
    },
    {
        icon: Globe,
        title: 'Web Development',
        description:
            'Create and maintain your website and also take care of its performance and traffic capacity.',
    },
]

export function Services() {
    return (
        <section id="services" className="py-20 bg-gray-50/50">
            <div className="max-w-5xl mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-medium mb-4 relative inline-block pl-10 before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-8 before:h-px before:bg-gray-300">
                        Services
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Specialized In
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="group bg-white border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            <CardContent className="p-8 text-center">
                                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                                    <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
