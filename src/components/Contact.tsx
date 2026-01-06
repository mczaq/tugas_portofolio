import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Mail } from 'lucide-react'

const contactInfo = [
    {
        icon: MapPin,
        title: 'Address',
        value: 'Surabaya, Indonesia',
    },
    {
        icon: Phone,
        title: 'Phone',
        value: '+62 857-5060-5658',
    },
    {
        icon: Mail,
        title: 'Email',
        value: 'mczaq1st@gmail.com',
    },
]

export function Contact() {
    return (
        <section id="contact" className="py-20">
            <div className="max-w-5xl mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-medium mb-4 relative inline-block pl-10 before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-8 before:h-px before:bg-gray-300">
                        Get in Touch
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Contact Me
                    </h2>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <Card className="border-none shadow-lg">
                        <CardContent className="p-8">
                            <form
                                action="https://formspree.io/f/xnnqqjwn"
                                method="POST"
                                className="space-y-6"
                            >
                                <div>
                                    <Input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        className="h-12 border-gray-200 focus:border-primary focus:ring-primary"
                                        required
                                    />
                                </div>
                                <div>
                                    <Input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        className="h-12 border-gray-200 focus:border-primary focus:ring-primary"
                                        required
                                    />
                                </div>
                                <div>
                                    <Textarea
                                        name="message"
                                        placeholder="Your Message"
                                        rows={6}
                                        className="border-gray-200 focus:border-primary focus:ring-primary resize-none"
                                        required
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-semibold text-base hover:shadow-lg hover:shadow-primary/20 transition-all"
                                >
                                    Send Message
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        {contactInfo.map((info, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl hover:bg-primary/5 transition-colors group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                                    <info.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">
                                        {info.title}
                                    </h3>
                                    <p className="text-gray-600">{info.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
