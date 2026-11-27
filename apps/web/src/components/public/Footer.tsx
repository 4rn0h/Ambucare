// src/components/public/Footer.tsx
import Link from 'next/link';
import { Heart, Phone, Mail, MapPin, MessageCircle, ArrowRight, Shield, Award, Clock } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Medical Escort', href: '/services#escort' },
    { label: 'Chronic Care Plans', href: '/services#chronic' },
    { label: 'Post-Discharge Care', href: '/services#post-discharge' },
    { label: 'Home Health Visits', href: '/services#home' },
  ],
  company: [
    { label: 'About Ambucare', href: '/about' },
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Pricing Plans', href: '/pricing' },
    { label: 'Contact Us', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/legal/privacy' },
    { label: 'Terms of Service', href: '/legal/terms' },
    { label: 'Cookie Policy', href: '/legal/cookies' },
  ],
};

const trustBadges = [
  { icon: Shield, label: 'ODPC Compliant' },
  { icon: Award, label: 'BLS Certified Staff' },
  { icon: Clock, label: '24/7 Dispatch' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A3D52] text-white">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-[#0D5C75] to-[#0F766E] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
              Ready to arrange care for a loved one?
            </h3>
            <p className="text-teal-100 text-sm">
              Diaspora families trust us. Book in under 2 minutes.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://wa.me/254103355005"
              target="_blank"
              rel="noopener noreferrer"
              id="footer-whatsapp-cta"
              className="flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#1DB954] transition-colors shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <Link
              href="/dashboard/bookings/new"
              id="footer-book-cta"
              className="btn-primary text-sm"
            >
              Book Online
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0D5C75] to-[#0F766E] flex items-center justify-center shadow-md">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white leading-none">Ambucare</div>
                <div className="text-[10px] text-teal-300 uppercase tracking-widest font-medium">Kenya</div>
              </div>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Professional medical escort and patient guardian care — bridging distance and preserving dignity in healthcare across East Africa.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:+254103355005" className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                +254103355005
              </a>
              <a href="mailto:support@ambucare.co.ke" className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                support@ambucare.co.ke
              </a>
              <div className="flex items-start gap-2.5 text-sm text-slate-400">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>
                  Caxtone House, Kenyatta Avenue<br />
                  P.O. Box 79819 00200
                </span>
              </div>
              <a href="tel:+254103355005" className="flex items-center gap-2.5 text-sm text-slate-300 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                254103355005
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">Our Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-300 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-300 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-1 group-hover:translate-x-0 duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust Badges + Legal */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-5">Our Commitments</h4>
            <div className="space-y-3 mb-8">
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-900/60 border border-teal-700/50 flex items-center justify-center shrink-0">
                    <badge.icon className="w-4 h-4 text-teal-300" />
                  </div>
                  <span className="text-sm text-slate-300">{badge.label}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Ambucare Kenya Ltd. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for Kenyan families worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}