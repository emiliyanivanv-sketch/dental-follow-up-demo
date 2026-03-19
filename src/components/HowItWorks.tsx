const steps = [
  {
    number: "01",
    title: "Patient fills out inquiry form",
    description: "A simple form on your website or landing page captures name, email, phone, and service needed.",
    icon: "📋",
  },
  {
    number: "02",
    title: "Instant welcome email with clinic info",
    description: "Within seconds, a warm, personalized welcome email lands in their inbox. No delays, no missed leads.",
    icon: "📧",
  },
  {
    number: "03",
    title: "Smart follow-up with dental health tips",
    description: "On Day 3, a helpful tip about their specific concern keeps your clinic top of mind.",
    icon: "💡",
  },
  {
    number: "04",
    title: "Special offer for free consultation",
    description: "On Day 7, a complimentary consultation offer seals the deal for hesitant patients.",
    icon: "🎁",
  },
];

export default function HowItWorks() {
  return (
    <div className="relative">
      {/* Connection line */}
      <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 mx-16"
        style={{ background: "linear-gradient(90deg, #1d4ed8, #059669)", opacity: 0.3 }} />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <div key={step.number} className="relative flex flex-col items-center text-center">
            {/* Step bubble */}
            <div
              className="relative w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4 z-10 border border-white/20"
              style={{ background: `linear-gradient(135deg, ${i < 2 ? "#1d4ed8" : "#059669"}, ${i < 2 ? "#1e40af" : "#047857"})`, boxShadow: `0 0 20px ${i < 2 ? "rgba(37,99,235,0.4)" : "rgba(5,150,105,0.4)"}` }}
            >
              {step.icon}
            </div>

            <div
              className="text-xs font-mono font-bold mb-1 px-2 py-0.5 rounded"
              style={{ color: i < 2 ? "#60a5fa" : "#34d399", background: i < 2 ? "rgba(59,130,246,0.1)" : "rgba(52,211,153,0.1)" }}
            >
              STEP {step.number}
            </div>
            <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
