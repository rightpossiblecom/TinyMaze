import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-slate-50 py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image 
                src="/app_logo.png" 
                alt="TinyMaze Logo" 
                width={32} 
                height={32} 
                className="rounded-lg opacity-80"
              />
              <span className="text-lg font-bold tracking-tight text-slate-900">
                TinyMaze
              </span>
            </Link>
            <p className="max-w-xs text-sm text-slate-600 leading-relaxed mb-6">
              A journey of patience and control. Navigate through narrow paths, avoid touching walls, and reach the goal.
            </p>
            <p className="text-xs text-slate-400">
              © {currentYear} TinyMaze. All rights reserved.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-900 mb-6">
              Product
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-900 mb-6">
              Legal
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/privacy-policy" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
