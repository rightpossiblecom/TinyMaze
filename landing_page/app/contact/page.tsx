import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <section className="pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-6 font-space-grotesk tracking-tight">Contact Us</h1>
          <p className="text-lg text-slate-600 mb-12 leading-relaxed">
            Have questions or feedback? We'd love to hear from you.
          </p>
          
          <div className="mx-auto max-w-md p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)]">
            <h2 className="text-xl font-bold text-slate-900 mb-8">Send us an email</h2>
            <div className="space-y-6">
                <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Support Email</p>
                    <a href="mailto:support@tinymaze.game" className="text-xl font-bold text-sky-600 decoration-sky-600 underline-offset-4 hover:underline">
                        support@tinymaze.game
                    </a>
                </div>
                <div>
                   <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Social</p>
                   <div className="flex justify-center gap-4">
                       <a href="#" className="text-slate-600 hover:text-sky-600 font-medium font-dm-sans">𝕏 (@tinymazeapp)</a>
                   </div>
                </div>
            </div>
            
            <div className="mt-12">
                <Button href="mailto:support@tinymaze.game" className="w-full">
                    Email Support
                </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
