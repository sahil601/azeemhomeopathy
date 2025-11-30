import { Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary/5 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold">H</span>
              </div>
              <span className="font-serif text-lg font-bold text-foreground">drazeemshomoeopathy</span>
            </div>
            <p className="text-muted-foreground font-light text-sm leading-relaxed">
              123 Wellness Lane · City, State 12345
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <a
                href="tel:+91 6303619982"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors font-light text-sm"
              >
                <Phone className="w-4 h-4 text-primary" />
                +91 6303619982
              </a>
              <a
                href="mailto:hello@drazeemshomoeopathy.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors font-light text-sm"
              >
                <Mail className="w-4 h-4 text-primary" />
                hello@drazeemshomoeopathy.com
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Newsletter</h3>
            <p className="text-muted-foreground font-light text-sm">Sign up for wellness insights and new videos</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-light">
          <p>&copy; 2025 drazeemshomoeopathy · All rights reserved</p>
          <div className="flex gap-6">
            <a href="https://drazeemhomoeopathy.blogspot.com/2025/11/privacy-policy-azeem-homeopathy-clinic.html" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="https://drazeemhomoeopathy.blogspot.com/2025/11/privacy-policy-azeem-homeopathy-clinic.html" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
