import React from 'react';
import { cn } from '@/lib/utils';
import { ALL_SUPPLIERS, GAP_LOAN_SUPPLIERS, SupplierDefinition } from '@/app/context/AgentPreferencesContext';

// Figma asset imports — real company logos
import imgPhoenix from "figma:asset/141c93b1488e42e00beff60ed6db5845e82b7dfc.png";
import imgMenora from "figma:asset/be13e77fdff23e2eca3e4b8d39a04f4980580ae3.png";
import imgMimunYashir from "figma:asset/34febba7b5d34c9c298261826951ea4db9d2529e.png";
import imgMax from "figma:asset/e32db19e45d355f873dfc757f908d47d16e51f08.png";
import imgMigdal from "figma:asset/cf92487f7c4056cf74807dfd985dd8d1c801af6b.png";
import imgHarel from "figma:asset/7ed543622b45bd97d2367c31c81bc1235263e80c.png";
import svgPaths from "../../../imports/svg-qx78isw8j7";

/** Map supplier ID → imported logo asset (undefined = use placeholder) */
const SUPPLIER_LOGOS: Record<string, string | undefined> = {
    phoenix: imgPhoenix,
    menora: imgMenora,
    mimun_yashir: imgMimunYashir,
    max: imgMax,
    migdal: imgMigdal,
    harel: imgHarel,
    // clal uses inline SVG — handled separately
};

/** Supplier IDs that use an SVG logo */
const SVG_SUPPLIERS = new Set(['clal']);

interface SupplierLogoProps {
    /** Supplier ID or SupplierDefinition object */
    supplier: string | SupplierDefinition;
    /** Size variant */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** Whether to show in muted/inactive state */
    muted?: boolean;
    /** Additional className */
    className?: string;
}

const SIZES = {
    xs: { box: 'w-10 h-10 rounded-lg', text: 'text-[10px]' },
    sm: { box: 'w-14 h-14 rounded-lg', text: 'text-[12px]' },
    md: { box: 'w-16 h-16 rounded-xl', text: 'text-[14px]' },
    lg: { box: 'w-20 h-20 rounded-xl', text: 'text-[16px]' },
};

/** Clal כלל inline SVG logo */
const ClalSvgLogo = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 112.811 126.986" fill="none" preserveAspectRatio="xMidYMid meet">
        <path d={svgPaths.p1ec5d000} fill="#2C2A33" />
        <path d={svgPaths.p29968100} fill="#2C2A33" />
        <path d={svgPaths.p25d7b900} fill="#2C2A33" />
        <path d={svgPaths.p34863300} fill="#3D6CED" />
    </svg>
);

export const SupplierLogo = ({ supplier, size = 'sm', muted = false, className }: SupplierLogoProps) => {
    const def = typeof supplier === 'string'
        ? (ALL_SUPPLIERS.find(s => s.id === supplier) || GAP_LOAN_SUPPLIERS.find(s => s.id === supplier))
        : supplier;

    if (!def) return null;

    const sizeConfig = SIZES[size];
    const logoUrl = SUPPLIER_LOGOS[def.id];
    const isSvg = SVG_SUPPLIERS.has(def.id);
    const hasLogo = !!logoUrl || isSvg;

    // Real logo (image or SVG)
    if (hasLogo) {
        return (
            <div
                className={cn(
                    sizeConfig.box,
                    'flex items-center justify-center shrink-0 overflow-hidden bg-white transition-all duration-200',
                    muted && 'opacity-35 grayscale',
                    className
                )}
                title={def.name}
            >
                {isSvg ? (
                    <ClalSvgLogo className="w-[70%] h-[70%]" />
                ) : (
                    <img
                        src={logoUrl}
                        alt={def.name}
                        className="w-full h-full object-contain p-[2px]"
                    />
                )}
            </div>
        );
    }

    // Placeholder fallback — gradient with initials
    return (
        <div
            className={cn(
                sizeConfig.box,
                sizeConfig.text,
                'flex items-center justify-center font-bold shrink-0 transition-all duration-200',
                muted && 'opacity-35 grayscale',
                className
            )}
            style={{
                background: muted ? '#f0f0f0' : def.gradient,
                color: muted ? '#aaa' : 'white',
                boxShadow: muted ? 'none' : `0 1px 3px ${def.color}30`,
            }}
            title={def.name}
        >
            {def.icon}
        </div>
    );
};

/** Inline horizontal badge — logo + name */
export const SupplierBadge = ({ supplier, muted = false, selected = false, className }: SupplierLogoProps & { selected?: boolean }) => {
    const def = typeof supplier === 'string'
        ? (ALL_SUPPLIERS.find(s => s.id === supplier) || GAP_LOAN_SUPPLIERS.find(s => s.id === supplier))
        : supplier;

    if (!def) return null;

    return (
        <div className={cn(
            'inline-flex items-center gap-1.5 transition-all duration-200',
            className
        )}>
            <SupplierLogo supplier={def} size="xs" muted={muted} />
            <span className={cn(
                'text-[12px] font-semibold transition-colors',
                muted ? 'text-[#c7c7cc]' : selected ? 'text-white' : 'text-[#1d1d1f]'
            )}>{def.name}</span>
        </div>
    );
};