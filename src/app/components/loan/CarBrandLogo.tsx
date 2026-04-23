import React from 'react';
import { cn } from '@/lib/utils';
import carLogosSprite from "figma:asset/51c371c1edbcaedebe7320b4545b73d77c847af4.png";

export interface CarBrandDefinition {
    id: string;
    /** Hebrew display name */
    nameHe: string;
    /** English display name */
    nameEn: string;
    /** 1-2 character icon/initial */
    icon: string;
    /** Primary brand color */
    color: string;
    /** Background color for light contexts */
    bgColor: string;
    /** CSS gradient for the logo badge */
    gradient: string;
}

/**
 * Master list of car brands with visual identity.
 * Colors are based on actual brand guidelines.
 */
export const CAR_BRANDS: CarBrandDefinition[] = [
    // Japanese
    { id: 'toyota',   nameHe: 'טויוטה',  nameEn: 'Toyota',     icon: 'T',  color: '#EB0A1E', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #EB0A1E, #CC0000)' },
    { id: 'honda',    nameHe: 'הונדה',    nameEn: 'Honda',      icon: 'H',  color: '#CC0000', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #CC0000, #990000)' },
    { id: 'mazda',    nameHe: 'מאזדה',    nameEn: 'Mazda',      icon: 'M',  color: '#910B31', bgColor: '#fdf2f4', gradient: 'linear-gradient(135deg, #910B31, #6D0825)' },
    { id: 'nissan',   nameHe: 'ניסאן',    nameEn: 'Nissan',     icon: 'N',  color: '#C3002F', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #C3002F, #8B0020)' },
    { id: 'suzuki',   nameHe: 'סוזוקי',   nameEn: 'Suzuki',     icon: 'S',  color: '#003DA5', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #003DA5, #002B75)' },
    { id: 'subaru',   nameHe: 'סובארו',   nameEn: 'Subaru',     icon: 'Su', color: '#013B8C', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #013B8C, #00266B)' },
    { id: 'mitsubishi', nameHe: 'מיצובישי', nameEn: 'Mitsubishi', icon: 'Mi', color: '#ED1C24', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #ED1C24, #B8151B)' },
    { id: 'lexus',    nameHe: 'לקסוס',    nameEn: 'Lexus',      icon: 'L',  color: '#1A1A1A', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #2C2C2C, #0A0A0A)' },
    { id: 'infiniti', nameHe: 'אינפיניטי', nameEn: 'Infiniti',  icon: 'In', color: '#4A4A4A', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #5A5A5A, #2A2A2A)' },
    
    // Korean
    { id: 'hyundai',  nameHe: 'יונדאי',   nameEn: 'Hyundai',    icon: 'H',  color: '#002C5F', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #002C5F, #001A3A)' },
    { id: 'kia',      nameHe: 'קיה',      nameEn: 'Kia',        icon: 'K',  color: '#05141F', bgColor: '#f0f4f7', gradient: 'linear-gradient(135deg, #05141F, #BB162B)' },
    { id: 'genesis',  nameHe: 'ג׳נסיס',   nameEn: 'Genesis',    icon: 'G',  color: '#8B6E4E', bgColor: '#faf7f2', gradient: 'linear-gradient(135deg, #8B6E4E, #6B5038)' },
    
    // German
    { id: 'vw',       nameHe: 'פולקסווגן', nameEn: 'Volkswagen', icon: 'VW', color: '#001E50', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #001E50, #001337)' },
    { id: 'bmw',      nameHe: 'ב.מ.וו',   nameEn: 'BMW',        icon: 'B',  color: '#0066B1', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #0066B1, #004080)' },
    { id: 'mercedes', nameHe: 'מרצדס',    nameEn: 'Mercedes',   icon: 'MB', color: '#333333', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #444, #1A1A1A)' },
    { id: 'audi',     nameHe: 'אאודי',    nameEn: 'Audi',       icon: 'A',  color: '#BB0A30', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #BB0A30, #8A0724)' },
    { id: 'porsche',  nameHe: 'פורשה',    nameEn: 'Porsche',    icon: 'P',  color: '#A0192D', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #A0192D, #7A1222)' },
    { id: 'opel',     nameHe: 'אופל',     nameEn: 'Opel',       icon: 'O',  color: '#F5D100', bgColor: '#fffbeb', gradient: 'linear-gradient(135deg, #F5D100, #C7AA00)' },
    
    // Czech / French / Others
    { id: 'skoda',    nameHe: 'سكودה',    nameEn: 'Skoda',      icon: 'Sk', color: '#4BA82E', bgColor: '#f0fdf4', gradient: 'linear-gradient(135deg, #4BA82E, #388A22)' },
    { id: 'seat',     nameHe: 'סיאט',     nameEn: 'Seat',       icon: 'Se', color: '#E5280B', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #E5280B, #B32008)' },
    { id: 'peugeot',  nameHe: 'פיג׳ו',    nameEn: 'Peugeot',    icon: 'P',  color: '#1F3C73', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #1F3C73, #142A52)' },
    { id: 'citroen',  nameHe: 'סיטרואן',  nameEn: 'Citroen',    icon: 'C',  color: '#A41E32', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #A41E32, #7D1726)' },
    { id: 'renault',  nameHe: 'רנו',      nameEn: 'Renault',    icon: 'R',  color: '#FFCC33', bgColor: '#fffbeb', gradient: 'linear-gradient(135deg, #FFCC33, #E6B800)' },
    { id: 'dacia',    nameHe: 'דאצ׳יה',   nameEn: 'Dacia',      icon: 'D',  color: '#003DA5', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #003DA5, #002B75)' },
    
    // American
    { id: 'chevrolet', nameHe: 'שברולט',  nameEn: 'Chevrolet',  icon: 'Ch', color: '#D4AF37', bgColor: '#fffbeb', gradient: 'linear-gradient(135deg, #D4AF37, #B39228)' },
    { id: 'ford',     nameHe: 'פורד',     nameEn: 'Ford',       icon: 'F',  color: '#003478', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #003478, #002255)' },
    { id: 'jeep',     nameHe: 'ג׳יפ',     nameEn: 'Jeep',       icon: 'J',  color: '#4B5320', bgColor: '#f5f7f0', gradient: 'linear-gradient(135deg, #4B5320, #333A15)' },
    { id: 'dodge',    nameHe: 'דודג׳',    nameEn: 'Dodge',      icon: 'Do', color: '#BA0C2F', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #BA0C2F, #8A091F)' },
    { id: 'chrysler', nameHe: 'קרייזלר',  nameEn: 'Chrysler',   icon: 'Cr', color: '#1C1C1C', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #2C2C2C, #0C0C0C)' },
    { id: 'tesla',    nameHe: 'טסלה',     nameEn: 'Tesla',      icon: 'T',  color: '#CC0000', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #CC0000, #990000)' },
    
    // British
    { id: 'jaguar',   nameHe: 'ג׳אגואר',  nameEn: 'Jaguar',     icon: 'Jg', color: '#1A1A1A', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #2C2C2C, #0A0A0A)' },
    { id: 'landrover', nameHe: 'לנד רובר', nameEn: 'Land Rover', icon: 'LR', color: '#005A2B', bgColor: '#f0fdf4', gradient: 'linear-gradient(135deg, #005A2B, #003D1D)' },
    
    // Chinese
    { id: 'byd',      nameHe: 'BYD',      nameEn: 'BYD',        icon: 'BY', color: '#1A73E8', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #1A73E8, #1557B0)' },
    { id: 'geely',    nameHe: 'ג׳ילי',    nameEn: 'Geely',      icon: 'Ge', color: '#003087', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #003087, #002060)' },
    { id: 'chery',    nameHe: 'צ׳רי',     nameEn: 'Chery',      icon: 'Cr', color: '#BE1F2E', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #BE1F2E, #951825)' },
    
    // EV / Premium
    { id: 'volvo',    nameHe: 'וולוו',    nameEn: 'Volvo',      icon: 'V',  color: '#003057', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #003057, #002040)' },
    { id: 'mg',       nameHe: 'MG',       nameEn: 'MG',         icon: 'MG', color: '#BF0A30', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #BF0A30, #8F0824)' },
    { id: 'cupra',    nameHe: 'קופרה',    nameEn: 'Cupra',      icon: 'Cu', color: '#95572B', bgColor: '#faf5f0', gradient: 'linear-gradient(135deg, #95572B, #6E4020)' },
    { id: 'mini',     nameHe: 'מיני',     nameEn: 'Mini',       icon: 'Mi', color: '#1F1F1F', bgColor: '#f5f5f5', gradient: 'linear-gradient(135deg, #333, #111)' },
    { id: 'fiat',     nameHe: 'פיאט',     nameEn: 'Fiat',       icon: 'Fi', color: '#9B1B30', bgColor: '#fdf2f4', gradient: 'linear-gradient(135deg, #9B1B30, #741424)' },
    { id: 'alfa',     nameHe: 'אלפא רומאו', nameEn: 'Alfa Romeo', icon: 'AR', color: '#8B0000', bgColor: '#fef2f2', gradient: 'linear-gradient(135deg, #8B0000, #5C0000)' },
    { id: 'smart',    nameHe: 'סמארט',    nameEn: 'Smart',      icon: 'Sm', color: '#FFCC00', bgColor: '#fffbeb', gradient: 'linear-gradient(135deg, #FFCC00, #E6B800)' },
    { id: 'daewoo',   nameHe: 'דאיהטסו',  nameEn: 'Daewoo',     icon: 'Da', color: '#003DA5', bgColor: '#eff6ff', gradient: 'linear-gradient(135deg, #003DA5, #002B75)' },
    { id: 'saab',     nameHe: 'סאאב',     nameEn: 'Saab',       icon: 'Sa', color: '#003057', bgColor: '#eff3fa', gradient: 'linear-gradient(135deg, #003057, #002040)' },
];

/**
 * Sprite sheet mapping for the car logos image.
 * Grid: 7 columns x 5 rows
 * 
 * Row 0: Audi, BMW, Chevrolet, Chrysler, Citroën, Daewoo, Dodge
 * Row 1: Fiat, Ford, Honda, Hyundai, Jaguar, Jeep, Kia
 * Row 2: Land Rover, Lexus, Mazda, Mercedes, Mini, Mitsubishi, Nissan
 * Row 3: Peugeot, Porsche, Renault, Rover, Saab, Seat, Škoda
 * Row 4: Smart, Subaru, Suzuki, Toyota, Vauxhall, VW, Volvo
 */
const SPRITE_COLS = 7;
const SPRITE_ROWS = 5;

// Map brand ID → [col, row] in sprite
const SPRITE_MAP: Record<string, [number, number]> = {
    audi:       [0, 0],
    bmw:        [1, 0],
    chevrolet:  [2, 0],
    chrysler:   [3, 0],
    citroen:    [4, 0],
    daewoo:     [5, 0],
    dodge:      [6, 0],

    fiat:       [0, 1],
    ford:       [1, 1],
    honda:      [2, 1],
    hyundai:    [3, 1],
    jaguar:     [4, 1],
    jeep:       [5, 1],
    kia:        [6, 1],

    landrover:  [0, 2],
    lexus:      [1, 2],
    mazda:      [2, 2],
    mercedes:   [3, 2],
    mini:       [4, 2],
    mitsubishi: [5, 2],
    nissan:     [6, 2],

    peugeot:    [0, 3],
    porsche:    [1, 3],
    renault:    [2, 3],
    // rover:   [3, 3], // not in our brand list
    saab:       [4, 3],
    seat:       [5, 3],
    skoda:      [6, 3],

    smart:      [0, 4],
    subaru:     [1, 4],
    suzuki:     [2, 4],
    toyota:     [3, 4],
    // vauxhall:[4, 4], // not commonly used in Israel
    vw:         [5, 4],
    volvo:      [6, 4],
};

function getSpritePosition(brandId: string): { col: number; row: number } | null {
    const pos = SPRITE_MAP[brandId];
    if (!pos) return null;
    return { col: pos[0], row: pos[1] };
}

/**
 * Lookup brand definition from a Hebrew name (fuzzy matching).
 * Handles variants like "سكودה" / "سكودא" / "Skoda".
 */
export function findBrandByName(brandName: string): CarBrandDefinition | undefined {
    if (!brandName) return undefined;
    const lower = brandName.toLowerCase().trim();
    
    // Direct match on Hebrew
    const directHe = CAR_BRANDS.find(b => b.nameHe === brandName);
    if (directHe) return directHe;
    
    // Direct match on English
    const directEn = CAR_BRANDS.find(b => b.nameEn.toLowerCase() === lower);
    if (directEn) return directEn;
    
    // Fuzzy match map for Hebrew spelling variants
    const fuzzyMap: Record<string, string> = {
        'سكودה': 'skoda',
        'שקודה': 'skoda',
        'سكودא': 'skoda',
        'سكודה': 'skoda',
        'יונדאי': 'hyundai',
        'יונדה': 'hyundai',
        'הנודאי': 'hyundai',
        'הונדאי': 'hyundai',
        'ב.מ.וו': 'bmw',
        'במוו': 'bmw',
        'ביאמדאבליו': 'bmw',
        'פולקסוואגן': 'vw',
        'פולקסווגן': 'vw',
        'שברולה': 'chevrolet',
        'shivrulta': 'chevrolet',
        'טויטה': 'toyota',
        'ג׳יפ': 'jeep',
        'גיפ': 'jeep',
        "ג'יפ": 'jeep',
        'ג׳נסיס': 'genesis',
        "ג'נסיס": 'genesis',
        'פיג׳ו': 'peugeot',
        "פיג'ו": 'peugeot',
        'ג׳ילי': 'geely',
        "ג'ילי": 'geely',
        'צ׳רי': 'chery',
        "צ'רי": 'chery',
        'דאצ׳יה': 'dacia',
        "דאצ'יה": 'dacia',
        'ג׳אגואר': 'jaguar',
        "ג'אגואר": 'jaguar',
        'לנד רובר': 'landrover',
        'דודג׳': 'dodge',
        "דודג'": 'dodge',
        'קרייזלר': 'chrysler',
        'סמארט': 'smart',
        'סאאב': 'saab',
    };
    
    const mapped = fuzzyMap[brandName];
    if (mapped) return CAR_BRANDS.find(b => b.id === mapped);
    
    // Partial match - check if brand name contains any known name
    const partial = CAR_BRANDS.find(b => 
        lower.includes(b.nameEn.toLowerCase()) || 
        brandName.includes(b.nameHe)
    );
    return partial;
}

// ────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────

interface CarBrandLogoProps {
    /** Hebrew or English brand name */
    brand: string;
    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Muted / inactive state */
    muted?: boolean;
    /** Additional classes */
    className?: string;
}

const SIZES = {
    xs: 'w-5 h-5 rounded',
    sm: 'w-7 h-7 rounded-lg',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-11 h-11 rounded-xl',
};

const TEXT_SIZES = {
    xs: 'text-[7px]',
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-[12px]',
};

export const CarBrandLogo = ({ brand, size = 'sm', muted = false, className }: CarBrandLogoProps) => {
    const def = findBrandByName(brand);
    const spritePos = def ? getSpritePosition(def.id) : null;
    
    // If we have a sprite position, use the real logo from sprite sheet
    if (spritePos) {
        // Render as <img> inside overflow:hidden container.
        // height:500% → each row = container height (logo fills vertical space).
        // width:auto → proportional (no distortion).
        // max-w-none overrides Tailwind's preflight max-width:100%.
        // left:50% + top:50% places img origin at container center.
        // translate() percentages are relative to img's OWN size, so
        //   -(col+0.5)/7*100% and -(row+0.5)/5*100% shift the exact cell center
        //   to the container center — pixel-perfect centering regardless of aspect ratio.
        const tx = -((spritePos.col + 0.5) / SPRITE_COLS) * 100;
        const ty = -((spritePos.row + 0.5) / SPRITE_ROWS) * 100;

        return (
            <div
                className={cn(
                    SIZES[size],
                    'shrink-0 transition-all duration-200 select-none bg-white border border-[#e5e5ea]/60 relative overflow-hidden',
                    muted && 'opacity-35 grayscale',
                    className
                )}
                title={def ? `${def.nameHe} (${def.nameEn})` : brand}
            >
                <img
                    src={carLogosSprite}
                    alt=""
                    aria-hidden
                    draggable={false}
                    className="absolute top-1/2 left-1/2 max-w-none pointer-events-none"
                    style={{
                        height: `${SPRITE_ROWS * 100}%`,
                        width: 'auto',
                        transform: `translate(${tx}%, ${ty}%)`,
                    }}
                />
            </div>
        );
    }
    
    // Fallback: text-based logo for brands not in sprite
    const fallbackColor = (() => {
        let hash = 0;
        for (let i = 0; i < brand.length; i++) hash = brand.charCodeAt(i) + ((hash << 5) - hash);
        const h = Math.abs(hash) % 360;
        return `hsl(${h}, 55%, 42%)`;
    })();
    
    const icon = def?.icon || brand.charAt(0).toUpperCase();
    const gradient = def?.gradient || `linear-gradient(135deg, ${fallbackColor}, ${fallbackColor}dd)`;
    const color = def?.color || fallbackColor;
    
    return (
        <div
            className={cn(
                SIZES[size],
                TEXT_SIZES[size],
                'flex items-center justify-center font-bold shrink-0 transition-all duration-200 select-none',
                muted && 'opacity-35 grayscale',
                className
            )}
            style={{
                background: muted ? '#f0f0f0' : gradient,
                color: muted ? '#aaa' : 'white',
                boxShadow: muted ? 'none' : `0 1px 3px ${color}30`,
                letterSpacing: icon.length > 1 ? '-0.5px' : '0',
            }}
            title={def ? `${def.nameHe} (${def.nameEn})` : brand}
        >
            {icon}
        </div>
    );
};

/** Inline badge: logo + brand name */
export const CarBrandBadge = ({ brand, size = 'xs', muted = false, className }: CarBrandLogoProps) => {
    const def = findBrandByName(brand);
    return (
        <div className={cn('inline-flex items-center gap-1.5 transition-all duration-200', className)}>
            <CarBrandLogo brand={brand} size={size} muted={muted} />
            <span className={cn(
                'text-[12px] font-semibold transition-colors',
                muted ? 'text-[#c7c7cc]' : 'text-[#1d1d1f]'
            )}>{def?.nameHe || brand}</span>
        </div>
    );
};