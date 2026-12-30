import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import type { TabId } from '@/i18n/tabs';
import { useAppTheme } from '@/providers/AppThemeProvider';
import { brand } from '@/theme';

type DrawingColors = { ink: string; paper: string };
const green = brand.accent;

function Calendar({ ink, paper }: DrawingColors) {
  return (
    <>
      <G transform="rotate(-7 138 100)">
        <Rect x={76} y={49} width={127} height={110} rx={15} fill={ink} />
        <Rect x={71} y={43} width={127} height={110} rx={15} fill={paper} />
        <Path d="M71 73V58a15 15 0 0 1 15-15h97a15 15 0 0 1 15 15v15Z" fill={ink} />
        <Path d="M99 33v20m71-20v20" strokeWidth={8} />
        <Path d="M99 37v15m71-15v15" stroke={green} />
        <G fill={ink} stroke="none" opacity={0.32}>
          {[89, 114, 139, 164].map((x) => (
            <Rect key={x} x={x} y={88} width={14} height={12} rx={3} />
          ))}
          <Rect x={89} y={113} width={14} height={12} rx={3} />
          <Rect x={114} y={113} width={14} height={12} rx={3} />
        </G>
      </G>
      <Circle cx={184} cy={136} r={31} fill={green} />
      <Path d="m169 136 10 10 20-22" stroke={brand.onAccent} strokeWidth={6} />
    </>
  );
}

function Notebook({ ink, paper }: DrawingColors) {
  return (
    <G transform="rotate(-11 135 98)">
      <Rect x={84} y={34} width={100} height={130} rx={12} fill={ink} />
      <Rect x={84} y={29} width={100} height={126} rx={12} fill={paper} />
      <Path d="M100 30v124" />
      <Path d="M151 29h17v39l-8.5-7-8.5 7Z" fill={green} />
      <Path d="M117 81h41m-41 15h28m-28 15h34" opacity={0.55} />
      <G transform="rotate(43 185 119)">
        <Rect x={176} y={66} width={18} height={82} rx={5} fill={green} />
        <Path d="M176 81h18M176 145l9 20 9-20Z" fill={paper} />
      </G>
    </G>
  );
}

function Wallet({ ink, paper }: DrawingColors) {
  return (
    <>
      <Path d="M72 84Q72 72 84 68l80-27q10-3 13 7l9 30" fill={ink} />
      <G transform="rotate(10 147 67)">
        <Rect x={102} y={35} width={93} height={67} rx={5} fill={green} />
        <Circle cx={149} cy={66} r={16} />
        <Path d="M114 47h9m51 0h9" />
      </G>
      <Rect x={72} y={74} width={134} height={82} rx={14} fill={paper} />
      <Path d="M206 96h-30a14 14 0 0 0 0 28h30q5 0 5-5v-18q0-5-5-5Z" fill={ink} />
      <Circle cx={178} cy={110} r={4} fill={green} stroke="none" />
      <Path d="M86 86h104m-104 57h104" strokeDasharray="4 7" strokeWidth={2} opacity={0.5} />
    </>
  );
}

function Chart({ ink, paper }: DrawingColors) {
  return (
    <>
      <Rect x={80} y={111} width={29} height={45} rx={6} fill={paper} />
      <Rect x={126} y={88} width={29} height={68} rx={6} fill={green} />
      <Rect x={172} y={66} width={29} height={90} rx={6} fill={ink} />
      <Path d="M65 156h150M78 91l42-35 25 7 39-35m-26 1 26-1-2 26" />
      <Circle cx={120} cy={56} r={6} fill={green} />
    </>
  );
}

function Controls({ ink, paper }: DrawingColors) {
  return (
    <G transform="rotate(-6 140 98)">
      <Rect x={81} y={49} width={126} height={110} rx={17} fill={ink} />
      <Rect x={74} y={42} width={126} height={110} rx={17} fill={paper} />
      <Path d="M94 69h86M94 97h86M94 125h86" />
      <Circle cx={118} cy={69} r={10} fill={green} />
      <Circle cx={159} cy={97} r={10} fill={ink} />
      <Circle cx={132} cy={125} r={10} fill={green} />
    </G>
  );
}

const illustrations = {
  today: Calendar,
  journal: Notebook,
  finance: Wallet,
  insights: Chart,
  settings: Controls,
};

export function TabIllustration({ tab }: { tab: TabId }) {
  const { dark, palette } = useAppTheme();
  const Illustration = illustrations[tab];
  const ink = dark ? palette.detail : brand.primary;

  return (
    <Svg width="100%" height="100%" viewBox="0 0 280 196">
      <Path
        d="M42 121C32 72 82 61 110 38c48-40 118-16 128 43 11 62-42 90-104 89-41 0-84-8-92-49Z"
        fill={palette.illustration}
      />
      <Ellipse cx={142} cy={164} rx={84} ry={7} fill={ink} opacity={0.16} />
      <G strokeLinecap="round" strokeLinejoin="round" fill="none">
        <G stroke={palette.detail} strokeWidth={3}>
          <Path d="M59 48v16m-8-8h16m161 65v12m-6-6h12" />
          <Circle cx={35} cy={107} r={4} />
        </G>
        <Path d="M220 35q1 11 11 12-10 1-11 12-1-11-11-12 10-1 11-12Z" fill={green} />
        <G stroke={ink} strokeWidth={3.5}>
          <Illustration ink={ink} paper={palette.surface} />
        </G>
      </G>
    </Svg>
  );
}
