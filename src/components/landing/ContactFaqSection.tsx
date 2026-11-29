import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export const ContactFaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', country: 'Senegal', message: '' });

  const faqs = [
    {
      q: 'How do I deposit money into my circle using Wave or Orange Money?',
      a: 'When it is time for your weekly contribution, Kweze connects directly to Stellar anchors like Yellow Card. You approve an instant Wave or Orange Money USSD prompt on your phone. Your local CFA or Naira is automatically converted into Stellar USDC inside the Soroban smart contract escrow with virtually zero fees (0.00001 XLM).',
    },
    {
      q: 'What happens if a member collects an early round and refuses to pay remaining weeks?',
      a: 'Kweze operates on a 5-layer Soroban security architecture: First, the member’s upfront Security Bond locked in the smart contract is automatically slashed and redistributed to the pool. Second, if they took Weeks 1–3, their Guarantor’s future pot acts as secondary collateral, and the 70/30 retention buffer covers upcoming weeks. Finally, their on-chain identity is permanently blacklisted across all African merchant nodes.',
    },
    {
      q: 'How does the Cowrie Ballot prove the payout turn order wasn’t rigged?',
      a: 'Traditional tontines use folded paper tickets in a hat, which elders can secretly manipulate. Kweze uses a cryptographic Commit-Reveal algorithm anchored to the Stellar ledger sequence number and close time. The resulting cryptographic entropy deterministically shuffles the rotation slots. Once a member taps a cowrie, their turn is revealed on-chain in real-time.',
    },
    {
      q: 'Do market vendors need to understand seed phrases or crypto wallets?',
      a: 'No. Kweze is designed for oral culture and varying literacy levels. Users can simply press the microphone button and speak in Wolof, Nigerian Pidgin, French, or English. Furthermore, through Stellar’s SEP-30 standard, if a market woman loses her phone, trusted peers in her circle can help her recover her account without seed phrases.',
    },
    {
      q: 'Can members trade or swap their payout week if they have an emergency?',
      a: 'Yes! Kweze features a Peer-to-Peer Slot Swap protocol on Soroban. If you drew Week 8 but have school fees due in Week 2, you can propose an on-chain swap with Member 2, with an optional USDC incentive. When both members sign, the Soroban rotation order updates automatically.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-gray-100">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Col: Frequently Asked Questions Accordion */}
        <div>
          <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
            Clear Answers on Stellar
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200/90 bg-[#FAFBF6] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-sm sm:text-base font-extrabold text-gray-950 hover:text-forest-900 transition-colors cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-forest-800 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>

                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed border-t border-gray-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Community Contact & Hub Support */}
        <div className="bg-[#FAFBF6] rounded-[36px] border border-gray-200/90 p-8 sm:p-10 shadow-card">
          <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
            Direct Support on Stellar
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-gray-950 leading-tight mb-2">
            Start a Circle in Your Market
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 font-medium mb-6">
            Need onboarding assistance for your women's guild, artisan union, or family tontine? Connect with our regional Stellar community nodes.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Your Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Mama Aissatou Diop"
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-medium focus:border-forest-800 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Country</label>
                <select
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full h-12 px-3 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-bold focus:border-forest-800 focus:outline-none"
                >
                  <option value="Senegal">🇸🇳 Senegal</option>
                  <option value="Nigeria">🇳🇬 Nigeria</option>
                  <option value="Ghana">🇬🇭 Ghana</option>
                  <option value="Kenya">🇰🇪 Kenya</option>
                  <option value="Other">🌍 Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Mobile / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+221 77 000 0000"
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-medium focus:border-forest-800 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Cooperative or Guild Name</label>
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your guild, market stall, or group size..."
                className="w-full p-4 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-medium focus:border-forest-800 focus:outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-forest-800 hover:bg-forest-900 active:scale-95 text-lime-neon font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Request Guild Onboarding</span>
            </button>

            {submitted && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you! A regional Stellar node ambassador will reach out on WhatsApp.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
