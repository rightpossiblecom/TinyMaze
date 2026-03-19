import { Container } from "@/components/ui/container";

export default function HelpPage() {
  return (
    <section className="pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6 font-space-grotesk tracking-tight">Help Center</h1>
          <p className="text-lg text-slate-600">Find answers and get support for TinyMaze.</p>
        </div>
        
        <div className="mx-auto max-w-3xl space-y-12 text-slate-600 font-dm-sans">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="p-8 rounded-3xl border border-slate-100 bg-slate-50">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Getting Started</h2>
                <ul className="space-y-3 text-sm">
                    <li><a href="#" className="hover:text-sky-600 transition-colors">How to play TinyMaze</a></li>
                    <li><a href="#" className="hover:text-sky-600 transition-colors">Adjusting control sensitivity</a></li>
                    <li><a href="#" className="hover:text-sky-600 transition-colors">Unlocking new levels</a></li>
                </ul>
            </div>
            <div className="p-8 rounded-3xl border border-slate-100 bg-slate-50">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Troubleshooting</h2>
                <ul className="space-y-3 text-sm">
                    <li><a href="#" className="hover:text-sky-600 transition-colors">Handling performance lag</a></li>
                    <li><a href="#" className="hover:text-sky-600 transition-colors">Fixed "Reset on Wall Touch"</a></li>
                    <li><a href="#" className="hover:text-sky-600 transition-colors">Application crashes</a></li>
                </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Common Questions</h2>
            <div className="space-y-8">
                <div>
                    <h3 className="font-bold text-slate-900 mb-2">My progress was lost. Can I recover it?</h3>
                    <p className="text-sm">TinyMaze saves data locally. If you delete the app or clear its cache, progress may be lost. We recommend using cloud backup options if available on your device.</p>
                </div>
                <div>
                    <h3 className="font-bold text-slate-900 mb-2">How can I suggest a new feature?</h3>
                    <p className="text-sm">We love feedback! You can reach out via our contact page or email us directly at <a href="mailto:feedback@tinymaze.game" className="text-sky-600">feedback@tinymaze.game</a>.</p>
                </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
