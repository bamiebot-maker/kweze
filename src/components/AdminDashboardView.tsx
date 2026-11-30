import React, { useState } from 'react';
import {
  ShieldCheck,
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Lock,
  Users,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Radio,
  Sliders,
  DollarSign,
  Eye,
  Bell,
  Clock,
} from 'lucide-react';
import { KWEZE_SOROBAN_CONTRACT_ID, KWEZE_STELLAR_EXPLORER_URL } from '../services/stellar';

interface AdminDashboardViewProps {
  onBackToApp: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onBackToApp }) => {
  const [circuitBreakerActive, setCircuitBreakerActive] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'circles' | 'anchors' | 'watchdogs'>('overview');
  const [auditTriggered, setAuditTriggered] = useState(false);

  const stats = {
    tvlUsdc: 1425800,
    tvlCfa: 869738000,
    activeCircles: 142,
    totalMembers: 1420,
    settlementRate: '99.8%',
    avgFinality: '3.8s',
    defaultRiskScore: '0.2%',
    activeAnchors: 4,
  };

  const circles = [
    {
      id: 'c-1',
      name: 'Marché Sandaga Fabric Guild',
      country: '🇸🇳 Senegal',
      pot: '500,000 CFA',
      usdc: '$819.67 USDC',
      round: 'Round 4 of 10',
      membersPaid: 10,
      totalMembers: 10,
      status: 'Healthy',
      garant: 'Mama Aissatou (Co-signed)',
    },
    {
      id: 'c-2',
      name: 'Balogun Wholesale Electronics Ajo',
      country: '🇳🇬 Nigeria',
      pot: '₦1,500,000 NGN',
      usdc: '$993.38 USDC',
      round: 'Round 7 of 10',
      membersPaid: 9,
      totalMembers: 10,
      status: 'Grace Period (18h left)',
      garant: 'Babatunde Adeleke',
    },
    {
      id: 'c-3',
      name: 'Kejetia Market Queens Susu',
      country: '🇬🇭 Ghana',
      pot: '10,000 GHS',
      usdc: '$675.68 USDC',
      round: 'Round 2 of 10',
      membersPaid: 10,
      totalMembers: 10,
      status: 'Healthy (70/30 Retained)',
      garant: 'Akosua Mensah',
    },
    {
      id: 'c-4',
      name: 'Gikomba Wholesalers Chama',
      country: '🇰🇪 Kenya',
      pot: '120,000 KES',
      usdc: '$930.23 USDC',
      round: 'Round 5 of 12',
      membersPaid: 12,
      totalMembers: 12,
      status: 'Healthy',
      garant: 'Jane Muthoni',
    },
  ];

  const liveEvents = [
    {
      time: '14:52:10 UTC',
      type: 'CONTRIBUTE',
      circle: 'Marché Sandaga',
      detail: '0x8f2a... paid 81.96 USDC via Wave',
      tx: '0x4a12...8e',
    },
    {
      time: '14:50:04 UTC',
      type: 'DISBURSE',
      circle: 'Kejetia Queens',
      detail: 'Round 2 Pot ($675.68) disbursed (70% Wave + 30% Escrow)',
      tx: '0x9b31...4f',
    },
    {
      time: '14:48:22 UTC',
      type: 'GARANT_COSIGN',
      circle: 'Balogun Tech Ajo',
      detail: 'Guarantor 0x1b4c co-signed Round 2 early payout',
      tx: '0x2c77...11',
    },
    {
      time: '14:41:15 UTC',
      type: 'BOND_LOCK',
      circle: 'Thiès Leather Guild',
      detail: '50,000 CFA security bond locked in Soroban escrow',
      tx: '0x6e90...cc',
    },
  ];

  const handleTriggerAudit = () => {
    setAuditTriggered(true);
    setTimeout(() => setAuditTriggered(false), 3000);
  };

  return (
    <div className="w-full min-h-screen bg-[#07130F] text-white p-4 sm:p-8 lg:p-12 font-sans select-none">
      {/* Top Header Bar */}
      <div className="max-w-[1560px] mx-auto flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-white/10 gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-2xl font-black tracking-tight text-white flex items-center">
              <span>KWEZE</span>
              <span className="w-2 h-2 rounded-full bg-[#D6F830] ml-1"></span>
            </span>
            <span className="px-3 py-0.5 rounded-full bg-[#D6F830]/20 text-[#D6F830] text-xs font-black border border-[#D6F830]/30">
              TIER-5 ADMIN CONSOLE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 font-medium">
            Soroban On-Chain Telemetry, Guild Surveillance &amp; Anchor Risk Management
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href={KWEZE_STELLAR_EXPLORER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 border border-white/15 flex items-center space-x-1.5 transition-all"
          >
            <span>Stellar Expert</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onBackToApp}
            className="h-10 px-5 rounded-xl bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
          >
            Back to App
          </button>
        </div>
      </div>

      <div className="max-w-[1560px] mx-auto pt-8 space-y-8">
        {/* Real-time Status Banner */}
        <div className="flex flex-wrap items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 gap-3">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-bold text-white">Stellar Testnet / Soroban Protocol 21</span>
            <span className="text-gray-500">•</span>
            <span>Ledger #54,892,100</span>
            <span className="text-gray-500">•</span>
            <span>Base Fee: 0.00001 XLM</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-mono text-gray-400">Contract:</span>
            <span className="font-mono text-[#D6F830] bg-black/40 px-2 py-0.5 rounded">
              {KWEZE_SOROBAN_CONTRACT_ID.slice(0, 14)}...{KWEZE_SOROBAN_CONTRACT_ID.slice(-6)}
            </span>
          </div>
        </div>

        {/* 4 Flagship Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Total Value Locked (TVL)
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
              ${stats.tvlUsdc.toLocaleString()} USDC
            </h3>
            <span className="text-xs font-bold text-[#D6F830]">
              ≈ {stats.tvlCfa.toLocaleString()} CFA
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Active Community Circles
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
              {stats.activeCircles} Pools
            </h3>
            <span className="text-xs font-medium text-gray-300">
              {stats.totalMembers.toLocaleString()} Verified Merchants
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              On-Time Settlement Rate
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight mb-1">
              {stats.settlementRate}
            </h3>
            <span className="text-xs font-medium text-gray-300">
              Avg Finality: {stats.avgFinality}
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Default Risk Index
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#D6F830] tracking-tight mb-1">
              {stats.defaultRiskScore} (Low)
            </h3>
            <span className="text-xs font-medium text-emerald-300">
              0 Slashed Bonds MTD
            </span>
          </div>
        </div>

        {/* Tab Controls & Emergency Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-white/10 gap-4">
          <div className="flex items-center space-x-2">
            {[
              { id: 'overview' as const, label: 'Live Operations' },
              { id: 'circles' as const, label: 'Active Guilds (142)' },
              { id: 'anchors' as const, label: 'Anchor Status (4)' },
              { id: 'watchdogs' as const, label: 'Risk Watchdogs' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedTab === tab.id
                    ? 'bg-[#D6F830] text-[#0C231E] shadow-sm'
                    : 'text-gray-400 hover:text-white bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleTriggerAudit}
              className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 border border-white/15 flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${auditTriggered ? 'animate-spin text-[#D6F830]' : ''}`} />
              <span>{auditTriggered ? 'Indexing Contracts...' : 'Run Audit Scan'}</span>
            </button>

            <button
              onClick={() => setCircuitBreakerActive(!circuitBreakerActive)}
              className={`h-10 px-4 rounded-xl text-xs font-black uppercase tracking-wider border flex items-center space-x-1.5 transition-all cursor-pointer ${
                circuitBreakerActive
                  ? 'bg-red-500/20 text-red-400 border-red-500/40'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-red-400'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{circuitBreakerActive ? 'CIRCUIT BREAKER ARMED' : 'Emergency Pause'}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Live Operations Stream & Anchor Status */}
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Streaming On-Chain Events */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-[#D6F830]" />
                  <h4 className="text-sm font-black uppercase tracking-wider text-white">
                    Streaming Soroban Contract Events
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-emerald-400">WebSocket Live</span>
              </div>

              <div className="space-y-3">
                {liveEvents.map((evt, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-mono text-gray-500 text-[10px]">{evt.time}</span>
                        <span
                          className={`font-black text-[10px] px-2 py-0.5 rounded-full ${
                            evt.type === 'CONTRIBUTE'
                              ? 'bg-blue-500/20 text-blue-400'
                              : evt.type === 'DISBURSE'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : evt.type === 'GARANT_COSIGN'
                              ? 'bg-purple-500/20 text-purple-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {evt.type}
                        </span>
                        <span className="font-bold text-gray-200">{evt.circle}</span>
                      </div>
                      <p className="text-gray-300 text-xs">{evt.detail}</p>
                    </div>

                    <div className="text-right font-mono text-[11px] text-[#D6F830]">
                      {evt.tx}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Anchor Health Rails */}
            <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Radio className="w-4 h-4 text-[#D6F830]" />
                  <h4 className="text-sm font-black uppercase tracking-wider text-white">
                    Stellar Anchor Rails
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-emerald-400">4/4 Operational</span>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  { name: 'Wave Mobile Money', region: 'Senegal / Côte d’Ivoire', anchor: 'Yellow Card', uptime: '99.9%', latency: '3.2s' },
                  { name: 'Orange Money USSD', region: 'West Africa (UEMOA)', anchor: 'Yellow Card', uptime: '99.8%', latency: '4.1s' },
                  { name: 'OPay / Bank USSD', region: 'Nigeria (NGN Rails)', anchor: 'Yellow Card', uptime: '99.7%', latency: '3.9s' },
                  { name: 'MoneyGram Retail Cash', region: '400k+ African Counters', anchor: 'MoneyGram Access', uptime: '100%', latency: 'Instant' },
                ].map((anchor, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-black/40 border border-white/5 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{anchor.name}</span>
                      <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        {anchor.uptime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>{anchor.region}</span>
                      <span className="font-mono text-gray-300">{anchor.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Active Guilds Directory */}
        {selectedTab === 'circles' && (
          <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h4 className="text-sm font-black uppercase tracking-wider text-white">
                Live Community Circles Managed on Soroban
              </h4>
              <span className="text-xs text-gray-400">Showing top 4 active guilds</span>
            </div>

            <div className="space-y-3">
              {circles.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm">{c.country.split(' ')[0]}</span>
                      <h5 className="font-bold text-white text-sm">{c.name}</h5>
                      <span className="text-gray-400 font-medium">({c.country.split(' ')[1]})</span>
                    </div>
                    <div className="text-gray-400 text-xs">
                      Pot: <span className="text-white font-bold">{c.pot}</span> ({c.usdc}) • {c.round}
                    </div>
                    <div className="text-[11px] text-purple-300 mt-1 font-semibold">
                      Guarantor: {c.garant}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-gray-400 block text-[10px]">Contributions:</span>
                      <span className="font-bold text-white">
                        {c.membersPaid} / {c.totalMembers} Paid
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                        c.status.includes('Grace')
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Risk Watchdogs */}
        {selectedTab === 'watchdogs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-3">
              <h4 className="text-sm font-black uppercase text-[#D6F830]">
                Grace Period &amp; Guarantor Pager
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                When a member is delayed past 24 hours, the watchdog automatically issues an SMS/WhatsApp reminder in their dialect and pings their designated Guarantor.
              </p>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                <span className="font-bold text-amber-300 block">Active Alert: Balogun Tech Ajo</span>
                <p className="text-gray-300 text-[11px]">
                  Member 0x3d... is 6 hours overdue. Guarantor Babatunde Adeleke was notified on WhatsApp.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-3">
              <h4 className="text-sm font-black uppercase text-emerald-400">
                Automated Bond Slashing Daemon
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                If the 48-hour hard deadline expires with zero payment, the slashing daemon invokes `slash_defaulter` on Soroban. The 1x bond is burnt and redistributed to honest members.
              </p>
              <div className="p-3 rounded-2xl bg-black/40 border border-white/5 text-xs text-gray-400">
                Daemon Status: <span className="text-emerald-400 font-bold">Armed &amp; Listening</span> • Next Ledger Epoch: 3.5s
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Anchors */}
        {selectedTab === 'anchors' && (
          <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-white">
              Institutional Pan-African Rails
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Kweze routes all local currency transactions non-custodially through verified Stellar Anchors.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="font-bold text-[#D6F830] block">Yellow Card (Pan-African Mobile Money)</span>
                <p className="text-gray-400 text-[11px]">
                  Supports Wave (Senegal, Côte d'Ivoire), Orange Money, OPay, and M-Pesa. Direct SEP-24 interactive deposit and withdrawal webviews.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="font-bold text-[#D6F830] block">MoneyGram Access (Physical Retail)</span>
                <p className="text-gray-400 text-[11px]">
                  Over 400,000 physical retail agent counters where unbanked merchants can hand over paper cash to receive Stellar USDC.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
