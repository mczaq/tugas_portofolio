import { Instagram, Linkedin, Twitter, Github } from 'lucide-react'

const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
]

export function Footer() {
    return (
        <footer className="py-12 bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 text-center">
                {/* Social Icons */}
                <div className="flex justify-center gap-4 mb-6">
                    {socialLinks.map((social, index) => (
                        <a
                            key={index}
                            href={social.href}
                            aria-label={social.label}
                            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110"
                        >
                            <social.icon className="w-5 h-5" />
                        </a>
                    ))}
                </div>

                {/* Copyright */}
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} - Made by Faqih Rozaq Nugroho
                </p>
            </div>
        </footer>
    )
}
