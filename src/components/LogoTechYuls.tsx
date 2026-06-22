import React from 'react';

interface LogoTechYulsProps {
  className?: string;
  size?: number; // width and height of the bounding box
  variant?: 'light' | 'dark' | 'color'; // light has white circles on transparent, dark has black/gray circles, color has royal blue/white combo
}

export const LogoTechYuls: React.FC<LogoTechYulsProps> = ({
  className = '',
  size = 40,
  variant = 'color'
}) => {
  // Circles positioned in a 4x4 matrix grid structure to form a perfect "T"
  // Horizontal Top: Row 0 -> Cols: 0, 1, 2, 3 (4 circles)
  // Vertical Stem: Cols: aligned nicely. If top has 4 circles, the stem fits between col 1 and 2,
  // or centered. Formally, we can place them at:
  // (x: 15, y: 15), (x: 45, y: 15), (x: 75, y: 15), (x: 105, y: 15) for top row
  // For the stem, if it is centered under the 4-bar, the x-coord is the exact middle of the 120 width:
  // middle is 60! So we place stem circles at:
  // (x: 60, y: 45), (x: 60, y: 75), (x: 60, y: 105)
  // This forms a perfect symmetrical "T" with concentric circles just like in the user's logo picture!
  
  const circleColor = variant === 'light' ? '#FFFFFF' : variant === 'dark' ? '#1E293B' : '#FFFFFF';
  const innerRingColor = variant === 'light' ? 'rgba(255,255,255,0.7)' : variant === 'dark' ? '#475569' : '#FFFFFF';
  const bgFill = variant === 'color' ? '#0046C4' : 'transparent'; // Solid Royal Blue matching the user uploaded logo image
  
  // Outer circle radius: R=11, Inner dot radius r=6. Ring circles are beautiful!
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={`${className} overflow-visible`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background if 'color' */}
      {variant === 'color' && (
        <rect width="120" height="120" rx="16" fill={bgFill} />
      )}
      
      {/* Horizontal Bar (Top) */}
      {/* Circle 1 */}
      <circle cx="21" cy="28" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="21" cy="28" r="5" fill={circleColor} />
      
      {/* Circle 2 */}
      <circle cx="47" cy="28" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="47" cy="28" r="5" fill={circleColor} />
      
      {/* Circle 3 */}
      <circle cx="73" cy="28" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="73" cy="28" r="5" fill={circleColor} />
      
      {/* Circle 4 */}
      <circle cx="99" cy="28" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="99" cy="28" r="5" fill={circleColor} />
      
      {/* Vertical Stem - uniform spacing (26px step: 28, 54, 80, 106) */}
      {/* Stem Circle 1 */}
      <circle cx="60" cy="54" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="60" cy="54" r="5" fill={circleColor} />
      
      {/* Stem Circle 2 */}
      <circle cx="60" cy="80" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="60" cy="80" r="5" fill={circleColor} />
      
      {/* Stem Circle 3 */}
      <circle cx="60" cy="106" r="11" fill="none" stroke={circleColor} strokeWidth="2.5" />
      <circle cx="60" cy="106" r="5" fill={circleColor} />
    </svg>
  );
};
