import React from 'react';
import { AvatarConfig } from '../types';
import { Sparkles, Check, RefreshCw } from 'lucide-react';

interface AvatarStudioProps {
  currentConfig: AvatarConfig;
  onUpdate: (newConfig: AvatarConfig) => void;
  unlockedList?: string[];
  isPremiumUser?: boolean;
  onOpenSubscribe?: () => void;
}

const SKIN_COLORS = [
  { value: '#FFD1A9', label: 'Warm Peach' },
  { value: '#E0A96D', label: 'Sun-kissed Honey' },
  { value: '#8D5524', label: 'Deep Cocoa' },
  { value: '#F1C27D', label: 'Classic Tan' },
  { value: '#FFDFC4', label: 'Fair Ivory' },
];

const HAIR_STYLES = [
  { value: 'curly', label: 'Curly Cloud' },
  { value: 'spiky', label: 'Cool Spikes' },
  { value: 'long', label: 'Flowing Waves' },
  { value: 'bob', label: 'Smart Bob' },
  { value: 'bald', label: 'Cool Space Dome' },
];

const HAIR_COLORS = [
  { value: '#1A1A1A', label: 'Midnight Black' },
  { value: '#4A3728', label: 'Chocolate Brown' },
  { value: '#D4AF37', label: 'Sparkly Yellow' },
  { value: '#C15C3D', label: 'Rusty Amber' },
  { value: '#9A7BFF', label: 'Magic Purple' },
];

const EYES_STYLES = [
  { value: 'happy', label: 'Happy Arcs' },
  { value: 'sparkle', label: 'Shiny Sparkle' },
  { value: 'focused', label: 'Focused Round' },
  { value: 'wise', label: 'Wise Star' },
];

const SHIRT_STYLES = [
  { value: 'stripes', label: 'Sailor Stripes' },
  { value: 'rocket', label: 'Rocket Explorer' },
  { value: 'heart', label: 'Love Heart' },
  { value: 'star', label: 'Super Star' },
  { value: 'plain', label: 'Bright Solid' },
];

const SHIRT_COLORS = [
  { value: '#EF4444', label: 'Dragon Red' },
  { value: '#3B82F6', label: 'Ocean Blue' },
  { value: '#10B981', label: 'Jungle Green' },
  { value: '#F59E0B', label: 'Sunshine Gold' },
  { value: '#EC4899', label: 'Cotton Candy' },
];

const ACCESSORIES = [
  { value: 'none', label: 'No Accessory', isUnconditional: true },
  { value: 'glasses', label: 'Explorer Glasses', isUnconditional: true },
  { value: 'crown', label: 'Little Crown', isUnconditional: true },
  { value: 'headphones', label: 'Symphony Headphones', isUnconditional: true },
  { value: 'bow', label: 'Cute Ribbon', isUnconditional: true },
  { value: 'cape', label: '🦸‍♂️ Superhero Cape', isUnconditional: false },
  { value: 'wings', label: '🧚‍♀️ Fairy Wings', isUnconditional: false },
  { value: 'antenna', label: '👽 Alien Antenna', isUnconditional: false },
  { value: 'catears', label: '🐱 Cat Ears', isUnconditional: false },
  // Premium Exclusive Items
  { value: 'halo', label: '😇 Cosmic Halo', isUnconditional: true, isPremium: true },
  { value: 'pirate', label: '🏴‍☠️ Pirate Eyepatch', isUnconditional: true, isPremium: true },
  { value: 'wizard', label: '🧙‍♂️ Wizard Hat', isUnconditional: true, isPremium: true },
];

const STYLE_OPTIONS = [
  { value: 'classic', label: 'Classic Cartoon' },
  { value: 'pixar', label: '3D Pixar Glow' },
  { value: 'anime', label: 'Sparkly Anime' },
  { value: 'superhero', label: 'Superhero Badge' },
  { value: 'explorer', label: 'Wild Explorer' },
  { value: 'space_adventurer', label: 'Cosmic Astronaut' },
  { value: 'princess_fantasy', label: 'Magic Princess' },
  { value: 'learning_buddy', label: 'Smart Scholar' },
];

// Reusable definitions and gradients helper
const renderDefsBlock = () => (
  <defs>
    <clipPath id="avatar-clip">
      <circle cx="50" cy="50" r="46" />
    </clipPath>
    
    <radialGradient id="pixar-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="60%" stopColor="#E0F2FE" />
      <stop offset="100%" stopColor="#38BDF8" />
    </radialGradient>
    
    <linearGradient id="anime-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FDF2F8" />
      <stop offset="50%" stopColor="#F472B6" />
      <stop offset="100%" stopColor="#818CF8" />
    </linearGradient>

    <linearGradient id="superhero-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="50%" stopColor="#EF4444" />
      <stop offset="100%" stopColor="#3B82F6" />
    </linearGradient>

    <radialGradient id="explorer-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#ECFDF5" />
      <stop offset="70%" stopColor="#10B981" />
      <stop offset="100%" stopColor="#047857" />
    </radialGradient>

    <linearGradient id="space-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#1E1B4B" />
      <stop offset="40%" stopColor="#311042" />
      <stop offset="100%" stopColor="#090514" />
    </linearGradient>

    <radialGradient id="fantasy-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FFF5F5" />
      <stop offset="60%" stopColor="#FBCFE8" />
      <stop offset="100%" stopColor="#DB2777" />
    </radialGradient>

    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#E2E8F0" strokeWidth="0.8"/>
    </pattern>
    <linearGradient id="learning-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#F0FFD4" />
      <stop offset="100%" stopColor="#A5F3FC" />
    </linearGradient>
  </defs>
);

const renderStyleBackground = (style?: string) => {
  switch (style) {
    case 'pixar':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#pixar-grad)" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="25" cy="25" r="4" fill="#FFFFFF" opacity="0.4" />
          <circle cx="75" cy="30" r="6" fill="#60A5FA" opacity="0.3" />
        </>
      );
    case 'anime':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#anime-grad)" stroke="#EC4899" strokeWidth="2.5" />
          <g stroke="#FFFFFF" strokeWidth="1" opacity="0.6">
            <line x1="50" y1="4" x2="50" y2="96" />
            <line x1="4" y1="50" x2="96" y2="50" />
            <line x1="17" y1="17" x2="83" y2="83" />
            <line x1="17" y1="83" x2="83" y2="17" />
          </g>
          <polygon points="25,20 27,23 30,23 28,25 29,28 25,26 21,28 22,25 20,23 23,23" fill="#FBBF24" />
          <polygon points="75,70 77,73 80,73 78,75 79,78 75,76 71,78 72,75 70,73 73,73" fill="#FBBF24" />
        </>
      );
    case 'superhero':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#superhero-grad)" stroke="#EF4444" strokeWidth="2.5" />
          <g opacity="0.15">
            <circle cx="20" cy="20" r="1.5" fill="#000" /><circle cx="30" cy="20" r="1.5" fill="#000" />
            <circle cx="40" cy="20" r="1.5" fill="#000" /><circle cx="20" cy="30" r="1.5" fill="#000" />
            <circle cx="80" cy="30" r="1.5" fill="#000" /><circle cx="80" cy="20" r="1.5" fill="#000" />
          </g>
          <path d="M 50 50 L 5 15 L 15 5 L 50 50 L 85 5 L 95 15 L 50 50 L 95 85 L 85 95 L 50 50 Z" fill="#FEE2E2" opacity="0.2" />
        </>
      );
    case 'explorer':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#explorer-grad)" stroke="#047857" strokeWidth="2.5" />
          <path d="M15 25 C12 28, 12 35, 18 32 C22 30, 20 22, 15 25 Z" fill="#34D399" opacity="0.4" />
          <path d="M85 20 C82 23, 82 30, 88 27 C92 25, 90 17, 85 20 Z" fill="#34D399" opacity="0.4" />
        </>
      );
    case 'space_adventurer':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#space-grad)" stroke="#818CF8" strokeWidth="2.5" />
          <ellipse cx="50" cy="50" rx="38" ry="12" fill="none" stroke="#818CF8" strokeWidth="1" strokeDasharray="4 4" transform="rotate(-15 50 50)" opacity="0.6" />
          <ellipse cx="50" cy="50" rx="42" ry="16" fill="none" stroke="#F472B6" strokeWidth="1" transform="rotate(15 50 50)" opacity="0.4" />
          <path d="M 20,30 Q 25,30 25,25 Q 25,30 30,30 Q 25,30 25,35 Q 25,30 20,30 Z" fill="#FFF" />
          <path d="M 75,25 Q 80,25 80,20 Q 80,25 85,25 Q 80,25 80,30 Q 80,25 75,25 Z" fill="#E879F9" />
          <path d="M 30,70 Q 32,70 32,68 Q 32,70 34,70 Q 32,70 32,72 Q 32,70 30,70 Z" fill="#67E8F9" />
        </>
      );
    case 'princess_fantasy':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#fantasy-grad)" stroke="#BE185D" strokeWidth="2.5" />
          <circle cx="23" cy="23" r="1.5" fill="#FCD34D" />
          <circle cx="77" cy="20" r="2" fill="#FCD34D" />
          <polygon points="25,30 26,32 28,32 26,33 27,35 25,34 23,35 24,33 22,32 24,32" fill="#FFF" />
          <polygon points="73,35 74,37 76,37 74,38 75,40 73,39 71,40 72,38 70,37 72,37" fill="#FFF" />
          <path d="M15,65 C20,60 30,60 35,65" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" fill="none" opacity="0.7" />
        </>
      );
    case 'learning_buddy':
      return (
        <>
          <circle cx="50" cy="50" r="46" fill="url(#learning-grad)" stroke="#0E7490" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="46" fill="url(#grid)" opacity="0.6" />
          <circle cx="28" cy="22" r="5" fill="none" stroke="#22D3EE" strokeWidth="1.5" opacity="0.5" />
          <path d="M 72 20 L 78 26 M 78 20 L 72 26" stroke="#F59E0B" strokeWidth="1.5" opacity="0.5" />
        </>
      );
    case 'classic':
    default:
      return (
        <circle cx="50" cy="50" r="46" fill="#F3E8FF" stroke="#DFD1F9" strokeWidth="2" />
      );
  }
};

const renderEyesSVG = (eyesStyle?: string) => {
  if (eyesStyle === 'sparkle') {
    return (
      <g fill="#222222">
        <circle cx="43" cy="45" r="3" />
        <circle cx="57" cy="45" r="3" />
        <circle cx="44" cy="44" r="1.1" fill="#FFFFFF" />
        <circle cx="58" cy="44" r="1.1" fill="#FFFFFF" />
        <circle cx="42" cy="46" r="0.6" fill="#FFFFFF" />
        <circle cx="56" cy="46" r="0.6" fill="#FFFFFF" />
      </g>
    );
  } else if (eyesStyle === 'focused') {
    return (
      <g fill="#222222">
        <ellipse cx="43" cy="45" rx="3.5" ry="2.6" />
        <ellipse cx="57" cy="45" rx="3.5" ry="2.6" />
        <circle cx="44" cy="45" r="0.8" fill="#FFFFFF" />
        <circle cx="58" cy="45" r="0.8" fill="#FFFFFF" />
      </g>
    );
  } else if (eyesStyle === 'wise') {
    return (
      <g stroke="#222222" strokeWidth="0.5">
        <polygon points="43,41 44.5,43.5 47,43.5 45,45 46,47.5 43,46 40,47.5 41,45 39,43.5 41.5,43.5" fill="#FBBF24" />
        <polygon points="57,41 58.5,43.5 61,43.5 59,45 60,47.5 57,46 54,47.5 55,45 53,43.5 55.5,43.5" fill="#FBBF24" />
      </g>
    );
  } else {
    // happy arcs
    return (
      <>
        <path d="M41 45 C42 43, 45 43, 46 45" stroke="#222222" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M54 45 C55 43, 58 43, 59 45" stroke="#222222" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </>
    );
  }
};

export default function AvatarStudio({ 
  currentConfig, 
  onUpdate, 
  unlockedList = [],
  isPremiumUser = false,
  onOpenSubscribe
}: AvatarStudioProps) {
  const selectOption = <K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) => {
    onUpdate({ ...currentConfig, [key]: value });
  };

  const randomize = () => {
    const randomConfig: AvatarConfig = {
      skinColor: SKIN_COLORS[Math.floor(Math.random() * SKIN_COLORS.length)].value,
      hairStyle: HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)].value,
      hairColor: HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)].value,
      eyesStyle: EYES_STYLES[Math.floor(Math.random() * EYES_STYLES.length)].value,
      shirtStyle: SHIRT_STYLES[Math.floor(Math.random() * SHIRT_STYLES.length)].value,
      shirtColor: SHIRT_COLORS[Math.floor(Math.random() * SHIRT_COLORS.length)].value,
      accessory: ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)].value,
      style: STYLE_OPTIONS[Math.floor(Math.random() * STYLE_OPTIONS.length)].value,
    };
    onUpdate(randomConfig);
  };

  // Render a lovely SVG avatar based on options
  const renderAvatarPreview = (config?: AvatarConfig, sizeClass: string = "w-44 h-44") => {
    const safeConfig = config || {
      skinColor: '#FFD1A9',
      hairStyle: 'short',
      hairColor: '#4A5568',
      eyesStyle: 'happy',
      shirtStyle: 'solid',
      shirtColor: '#3B82F6',
      accessory: 'none',
      style: 'classic'
    };
    const skinColor = safeConfig.skinColor || '#FFD1A9';
    const hairStyle = safeConfig.hairStyle || 'curly';
    const hairColor = safeConfig.hairColor || '#1A1A1A';
    const eyesStyle = safeConfig.eyesStyle || 'happy';
    const shirtStyle = safeConfig.shirtStyle || 'plain';
    const shirtColor = safeConfig.shirtColor || '#3B82F6';
    const accessory = safeConfig.accessory || 'none';
    const avatarStyle = safeConfig.style || 'classic';

    return (
      <svg viewBox="0 0 100 100" className={`${sizeClass} drop-shadow-md overflow-visible`}>
        {renderDefsBlock()}

        {/* Rounded Theme-based Backdrop */}
        {renderStyleBackground(avatarStyle)}

        <g clipPath="url(#avatar-clip)">
          {/* Back Accessories (Capes & Wings) */}
          {accessory === 'cape' && (
            <path d="M25 65 L5 100 L50 95 L95 100 L75 65 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.5" />
          )}
          {accessory === 'wings' && (
            <g fill="#C084FC" stroke="#A855F7" strokeWidth="1.5" opacity="0.9">
              <path d="M30 65 C12 55, 2 80, 28 85 C28 85, 10 100, 28 100 C40 100, 42 85, 34 70 Z" />
              <path d="M70 65 C88 55, 98 80, 72 85 C72 85, 90 100, 72 100 C60 100, 58 85, 66 70 Z" />
            </g>
          )}

          {/* Shirt / Body */}
          <ellipse cx="50" cy="85" rx="30" ry="18" fill={shirtColor} />
          
          {/* Shirt Patterns */}
          {shirtStyle === 'stripes' && (
            <>
              <ellipse cx="50" cy="85" rx="25" ry="14" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
              <ellipse cx="50" cy="85" rx="18" ry="10" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            </>
          )}

          {shirtStyle === 'rocket' && (
            <path d="M48 78 L52 78 L52 87 L48 87 Z M47 82 L53 82" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          )}

          {shirtStyle === 'heart' && (
            <path d="M50 78 C48 76, 45 76, 45 79 C45 82, 50 85, 50 85 C50 85, 55 82, 55 79 C55 76, 52 76, 50 78 Z" fill="#FFFFFF" />
          )}

          {shirtStyle === 'star' && (
            <polygon points="50,75 52,79 57,79 53,82 55,86 50,84 45,86 47,82 43,79 48,79" fill="#F59E0B" />
          )}

          {/* Neck */}
          <rect x="45" y="60" width="10" height="10" fill={skinColor} rx="3" />

          {/* Head & Ears */}
          <circle cx="34" cy="50" r="4.5" fill={skinColor} />
          <circle cx="66" cy="50" r="4.5" fill={skinColor} />
          <circle cx="50" cy="48" r="18" fill={skinColor} />

          {/* Eyes Custom Selector */}
          {renderEyesSVG(eyesStyle)}

          {/* Cheeks - cute pink tint */}
          <circle cx="38" cy="49" r="2.5" fill="#FFAEC9" opacity="0.6" />
          <circle cx="62" cy="49" r="2.5" fill="#FFAEC9" opacity="0.6" />

          {/* Smile */}
          <path d="M46 51 C48 54, 52 54, 54 51" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Hair */}
          {hairStyle === 'curly' && (
            <g fill={hairColor}>
              <circle cx="40" cy="32" r="7" />
              <circle cx="50" cy="30" r="8" />
              <circle cx="60" cy="32" r="7" />
              <circle cx="34" cy="38" r="6" />
              <circle cx="66" cy="38" r="6" />
            </g>
          )}

          {hairStyle === 'spiky' && (
            <path d="M31 38 L33 26 L39 31 L45 23 L51 31 L57 23 L62 31 L68 26 L69 38 Z" fill={hairColor} />
          )}

          {hairStyle === 'long' && (
            <g fill={hairColor}>
              <path d="M32 32 C38 24, 62 24, 68 32 C68 32, 70 54, 68 60 C63 60, 58 56, 50 56 C42 56, 37 60, 32 60 C30 54, 32 32, 32 32 Z" />
              <path d="M32 32 C34 38, 38 42, 44 42" stroke={hairColor} strokeWidth="3" fill="none" />
            </g>
          )}

          {hairStyle === 'bob' && (
            <path d="M30 36 C30 26, 40 28, 50 28 C60 28, 70 26, 70 36 L71 47 C71 50, 68 50, 68 47 L67 38 L33 38 L32 47 C32 50, 29 50, 29 47 Z" fill={hairColor} />
          )}

          {/* Accessories */}
          {accessory === 'glasses' && (
            <g stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round">
              <circle cx="42" cy="46" r="5" />
              <circle cx="58" cy="46" r="5" />
              <line x1="47" y1="46" x2="53" y2="46" />
              <path d="M37 46 L33 46" />
              <path d="M63 46 L67 46" />
            </g>
          )}

          {accessory === 'crown' && (
            <polygon points="40,28 44,20 50,25 56,20 60,28" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
          )}

          {accessory === 'headphones' && (
            <g>
              <path d="M31 50 C31 33, 69 33, 69 50" stroke="#3B82F6" strokeWidth="3" fill="none" />
              <ellipse cx="30" cy="50" rx="3" ry="5" fill="#3B82F6" />
              <ellipse cx="70" cy="50" rx="3" ry="5" fill="#3B82F6" />
            </g>
          )}

          {accessory === 'bow' && (
            <path d="M47 30 L53 34 L53 28 L47 32 Z M53 30 L47 34 L47 28 L53 32 Z" fill="#EF4444" stroke="#D31D1D" strokeWidth="1" />
          )}

          {accessory === 'antenna' && (
            <g stroke="#8B5CF6" strokeWidth="2" fill="#C084FC" strokeLinecap="round">
              <line x1="50" y1="30" x2="50" y2="15" />
              <circle cx="50" cy="15" r="3" />
            </g>
          )}

          {accessory === 'catears' && (
            <g fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.5">
              <polygon points="35,32 38,18 45,28" />
              <polygon points="65,32 62,18 55,28" />
            </g>
          )}

          {accessory === 'halo' && (
            <g>
              <ellipse cx="50" cy="18" rx="14" ry="4" fill="none" stroke="#F59E0B" strokeWidth="2.5" opacity="0.9" />
              <line x1="50" y1="20" x2="50" y2="28" stroke="#F59E0B" strokeWidth="1.5" opacity="0.8" />
            </g>
          )}

          {accessory === 'pirate' && (
            <g fill="#111827">
              <line x1="30" y1="41" x2="68" y2="49" stroke="#111827" strokeWidth="2" />
              <circle cx="41" cy="45" r="5.5" />
            </g>
          )}

          {accessory === 'wizard' && (
            <g fill="#6366F1" stroke="#4F46E5" strokeWidth="1">
              <polygon points="35,30 50,10 65,30" />
              <ellipse cx="50" cy="29" rx="18" ry="3" fill="#D97706" />
            </g>
          )}
        </g>
      </svg>
    );
  };

  return (
    <div id="avatar-studio" className="bg-white rounded-3xl border-4 border-purple-100 p-6 shadow-xl max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        
        {/* Avatar Render */}
        <div className="flex-1 flex flex-col items-center bg-purple-50 rounded-2xl p-6 border-2 border-dashed border-purple-200 w-full relative">
          <span className="absolute top-3 left-3 bg-purple-200 text-purple-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Companion Studio
          </span>
          
          <div className="hover:scale-105 transition-transform duration-300">
            {renderAvatarPreview(currentConfig)}
          </div>
          
          <button 
            type="button"
            onClick={randomize}
            className="mt-6 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 px-5 rounded-full shadow-lg hover:shadow-xl transition-all border-b-4 border-purple-800 text-sm active:translate-y-1 active:border-b-0"
          >
            <RefreshCw className="w-4 h-4" /> Surprise Me!
          </button>
        </div>

        {/* Customization Options */}
        <div className="flex-[1.5] w-full space-y-5">
          <div className="text-left">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2 font-sans">
              🎨 Customize Companion
            </h3>
            <p className="text-gray-500 text-xs mt-0.5">Calibrate face details, clothes style, companion themes, and cute accessories!</p>
          </div>

          <div className="h-[300px] overflow-y-auto pr-2 space-y-4 text-left">
            {/* Buddy Style Pack */}
            <div>
              <span className="text-xs font-black text-purple-650 uppercase tracking-widest">Artist Style Pack</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {STYLE_OPTIONS.map((st) => (
                  <button
                    key={st.value}
                    type="button"
                    onClick={() => selectOption('style', st.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      (currentConfig.style || 'classic') === st.value
                        ? 'bg-purple-600 border-purple-600 text-white shadow-md shadow-purple-200'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Eyes Expression Styles */}
            <div>
              <span className="text-xs font-black text-purple-650 uppercase tracking-widest">Eyes Expression</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {EYES_STYLES.map((ey) => (
                  <button
                    key={ey.value}
                    type="button"
                    onClick={() => selectOption('eyesStyle', ey.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      (currentConfig.eyesStyle || 'happy') === ey.value
                        ? 'bg-purple-100 border-purple-400 text-purple-750 font-extrabold'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                    }`}
                  >
                    {ey.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Skin Color */}
            <div>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Skin Tone</span>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {SKIN_COLORS.map((col) => (
                  <button
                    key={col.value}
                    type="button"
                    onClick={() => selectOption('skinColor', col.value)}
                    style={{ backgroundColor: col.value }}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer hover:scale-110 ${
                      currentConfig.skinColor === col.value ? 'border-purple-600 scale-110 ring-2 ring-purple-305' : 'border-gray-200'
                    }`}
                    title={col.label}
                  />
                ))}
              </div>
            </div>

            {/* Hair Style */}
            <div>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Hair Style</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {HAIR_STYLES.map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    onClick={() => selectOption('hairStyle', style.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      currentConfig.hairStyle === style.value
                        ? 'bg-purple-100 border-purple-400 text-purple-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hair Color */}
            {currentConfig.hairStyle !== 'bald' && (
              <div>
                <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Hair Color</span>
                <div className="flex flex-wrap gap-2 mt-1.5">
                  {HAIR_COLORS.map((col) => (
                    <button
                      key={col.value}
                      type="button"
                      onClick={() => selectOption('hairColor', col.value)}
                      style={{ backgroundColor: col.value }}
                      className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer hover:scale-110 ${
                        currentConfig.hairColor === col.value ? 'border-purple-600 scale-110 ring-2 ring-purple-300' : 'border-gray-200'
                      }`}
                      title={col.label}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Shirt Pattern */}
            <div>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Shirt Style</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {SHIRT_STYLES.map((style) => (
                  <button
                    key={style.value}
                    type="button"
                    onClick={() => selectOption('shirtStyle', style.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      currentConfig.shirtStyle === style.value
                        ? 'bg-purple-100 border-purple-400 text-purple-700'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Shirt Color */}
            <div>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Shirt Color</span>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {SHIRT_COLORS.map((col) => (
                  <button
                    key={col.value}
                    type="button"
                    onClick={() => selectOption('shirtColor', col.value)}
                    style={{ backgroundColor: col.value }}
                    className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer hover:scale-110 ${
                      currentConfig.shirtColor === col.value ? 'border-purple-600 scale-110 ring-2 ring-purple-300' : 'border-gray-200'
                    }`}
                    title={col.label}
                  />
                ))}
              </div>
            </div>

            {/* Accessories */}
            <div>
              <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Cool Item</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {ACCESSORIES.map((acc) => {
                  const isPremiumLock = acc.isPremium && !isPremiumUser;
                  const isUnlocked = isPremiumLock || acc.isUnconditional || (unlockedList?.includes(acc.value) ?? false);
                  return (
                    <button
                      key={acc.value}
                      type="button"
                      disabled={!isUnlocked && !isPremiumLock}
                      onClick={() => {
                        if (isPremiumLock) {
                          if (onOpenSubscribe) onOpenSubscribe();
                        } else {
                          selectOption('accessory', acc.value);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1 ${
                        currentConfig.accessory === acc.value
                          ? 'bg-purple-100 border-purple-400 text-purple-700 font-extrabold'
                          : isPremiumLock
                          ? 'border-amber-200 bg-amber-50/40 text-amber-900 font-extrabold hover:bg-amber-105'
                          : !isUnlocked
                          ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-60 cursor-not-allowed'
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-white'
                      }`}
                      title={isPremiumLock ? "Unlock with Premium Access!" : !isUnlocked ? "Unlock in Rewards center spend 100 XP!" : acc.label}
                    >
                      {acc.label} {isPremiumLock ? "👑" : !isUnlocked && "🔒"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Avatar Theme Packs Grid */}
      <div className="mt-8 border-t border-purple-100 pt-6">
        <h4 className="text-lg font-black text-gray-800 flex items-center gap-2 text-left">
          🎭 Cosmic Hero Avatar Theme Collections
        </h4>
        <p className="text-gray-500 text-xs mt-0.5 mb-5 text-left">
          One consistent digital identity! See how your child's buddy automatically transforms with theme-matching accessories for every learning domain!
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            {
              title: "Everyday Hero",
              description: "Classic Look",
              bg: "from-blue-50 to-indigo-50 border-blue-200 text-blue-800",
              config: { ...currentConfig, style: 'classic' }
            },
            {
              title: "3D Pixar Glow",
              description: "High depth buddy",
              bg: "from-sky-50 to-cyan-50 border-sky-200 text-sky-800",
              config: { ...currentConfig, style: 'pixar' }
            },
            {
              title: "Space Adventurer",
              description: "Cosmic galaxies",
              bg: "from-purple-50 to-indigo-50 border-purple-200 text-purple-800",
              config: { ...currentConfig, style: 'space_adventurer' }
            },
            {
              title: "Learning Buddy",
              description: "Academic companion",
              bg: "from-amber-50 to-orange-50 border-amber-200 text-amber-800",
              config: { ...currentConfig, style: 'learning_buddy' }
            }
          ].map((pack) => (
            <div 
              key={pack.title}
              className={`p-4 rounded-2xl border-2 bg-gradient-to-br ${pack.bg} flex flex-col items-center text-center shadow-sm select-none hover:shadow-md transition-shadow`}
            >
              <div className="w-24 h-24 mb-2 drop-shadow-md">
                {renderAvatarPreview(pack.config, "w-24 h-24")}
              </div>
              <span className="text-xs font-black uppercase tracking-tight">{pack.title}</span>
              <span className="text-[10px] text-gray-500 mt-1 leading-snug">{pack.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Helper to render static avatar inside a mini frame anywhere with standard props
export function MiniAvatar({ config, size = "w-10 h-10" }: { config?: AvatarConfig; size?: string }) {
  const safeConfig = config || {
    skinColor: '#FFD1A9',
    hairStyle: 'curly',
    hairColor: '#1A1A1A',
    eyesStyle: 'happy',
    shirtStyle: 'plain',
    shirtColor: '#3B82F6',
    accessory: 'none',
    style: 'classic'
  };
  const skinColor = safeConfig.skinColor || '#FFD1A9';
  const hairStyle = safeConfig.hairStyle || 'curly';
  const hairColor = safeConfig.hairColor || '#1A1A1A';
  const eyesStyle = safeConfig.eyesStyle || 'happy';
  const shirtStyle = safeConfig.shirtStyle || 'plain';
  const shirtColor = safeConfig.shirtColor || '#3B82F6';
  const accessory = safeConfig.accessory || 'none';
  const avatarStyle = safeConfig.style || 'classic';

  return (
    <svg viewBox="0 0 100 100" className={`${size} drop-shadow-sm overflow-visible`}>
      {renderDefsBlock()}
      {renderStyleBackground(avatarStyle)}
      <g clipPath="url(#avatar-clip)">
        {/* Back Accessories (Capes & Wings) */}
        {accessory === 'cape' && (
          <path d="M25 65 L5 100 L50 95 L95 100 L75 65 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2" />
        )}
        {accessory === 'wings' && (
          <g fill="#C084FC" stroke="#A855F7" strokeWidth="1" opacity="0.9">
            <path d="M30 65 C12 55, 2 80, 28 85 C28 85, 10 100, 28 100 C40 100, 42 85, 34 70 Z" />
            <path d="M70 65 C88 55, 98 80, 72 85 C72 85, 90 100, 72 100 C60 100, 58 85, 66 70 Z" />
          </g>
        )}

        <ellipse cx="50" cy="85" rx="30" ry="18" fill={shirtColor} />
        {shirtStyle === 'stripes' && (
          <ellipse cx="50" cy="85" rx="20" ry="11" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        )}
        {shirtStyle === 'heart' && (
          <path d="M50 79 C48 77, 46 77, 46 79 C46 81, 50 83, 50 83 C50 83, 54 81, 54 79 C54 77, 52 77, 50 79 Z" fill="#FFFFFF" />
        )}
        {shirtStyle === 'star' && (
          <polygon points="50,77 51,80 54,80 52,82 53,85 50,83 47,85 48,82 46,80 49,80" fill="#F59E0B" />
        )}
        <rect x="45" y="60" width="10" height="10" fill={skinColor} rx="3" />
        <circle cx="50" cy="48" r="18" fill={skinColor} />
        
        {/* Customize Eyes inside Mini Frame */}
        {renderEyesSVG(eyesStyle)}

        <circle cx="38" cy="49" r="2.5" fill="#FFAEC9" opacity="0.6" />
        <circle cx="62" cy="49" r="2.5" fill="#FFAEC9" opacity="0.6" />
        <path d="M46 52 C48 54, 52 54, 54 52" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" fill="none" />

        {hairStyle === 'curly' && (
          <g fill={hairColor}>
            <circle cx="40" cy="32" r="6" />
            <circle cx="50" cy="30" r="7" />
            <circle cx="60" cy="32" r="6" />
            <circle cx="34" cy="38" r="5" />
            <circle cx="66" cy="38" r="5" />
          </g>
        )}
        {hairStyle === 'spiky' && (
          <path d="M32 38 L34 26 L40 31 L45 23 L51 31 L57 23 L62 31 L68 26 L68 38 Z" fill={hairColor} />
        )}
        {hairStyle === 'long' && (
          <path d="M32 32 C38 24, 62 24, 68 32 C68 32, 70 54, 68 60 C63 60, 58 56, 50 56 C42 56, 37 60, 32 60 C30 54, 32 32, 32 32 Z" fill={hairColor} />
        )}
        {hairStyle === 'bob' && (
          <path d="M30 36 C30 26, 40 28, 50 28 C60 28, 70 26, 70 36 L71 47 C71 50, 68 50, 68 47 L67 38 L33 38 L32 47 C32 50, 29 50, 29 47 Z" fill={hairColor} />
        )}

        {accessory === 'glasses' && (
          <g stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round">
            <circle cx="42" cy="46" r="4" />
            <circle cx="58" cy="46" r="4" />
            <line x1="46" y1="46" x2="54" y2="46" />
          </g>
        )}
        {accessory === 'crown' && (
          <polygon points="40,28 44,22 50,26 56,22 60,28" fill="#F59E0B" />
        )}
        {accessory === 'headphones' && (
          <g>
            <path d="M33 48 C33 34, 67 34, 67 48" stroke="#3B82F6" strokeWidth="3.5" fill="none" />
            <circle cx="32" cy="48" r="3.5" fill="#3B82F6" />
            <circle cx="68" cy="48" r="3.5" fill="#3B82F6" />
          </g>
        )}
        {accessory === 'bow' && (
          <path d="M47 30 L53 34 L53 28 L47 32 Z M53 30 L47 34 L47 28 L53 32 Z" fill="#EF4444" />
        )}

        {accessory === 'antenna' && (
          <g stroke="#8B5CF6" strokeWidth="2" fill="#C084FC" strokeLinecap="round">
            <line x1="50" y1="30" x2="50" y2="15" />
            <circle cx="50" cy="15" r="3" />
          </g>
        )}

        {accessory === 'catears' && (
          <g fill="#FDA4AF" stroke="#E11D48" strokeWidth="1.5">
            <polygon points="35,32 38,18 45,28" />
            <polygon points="65,32 62,18 55,28" />
          </g>
        )}

        {accessory === 'halo' && (
          <g>
            <ellipse cx="50" cy="18" rx="14" ry="4" fill="none" stroke="#F59E0B" strokeWidth="2.5" opacity="0.9" />
            <line x1="50" y1="20" x2="50" y2="28" stroke="#F59E0B" strokeWidth="1.5" opacity="0.8" />
          </g>
        )}

        {accessory === 'pirate' && (
          <g fill="#111827">
            <line x1="30" y1="41" x2="68" y2="49" stroke="#111827" strokeWidth="1.5" />
            <circle cx="41" cy="45" r="5" />
          </g>
        )}

        {accessory === 'wizard' && (
          <g fill="#6366F1" stroke="#4F46E5" strokeWidth="1">
            <polygon points="35,30 50,10 65,30" />
            <ellipse cx="50" cy="29" rx="18" ry="3" fill="#D97706" />
          </g>
        )}
      </g>
    </svg>
  );
}
