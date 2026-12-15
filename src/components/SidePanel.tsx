'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Coffee,
  Cpu,
  Glasses,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { getUpgradeCost } from '@/data/upgrades';
import type { ComputedRates } from '@/hooks/useMeetingGame';
import type { ChatMessage, UpgradeItem } from '@/types/meeting';

interface SidePanelProps {
  clout: number;
  upgrades: UpgradeItem[];
  chatLog: ChatMessage[];
  rates: ComputedRates;
  affordableUpgradesCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onBuyUpgrade: (id: string) => void;
}

function UpgradeIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'coffee':
      return <Coffee className="h-4 w-4 text-amber-300" />;
    case 'video':
      return <Video className="h-4 w-4 text-emerald-300" />;
    case 'glasses':
      return <Glasses className="h-4 w-4 text-sky-300" />;
    case 'bot':
      return <Bot className="h-4 w-4 text-indigo-300" />;
    case 'cpu':
      return <Cpu className="h-4 w-4 text-purple-300" />;
    default:
      return <Sparkles className="h-4 w-4 text-[#8ab4f8]" />;
  }
}

export function SidePanel({
  clout,
  upgrades,
  chatLog,
  rates,
  affordableUpgradesCount,
  isOpenMobile,
  onCloseMobile,
  onBuyUpgrade,
}: SidePanelProps) {
  const [activeTab, setActiveTab] = useState<'shop' | 'chat'>('shop');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatLog.length, activeTab]);

  const panelContent = (
    <div className="flex h-full flex-col bg-[#191b21]/95 border-l border-white/[0.07] backdrop-blur-xl">
      {/* Tab Header */}
      <div className="flex items-center justify-between border-b border-[#3c4043] px-3 pt-2.5">
        <div className="flex flex-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('shop')}
            className={`relative flex min-h-11 flex-1 items-center justify-center gap-1.5 pb-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'shop'
                ? 'text-[#8ab4f8] border-b-2 border-[#8ab4f8]'
                : 'text-[#9aa0a6] hover:text-[#e8eaed]'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Toko Upgrade</span>
            {affordableUpgradesCount > 0 && (
              <span className="rounded-full bg-emerald-500 px-1.5 py-0.2 text-[10px] font-bold text-slate-950">
                {affordableUpgradesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`relative flex min-h-11 flex-1 items-center justify-center gap-1.5 pb-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'chat'
                ? 'text-[#8ab4f8] border-b-2 border-[#8ab4f8]'
                : 'text-[#9aa0a6] hover:text-[#e8eaed]'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Chat Rapat</span>
            <span className="rounded-full bg-[#3c4043] px-1.5 py-0.2 text-[10px] font-mono text-[#bdc1c6]">
              {chatLog.length}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="mb-1 ml-2 flex h-11 w-11 items-center justify-center rounded-full text-[#9aa0a6] hover:bg-[#3c4043] hover:text-white lg:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8ab4f8]"
          aria-label="Tutup panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tab Body */}
      {activeTab === 'shop' ? (
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {/* Passive Summary Banner */}
          <div className="rounded-xl bg-[#202124] border border-[#3c4043] p-2.5 text-[11px] text-[#bdc1c6] flex flex-wrap items-center justify-between gap-2">
            <span>
              Pasif:{' '}
              <strong className="text-[#8ab4f8]">
                +{Math.round(rates.cloutPerSec * 10) / 10} Poin/dtk
              </strong>
            </span>
            <span>
              Ketahanan Sanity:{' '}
              <strong className="text-emerald-300">
                {Math.round((1 - rates.decayMultiplier) * 100)}%
              </strong>
            </span>
          </div>

          {upgrades.map((u) => {
            const cost = getUpgradeCost(u);
            const canAfford = clout >= cost;

            return (
              <div
                key={u.id}
                className={`rounded-2xl border p-3.5 transition-all ${
                  canAfford
                    ? 'bg-gradient-to-br from-white/[0.07] to-white/[0.03] border-[#8ab4f8]/45 shadow-[0_0_18px_rgba(138,180,248,0.12)] hover:border-[#8ab4f8]/80'
                    : 'bg-white/[0.03] border-white/[0.07] opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#202124] border border-[#3c4043]">
                      <UpgradeIcon icon={u.icon} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white leading-tight">
                        {u.name}
                      </h3>
                      <span className="text-[10px] font-mono text-[#9aa0a6]">
                        Dimiliki: {u.count}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBuyUpgrade(u.id)}
                    disabled={!canAfford}
                    className={`flex min-h-11 shrink-0 items-center rounded-xl px-3 py-1.5 text-xs font-bold font-mono transition-all ${
                      canAfford
                        ? 'bg-gradient-to-r from-[#8ab4f8] to-violet-400 text-[#14151a] shadow-[0_6px_18px_rgba(138,180,248,0.35)] hover:brightness-110 active:scale-95 cursor-pointer'
                        : 'bg-[#3c4043] text-[#9aa0a6] cursor-not-allowed'
                    }`}
                  >
                    {cost.toLocaleString('id-ID')} Poin
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#bdc1c6]">
                  {u.description}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {chatLog.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl px-3 py-2 text-xs ${
                msg.isSystem
                  ? 'bg-[#202124] border border-[#3c4043] text-[#9aa0a6] italic'
                  : msg.isSelf
                    ? 'bg-[#8ab4f8]/15 border border-[#8ab4f8]/35 text-[#e8eaed]'
                    : 'bg-[#3c4043]/70 text-[#e8eaed]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span
                  className={`font-semibold text-[11px] ${
                    msg.isSelf
                      ? 'text-[#8ab4f8]'
                      : msg.isSystem
                        ? 'text-amber-300'
                        : 'text-emerald-300'
                  }`}
                >
                  {msg.sender}
                </span>
                <span className="font-mono text-[10px] text-[#9aa0a6]">
                  {msg.time}
                </span>
              </div>
              <p className="leading-snug">{msg.text}</p>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent right sidebar */}
      <aside className="hidden lg:block w-80 xl:w-96 shrink-0 h-full overflow-hidden">
        {panelContent}
      </aside>

      {/* Mobile/Tablet drawer overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/60 backdrop-blur-xs lg:hidden">
          <div className="w-80 max-w-[90vw] h-full shadow-2xl">
            {panelContent}
          </div>
        </div>
      )}
    </>
  );
}
