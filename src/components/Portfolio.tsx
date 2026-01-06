import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'

const portfolios = [
    {
        title: 'Agency Website',
        image: '/images/portfolio-1.png',
        tags: ['React', 'Tailwind'],
        description:
            'I created a professional and user-friendly website for an agency, focusing on clean design, intuitive navigation, and responsive layouts. The website showcases the agency\'s services, portfolio, and client testimonials.',
        link: '#',
    },
    {
        title: 'Landing Page',
        image: '/images/portfolio-2.png',
        tags: ['Vue', 'Contentful'],
        description:
            'Welcome to my landing page design portfolio! Each design is crafted to maximize conversions, streamline user journeys, and reflect the unique goals of each project.',
        link: '#',
    },
    {
        title: 'Dashboard Admin',
        image: '/images/portfolio-3.png',
        tags: ['React', 'Materialize'],
        description:
            'I designed and developed a comprehensive Admin Dashboard aimed at enhancing the management and monitoring of key business operations with real-time data visualization.',
        link: '#',
    },
]

export function Portfolio() {
    return (
        <section id="portfolios" className="py-20">
            <div className="max-w-5xl mx-auto px-4">
                {/* Section Header */}
                <div className="mb-16">
                    <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-medium mb-4 relative pl-10 before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-8 before:h-px before:bg-gray-300">
                        My Works
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Featured Portfolios
                    </h2>
                </div>

                {/* Portfolio Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolios.map((portfolio, index) => (
                        <Card
                            key={index}
                            className="group overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Image */}
                            <div className="h-56 overflow-hidden">
                                <img
                                    src={portfolio.image}
                                    alt={portfolio.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Content */}
                            <CardContent className="p-6">
                                {/* Title & Link */}
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        {portfolio.title}
                                    </h3>
                                    <a
                                        href={portfolio.link}
                                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-primary transition-colors"
                                        aria-label={`View ${portfolio.title}`}
                                    >
                                        <ExternalLink className="w-5 h-5" />
                                    </a>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {portfolio.tags.map((tag, tagIndex) => (
                                        <Badge
                                            key={tagIndex}
                                            variant="secondary"
                                            className="font-normal text-gray-600 bg-gray-100 hover:bg-gray-200"
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>

                                {/* Description */}
                                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                                    {portfolio.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
