import { Container } from "@/components/ui/container";

export default function TermsPage() {
  const lastUpdated = "March 19, 2026";

  return (
    <section className="pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 font-space-grotesk tracking-tight">Terms of Service</h1>
          <p className="text-sm text-slate-500 mb-12">Last Updated: {lastUpdated}</p>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed font-dm-sans">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Acceptance of Terms</h2>
              <p>
                By downloading and using TinyMaze, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the application.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Use License</h2>
              <p>
                We grant you a personal, non-exclusive, non-transferable license to play TinyMaze for your personal, non-commercial entertainment.
              </p>
              <p className="mt-4">You may not:</p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li>Modify or copy the application's source code.</li>
                <li>Use the game for commercial purposes without prior authorization.</li>
                <li>Decompile or reserve engineer the application.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Disclaimer of Warranty</h2>
              <p>
                The game is provided "as is" without warranties of any kind, whether express or implied. We do not guarantee that the game will be error-free or uninterrupted.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
              <p>
                In no event shall TinyMaze or its developers be liable for any damages arising out of the use or inability to use the game.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Your continued use of the application after changes constitute acceptance of the new terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Governing Law</h2>
              <p>
                These terms are governed by the laws of the jurisdiction where the developer is located, without regard to its conflict of law principles.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
