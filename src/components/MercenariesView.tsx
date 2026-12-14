import React, { useMemo, useState } from 'react';
import {
  Check,
  Coins,
  Crosshair,
  Flame,
  Lock,
  MapPin,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import { ComputedStats, ContractSealId, GameState } from '../types/game';
import {
  CONTRACT_SEALS,
  MERCENARIES,
  MercenaryDef,
  isMercenaryRevealed,
  isSealUnlocked,
  syncActiveMercenaries,
} from '../data/mercenaryData';
import { formatCompact } from '../utils/format';
import { MercenaryLogo, MercenarySprite } from './MercenaryLogo';
import { ResourceSprite } from './ResourceArt';

interface MercenariesViewProps {
  state: GameState;
  stats: ComputedStats;
  onHuntMercenary: (merc: MercenaryDef) => void;
  onTrackOnMap: (mercId: string) => void;
  onPayOffBounty: () => void;
  onProvokeBounty: () => void;
}

const HELMET_NUMS = [1, 2, 3, 4, 5];

export const MercenariesView: React.FC<MercenariesViewProps> = ({
  state,
  stats,
  onHuntMercenary,
  onTrackOnMap,
  onPayOffBounty,
  onProvokeBounty,
}) => {
  const [selectedSeal, setSelectedSeal] = useState<ContractSealId>('copper_1');
  const [selectedMercId, setSelectedMercId] = useState<string>(MERCENARIES[0].id);

  const heat = Math.max(1, Math.min(5, Math.round(state.bountyHeat ?? 1)));
  const activeList = useMemo(() => syncActiveMercenaries(state), [state]);
  const defeatedIds = state.defeatedMercenaries ?? [];
  const sealMeta = CONTRACT_SEALS.find((s) => s.id === selectedSeal) ?? CONTRACT_SEALS[0];
  const sealMercs = useMemo(
    () => MERCENARIES.filter((m) => m.sealId === selectedSeal),
    [selectedSeal]
  );

  const selectedMerc =
    MERCENARIES.find((m) => m.id === selectedMercId) ?? sealMercs[0];
  const isSelDiscovered = isMercenaryRevealed(selectedMerc, state);
  const isSelDefeated = defeatedIds.includes(selectedMerc.id);
  const isSelActive = activeList.some((a) => a.id === selectedMerc.id);
  const selTracker = activeList.find((a) => a.id === selectedMerc.id);

  const payoffCost = Math.max(0, (heat - 1) * 90);

  return (
    <div className="flex flex-col gap-3 pb-4">
      {/* Compact Header & Bounty Heat */}
      <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel px-4 py-3 text-white flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 flex-wrap">
          <h2 className="text-sm sm:text-base font-extrabold font-pixel text-amber-300">
            Mercenaries
          </h2>
          <div className="flex items-center gap-1">
            {HELMET_NUMS.map((lv) => (
              <ShieldAlert
                key={lv}
                className={`w-4 h-4 ${lv <= heat ? 'text-rose-400' : 'text-slate-700'}`}
              />
            ))}
            <span className="ml-1 text-[11px] font-mono-num font-extrabold text-rose-300">
              {activeList.length}/5
            </span>
          </div>
          {heat < 5 && (
            <button
              type="button"
              onClick={onProvokeBounty}
              className="pixel-btn px-2 py-1 rounded-lg bg-rose-950/90 hover:bg-rose-900 border border-rose-500/60 text-rose-200 text-[10px] font-extrabold flex items-center gap-1 whitespace-nowrap"
            >
              <Flame className="w-3 h-3" />
              <span>+1</span>
            </button>
          )}
          {heat > 1 && (
            <button
              type="button"
              disabled={state.gold < payoffCost}
              onClick={onPayOffBounty}
              className="pixel-btn px-2 py-1 rounded-lg bg-[#182032] hover:bg-[#24304B] border border-amber-500/50 text-amber-200 text-[10px] font-extrabold flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
            >
              <Coins className="w-3 h-3 text-amber-300" />
              <span>Clear ({payoffCost}G)</span>
            </button>
          )}
        </div>

        {/* Active Map Logos */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {activeList.map((tracker) => {
            const m = MERCENARIES.find((item) => item.id === tracker.id);
            if (!m) return null;
            const isDisc = isMercenaryRevealed(m, state);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedSeal(m.sealId);
                  setSelectedMercId(m.id);
                }}
                title={isDisc ? m.name : '? Hunter'}
                className={`px-2 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1 transition-colors ${
                  selectedMerc.id === m.id
                    ? 'bg-[#1D2538] border-rose-400 text-white'
                    : 'bg-[#141A26] border-slate-700 text-slate-300 hover:border-slate-500'
                }`}
              >
                <MercenaryLogo
                  sealId={m.sealId}
                  weaponStyle={m.weaponStyle}
                  crestPrimary={m.crestPrimary}
                  crestAccent={m.crestAccent}
                  discovered={isDisc}
                  isHunting={tracker.mode === 'hunting'}
                  size={16}
                />
                <span>{isDisc ? m.name.split(' ')[0] : '?'}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contract Seal Selector (Copper I–III) */}
      <div className="grid grid-cols-3 gap-2">
        {CONTRACT_SEALS.map((seal) => {
          const unlocked = isSealUnlocked(seal.id, state);
          const sealCount = MERCENARIES.filter((m) => m.sealId === seal.id).length;
          const sealCleared = MERCENARIES.filter(
            (m) => m.sealId === seal.id && defeatedIds.includes(m.id)
          ).length;
          const isSelected = selectedSeal === seal.id;
          return (
            <button
              key={seal.id}
              type="button"
              onClick={() => {
                setSelectedSeal(seal.id);
                const firstInSeal = MERCENARIES.find((m) => m.sealId === seal.id);
                if (firstInSeal) setSelectedMercId(firstInSeal.id);
              }}
              className={`px-3 py-2 rounded-xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
                isSelected
                  ? 'bg-[#211A14] border-amber-400 text-white'
                  : 'bg-[#151A25] border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="min-w-0">
                <div
                  className="text-xs font-extrabold font-pixel truncate"
                  style={{ color: seal.accentHex }}
                >
                  {seal.label}
                </div>
                <div className="text-[10px] font-mono-num text-slate-400">
                  {sealCleared}/{sealCount}
                </div>
              </div>
              {!unlocked && <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* 5 Human Mercenary Sprites */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {sealMercs.map((merc) => {
          const isDisc = isMercenaryRevealed(merc, state);
          const isDefeated = defeatedIds.includes(merc.id);
          const tracker = activeList.find((a) => a.id === merc.id);
          const isSelected = selectedMerc.id === merc.id;

          return (
            <button
              key={merc.id}
              type="button"
              onClick={() => setSelectedMercId(merc.id)}
              className={`relative rounded-2xl border-2 p-2.5 flex flex-col items-center justify-between gap-2 transition-all pixel-panel ${
                isSelected
                  ? 'bg-[#1E2638] border-amber-400 scale-[1.02]'
                  : isDefeated
                  ? 'bg-[#111918] border-emerald-700/60 opacity-80'
                  : tracker
                  ? 'bg-[#20141C] border-rose-500/70 hover:border-rose-400'
                  : 'bg-[#141923] border-[#0B0E14] hover:border-slate-600'
              }`}
            >
              {/* Top Corner Status Dot */}
              <div className="w-full flex items-center justify-between text-[10px] font-mono-num">
                <span className="text-slate-500 font-bold">#{merc.rankOrder}</span>
                {isDefeated ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={3} />
                ) : tracker ? (
                  <Crosshair className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <span className="w-2 h-2" />
                )}
              </div>

              {/* Human Sprite (? silhouette until revealed, then actual human sprite) */}
              <div className="py-1 flex items-center justify-center">
                <MercenarySprite
                  merc={merc}
                  discovered={isDisc}
                  isHunting={tracker?.mode === 'hunting'}
                  defeated={isDefeated}
                  size={88}
                />
              </div>

              {/* Minimal Label */}
              <div className="w-full text-center">
                <div className="text-xs font-extrabold font-pixel text-white truncate">
                  {isDisc ? merc.name.split(' ')[0] : '?'}
                </div>
                <div
                  className={`text-[10px] font-mono-num font-bold mt-0.5 ${
                    stats.combatPower >= merc.recommendedCp * 0.85
                      ? 'text-emerald-300'
                      : 'text-amber-300'
                  }`}
                >
                  {formatCompact(merc.recommendedCp)} CP
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Minimal Selected Mercenary Bar */}
      <div className="rounded-2xl bg-[#161C28] border-2 border-[#0B0E14] pixel-panel px-4 py-3 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-16 h-16 rounded-xl bg-[#0B0E14] border border-slate-700 flex items-center justify-center shrink-0">
            <MercenarySprite
              merc={selectedMerc}
              discovered={isSelDiscovered}
              isHunting={selTracker?.mode === 'hunting'}
              defeated={isSelDefeated}
              size={58}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-extrabold font-pixel text-white">
                {isSelDiscovered ? selectedMerc.name : '???'}
              </span>
              <span className="text-[11px] font-bold" style={{ color: sealMeta.accentHex }}>
                {isSelDiscovered ? selectedMerc.title : sealMeta.label}
              </span>
              <span className="text-[11px] font-mono-num text-amber-300 font-bold">
                · {formatCompact(selectedMerc.recommendedCp)} CP
              </span>
            </div>

            <div className="text-[11px] text-slate-300 truncate mt-0.5">
              {isSelDiscovered
                ? `${selectedMerc.element} · ${selectedMerc.weakness}`
                : selectedMerc.clueHint}
            </div>

            <div className="flex items-center gap-3 mt-1 text-[11px] font-mono-num">
              <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                <ResourceSprite kind="gold" size={13} />
                {selectedMerc.rewardGold}
              </span>
              <span className="inline-flex items-center gap-1 text-orange-300 font-bold">
                <ResourceSprite kind="starShards" size={13} />
                {selectedMerc.rewardShards}
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                <ResourceSprite kind="skillEssence" size={13} />
                {selectedMerc.rewardEssence}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {isSelDiscovered && (
            <button
              type="button"
              onClick={() => onTrackOnMap(selectedMerc.id)}
              className="pixel-btn px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Show on Map</span>
            </button>
          )}

          <button
            type="button"
            disabled={!isSealUnlocked(selectedMerc.sealId, state) || (!isSelDiscovered && !isSelActive)}
            onClick={() => onHuntMercenary(selectedMerc)}
            className="pixel-btn px-4 py-2 rounded-xl bg-[#B9D86A] hover:brightness-105 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold flex items-center gap-1.5 disabled:opacity-35 whitespace-nowrap"
          >
            <Swords className="w-3.5 h-3.5" />
            <span>{isSelDefeated ? 'Rematch' : 'Hunt'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
