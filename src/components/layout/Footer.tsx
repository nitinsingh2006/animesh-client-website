import Link from "next/link"
import { Mail, Phone, MapPin, Globe, Video, Music } from "lucide-react"

const branches = [
  { name: "ROAN Guitar Academy", href: "/guitar-classes", icon: Music },
  { name: "Sufiaana Rasoi", href: "/sufiaana-rasoi" },
  { name: "Infy-X", href: "/infy-x" },
  { name: "Xplore Trails", href: "/xplore-trails" },
]

export default function Footer() {
  return (
    <footer className="relative bg-roan-charcoal border-t border-roan-border">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center">
                <span className="text-roan-navy font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-display font-bold text-gradient">ROAN</span>
            </div>
            <p className="text-roan-slate text-sm leading-relaxed">
              A multi-branch organization dedicated to excellence in music, culinary arts, gaming, and adventure.
            </p>
          </div>

          <div>
            <h3 className="text-roan-cream font-semibold mb-4">Our Branches</h3>
            <ul className="space-y-3">
              {branches.map((branch) => (
                <li key={branch.href}>
                  <Link
                    href={branch.href}
                    className="text-roan-slate hover:text-roan-gold text-sm transition-colors flex items-center gap-2"
                  >
                    {branch.icon && <branch.icon size={14} />}
                    {branch.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-roan-cream font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-roan-slate hover:text-roan-gold text-sm transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-roan-slate hover:text-roan-gold text-sm transition-colors">Contact</Link></li>
              <li><Link href="/guitar-classes/courses" className="text-roan-slate hover:text-roan-gold text-sm transition-colors">Courses</Link></li>
              <li><Link href="/guitar-classes/register" className="text-roan-slate hover:text-roan-gold text-sm transition-colors">Enroll Now</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-roan-cream font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-roan-slate">
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-roan-gold" />
                <span>Your City, Your State</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-roan-gold" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-roan-gold" />
                <span>info@roan.ac.in</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-full bg-white/5 text-roan-slate hover:bg-roan-gold/20 hover:text-roan-gold transition-all">
                <Globe size={16} />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-roan-slate hover:bg-roan-gold/20 hover:text-roan-gold transition-all">
                <Video size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-roan-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-roan-slate text-sm">
            &copy; {new Date().getFullYear()} ROAN. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-roan-slate">
            <a href="#" className="hover:text-roan-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-roan-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
