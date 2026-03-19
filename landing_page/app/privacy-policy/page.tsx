import { Container } from "@/components/ui/container";

export default function PrivacyPolicyPage() {
  const lastUpdated = "March 19, 2026";

  return (
    <section className="pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 font-space-grotesk tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-slate-500 mb-12">Last Updated: {lastUpdated}</p>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed font-dm-sans">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Introduction</h2>
              <p>
                At TinyMaze, we value your privacy. This Privacy Policy describes how your information is handled when you use our mobile application.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Information We Collect</h2>
              <p>
                TinyMaze is designed to be a private, offline-first experience. We do not collect personally identifiable information unless it is explicitly provided by you (e.g., through a support request).
              </p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li><strong>Local Save Data:</strong> Your level progress and settings are stored locally on your device.</li>
                <li><strong>Anonymized Usage Data:</strong> We may collect basic, non-identifiable usage statistics (e.g., levels completed, crashes) to improve the game.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">How We Use Information</h2>
              <p>
                Information collected is used solely for the following purposes:
              </p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li>To provide and maintain the core gameplay experience.</li>
                <li>To debug and improve game performance.</li>
                <li>To respond to your inquiries if you contact our support.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Sharing Your Information</h2>
              <p>
                We do not sell, trade, or otherwise transfer your information to third parties. We are committed to keeping your data private.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Contact Us</h2>
              <p>
                If you have any questions regarding this Privacy Policy, please contact us at: <a href="mailto:support@tinymaze.game" className="text-sky-600 underline">support@tinymaze.game</a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
