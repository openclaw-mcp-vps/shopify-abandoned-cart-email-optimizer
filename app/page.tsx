export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Shopify Email Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          A/B Test Abandoned Cart Emails{' '}
          <span className="text-[#58a6ff]">Automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          CartRevive connects to your Shopify store, generates email variations, and continuously optimizes subject lines and content to recover more revenue — on autopilot.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Recovering Revenue — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">No credit card required for 14-day trial. Cancel anytime.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">23%</div>
            <div className="text-xs text-[#8b949e] mt-1">Avg. recovery rate lift</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">5 min</div>
            <div className="text-xs text-[#8b949e] mt-1">Setup time</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Auto</div>
            <div className="text-xs text-[#8b949e] mt-1">Optimization engine</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · billed monthly</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Shopify webhook integration',
              'Unlimited A/B test variants',
              'Automated winner selection',
              'Subject line & body optimization',
              'Real-time conversion dashboard',
              'Resend / SendGrid support',
              'Up to 10,000 emails/mo',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Free
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">14-day free trial. No card needed.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">How does CartRevive connect to my Shopify store?</h3>
            <p className="text-[#8b949e] text-sm">CartRevive uses Shopify webhooks and the Admin API. After signup you install a one-click Shopify app and we handle the rest — no code required.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-white mb-2">Which email providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support Resend and SendGrid out of the box. Just paste your API key in the dashboard and emails go out through your own sender domain.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-white mb-2">How does the A/B testing engine decide a winner?</h3>
            <p className="text-[#8b949e] text-sm">We use a Bayesian statistical model to detect winning variants as soon as significance is reached, then automatically shift 100% of sends to the winner and start the next test.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        © {new Date().getFullYear()} CartRevive. All rights reserved.
      </footer>
    </main>
  )
}
