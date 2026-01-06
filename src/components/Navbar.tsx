import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        { href: '#services', label: 'Services' },
        { href: '#portfolios', label: 'Portfolio' },
        { href: '#skills', label: 'Skills' },
        { href: '#contact', label: 'Contact' },
    ]

    return (
        <header className="sticky top-5 z-50 mx-auto max-w-5xl px-4">
            <nav className="flex items-center justify-between rounded-xl bg-white/80 backdrop-blur-md px-6 py-4 shadow-lg border border-gray-100">
                {/* Logo */}
                <a
                    href="/"
                    className="text-2xl font-bold text-gray-800 hover:text-primary transition-colors"
                >
                    FRO
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-gray-600 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-primary after:left-0 after:-bottom-1 after:transition-all hover:after:w-full"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <Button className="bg-primary hover:bg-primary/90 text-white font-semibold uppercase tracking-wide">
                            Resume
                        </Button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>

                {/* Mobile Navigation */}
                <div
                    className={`absolute top-full left-0 right-0 mt-2 mx-4 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 md:hidden ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
                        }`}
                >
                    <ul className="py-4">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="block px-6 py-3 text-gray-600 hover:text-primary hover:bg-gray-50 font-medium transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li className="px-6 pt-4 border-t border-gray-100 mt-2">
                            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold">
                                Resume
                            </Button>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    )
}
