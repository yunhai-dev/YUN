"use client";

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BackgroundDisplayMode, PlayerFpsCap, PlayerPrefs, PlayerRenderScale } from '../hooks/usePlayerPrefs';
import { BACKGROUND_TYPE_OPTIONS } from '../folia/backgrounds/definition';
import { CROSSFADE_MAX_SEC, CROSSFADE_MIN_SEC } from '../playback/crossfade';
import type { VisualizerMode } from '../visualizers/types';

interface PlayerSettingsPanelProps {
    prefs: PlayerPrefs;
    mode: VisualizerMode;
    onChange: (patch: Partial<PlayerPrefs>) => void;
    onModeChange: (mode: VisualizerMode) => void;
    onClose: () => void;
}

const STYLE_OPTIONS: Array<{id: VisualizerMode; label: string}> = [
    {id: 'sonnet', label: '商籁'},
    {id: 'diorama', label: '镜台'},
    {id: 'tilt', label: '倾诉'},
    {id: 'monet', label: '莫奈'},
    {id: 'tempera', label: '凝彩'},
    {id: 'partita', label: '云阶'},
    {id: 'cadenza', label: 'Mindscape'},
    {id: 'cappella', label: 'Cappella'},
    {id: 'claddagh', label: 'Claddagh'},
    {id: 'classic', label: 'Luminous'},
    {id: 'nebbia', label: '雾笺'},
    {id: 'fume', label: '浮名'},
    {id: 'hanabi', label: '花火'},
    {id: 'lumiere', label: '绘光'},
    {id: 'machi', label: '町景'},
    {id: 'still', label: '静止'},
    {id: 'pendolo', label: '时计'},
    {id: 'metaphor', label: '隐喻'},
];

const BACKGROUND_OPTIONS: Array<{id: BackgroundDisplayMode; label: string}> = [
    {id: 'both', label: '网格 + 颗粒'},
    {id: 'mesh', label: '仅网格'},
    {id: 'dithering', label: '仅颗粒'},
];

const RENDER_SCALE_OPTIONS: Array<{value: PlayerRenderScale; label: string}> = [
    {value: 0.5, label: '节能 0.5×'},
    {value: 0.75, label: '标准 0.75×'},
    {value: 1, label: '高清 1×'},
];

const FPS_CAP_OPTIONS: Array<{value: PlayerFpsCap; label: string}> = [
    {value: 0, label: '不限'},
    {value: 60, label: '60 fps'},
    {value: 30, label: '30 fps'},
];

const optionGrid = 'grid grid-cols-3 gap-0.5 rounded-lg border border-white/10 bg-white/5 p-0.5';
const focusOutline = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300';

const OptionButton = ({selected, onClick, children}: {
    selected: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) => (
    <button
        type="button"
        aria-pressed={selected}
        onClick={onClick}
        className={cn(
            'min-h-7 rounded-md px-1 text-xs text-white/65 transition-colors hover:bg-white/8 hover:text-white',
            'aria-pressed:bg-violet-300/15 aria-pressed:text-violet-100 aria-pressed:ring-1 aria-pressed:ring-violet-300/25 aria-pressed:ring-inset',
            focusOutline,
        )}
    >
        {children}
    </button>
);

const SettingRow = ({label, description, children}: {
    label: string;
    description: string;
    children: React.ReactNode;
}) => (
    <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
            <p className="text-[13px] leading-4 font-medium text-white/90">{label}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-white/55">{description}</p>
        </div>
        {children}
    </div>
);

const Toggle = ({active, label, onToggle}: {active: boolean; label: string; onToggle: () => void}) => (
    <button
        type="button"
        role="switch"
        aria-checked={active}
        aria-label={label}
        onClick={onToggle}
        className={cn('group relative inline-flex h-7 w-10 shrink-0 items-center rounded-full', focusOutline)}
    >
        <span className="absolute inset-x-0 h-5 rounded-full border border-white/15 bg-white/10 transition-colors group-aria-checked:border-violet-300/65 group-aria-checked:bg-violet-300/45"/>
        <span
            className="absolute left-1 size-3 rounded-full bg-white/65 shadow-sm transition-[translate,background-color] group-aria-checked:translate-x-5 group-aria-checked:bg-white motion-reduce:transition-none"
        />
    </button>
);

const SettingsSection = ({title, children}: {title: string; children: React.ReactNode}) => (
    <section className="grid gap-1.5 border-t border-white/10 pt-2.5">
        <h3 className="text-[11px] leading-4 font-semibold tracking-wider text-white/55">{title}</h3>
        {children}
    </section>
);

/**
 * The player page's settings sheet: the subset of Folia's settings this player actually honours —
 * lyric style, backdrop composition/motion, the bottom subtitle and the chrome auto-hide.
 */
export const PlayerSettingsPanel = ({prefs, mode, onChange, onModeChange, onClose}: PlayerSettingsPanelProps) => {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-30" onClick={onClose} role="presentation">
            <div className="absolute inset-0 bg-black/30"/>
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="播放器设置"
                className="absolute inset-y-3 right-3 w-[min(20rem,calc(100vw-1.5rem))] space-y-2.5 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-zinc-950/90 px-3 py-2.5 shadow-xl backdrop-blur-2xl md:inset-y-4 md:right-4"
                onClick={event => event.stopPropagation()}
            >
                <header className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-white">播放器设置</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className={cn('grid size-7 place-items-center rounded-md text-white/65 transition-colors hover:bg-white/10 hover:text-white', focusOutline)}
                        title="关闭"
                        aria-label="关闭设置"
                    >
                        <X size={16}/>
                    </button>
                </header>

                <SettingsSection title="歌词样式">
                    <div className={optionGrid}>
                        {STYLE_OPTIONS.map(item => (
                            <OptionButton key={item.id} selected={mode === item.id} onClick={() => onModeChange(item.id)}>
                                {item.label}
                            </OptionButton>
                        ))}
                    </div>
                </SettingsSection>

                <SettingsSection title="背景">
                    <div className={optionGrid}>
                        {BACKGROUND_TYPE_OPTIONS.map(item => (
                            <OptionButton key={item.type} selected={prefs.backgroundType === item.type} onClick={() => onChange({backgroundType: item.type})}>
                                {item.label}
                            </OptionButton>
                        ))}
                    </div>
                    {prefs.backgroundType === 'latent' && (
                        <div className="grid gap-1">
                            <p className="text-[11px] leading-4 text-white/55">隐现图层</p>
                            <div className={optionGrid}>
                                {BACKGROUND_OPTIONS.map(item => (
                                    <OptionButton key={item.id} selected={prefs.backgroundMode === item.id} onClick={() => onChange({backgroundMode: item.id})}>
                                        {item.label}
                                    </OptionButton>
                                ))}
                            </div>
                        </div>
                    )}
                    {prefs.backgroundType === 'url' && (
                        <div className="grid gap-1">
                            <input
                                type="url"
                                value={prefs.urlBackgroundUrl}
                                onChange={event => onChange({urlBackgroundUrl: event.target.value})}
                                placeholder="https://example.com/"
                                aria-label="嵌入网址"
                                className={cn('w-full rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-white/90 placeholder:text-white/40', focusOutline)}
                            />
                            <p className="text-[11px] leading-4 text-white/55">只支持 http(s) 页面，且站点需允许 iframe 嵌入。</p>
                        </div>
                    )}
                    <SettingRow label="背景动效" description="关闭后当前背景保持静止">
                        <Toggle
                            active={prefs.backgroundMotion}
                            label="背景动效"
                            onToggle={() => onChange({backgroundMotion: !prefs.backgroundMotion})}
                        />
                    </SettingRow>
                </SettingsSection>

                <SettingsSection title="性能与画质">
                    <div className="grid gap-1">
                        <p className="text-[11px] leading-4 text-white/55">特效渲染分辨率（调低可显著降低 GPU 占用）</p>
                        <div className={optionGrid}>
                            {RENDER_SCALE_OPTIONS.map(item => (
                                <OptionButton key={item.value} selected={prefs.renderScale === item.value} onClick={() => onChange({renderScale: item.value})}>
                                    {item.label}
                                </OptionButton>
                            ))}
                        </div>
                    </div>
                    <div className="grid gap-1">
                        <p className="text-[11px] leading-4 text-white/55">特效帧率上限（限帧可降低高刷屏上的 GPU 占用）</p>
                        <div className={optionGrid}>
                            {FPS_CAP_OPTIONS.map(item => (
                                <OptionButton key={item.value} selected={prefs.fpsCap === item.value} onClick={() => onChange({fpsCap: item.value})}>
                                    {item.label}
                                </OptionButton>
                            ))}
                        </div>
                    </div>
                </SettingsSection>

                <SettingsSection title="歌词">
                    <SettingRow label="底部字幕" description="在播放器上方显示当前歌词行">
                        <Toggle
                            active={prefs.subtitle}
                            label="底部字幕"
                            onToggle={() => onChange({subtitle: !prefs.subtitle})}
                        />
                    </SettingRow>
                </SettingsSection>

                <SettingsSection title="播放">
                    <SettingRow label="智能过渡" description="自动连播时，在歌曲末尾与下一首交叉淡化">
                        <Toggle
                            active={prefs.smartTransition}
                            label="智能过渡"
                            onToggle={() => onChange({smartTransition: !prefs.smartTransition})}
                        />
                    </SettingRow>
                    <div className={cn('grid gap-0.5', !prefs.smartTransition && 'opacity-50')}>
                        <div className="flex items-center justify-between gap-2 text-[11px] leading-4">
                            <span className="text-white/55">过渡时长</span>
                            <span className="tabular-nums text-white/75">{prefs.crossfadeSeconds} 秒</span>
                        </div>
                        <input
                            type="range"
                            min={CROSSFADE_MIN_SEC}
                            max={CROSSFADE_MAX_SEC}
                            step={1}
                            value={prefs.crossfadeSeconds}
                            disabled={!prefs.smartTransition}
                            onChange={event => onChange({crossfadeSeconds: Number(event.target.value)})}
                            aria-label="过渡时长"
                            className={cn(
                                'h-6 w-full cursor-pointer appearance-none rounded-md bg-transparent disabled:cursor-not-allowed',
                                '[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-white/20',
                                '[&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-300',
                                '[&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-white/20',
                                '[&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-violet-300',
                                focusOutline,
                            )}
                        />
                    </div>
                </SettingsSection>

                <SettingsSection title="控件">
                    <SettingRow label="空闲自动隐藏" description="指针静止 3 秒后隐藏控件与光标">
                        <Toggle
                            active={prefs.autoHideChrome}
                            label="空闲自动隐藏"
                            onToggle={() => onChange({autoHideChrome: !prefs.autoHideChrome})}
                        />
                    </SettingRow>
                </SettingsSection>
            </aside>
        </div>
    );
};

export default PlayerSettingsPanel;
