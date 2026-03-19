import DemoForm from "@/components/DemoForm";
import PainCards from "@/components/PainCards";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a2e 50%, #0a0f1e 100%)" }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 md:py-36 text-center">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20"
            style={{ background: "radial-gradient(ellipse, #2563eb 0%, transparent 70%)" }} />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Live Demo — Experience the Full Sequence
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Stop Losing Patients Who<br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #60a5fa, #34d399)" }}>
              Inquire But Never Book
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Automated follow-up that turns every inquiry into a booked appointment — even at 2 AM
          </p>

          <a
            href="#demo-form"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", boxShadow: "0 0 30px rgba(37,99,235,0.4)" }}
          >
            Try the Live Demo
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>

          <p className="mt-4 text-sm text-slate-500">No credit card. Real emails. Takes 30 seconds.</p>
        </div>
      </section>

      {/* Pain Points */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sound familiar?
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Every dental clinic loses patients the same way. Here&apos;s what&apos;s happening behind the scenes.
            </p>
          </div>
          <PainCards />
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              A smart 4-step sequence that runs automatically the moment someone inquires.
            </p>
          </div>
          <HowItWorks />
        </div>
      </section>

      {/* Demo Form */}
      <section id="demo-form" className="px-6 py-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Experience It Yourself — Try the Demo
            </h2>
            <p className="text-slate-400 text-lg">
              Fill in your details and watch the automated sequence in action
            </p>
          </div>
          <DemoForm />
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-6 py-20 text-center border-t border-white/10">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Want this for your clinic?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Let&apos;s set it up for free. We&apos;ll have your follow-up system live within a week.
          </p>
          <a
            href="mailto:hello@brightsmile.dental"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #059669, #047857)", boxShadow: "0 0 30px rgba(5,150,105,0.3)" }}
          >
            Get in Touch
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <p className="mt-8 text-slate-600 text-sm">
            © 2024 Bright Smile Dental Automation Demo. Built with n8n &amp; Next.js.
          </p>
        </div>
      </section>
    </main>
  );
}
