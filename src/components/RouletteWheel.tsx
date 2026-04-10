import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, G, Text as SvgText } from 'react-native-svg';
import { colors } from '@/src/theme';

const SEGMENT_COLORS = [
  colors.primary,
  colors.secondary,
  colors.indigo,
  colors.amber,
  colors.success,
  colors.purple,
  colors.pink,
  colors.warning,
];

interface RouletteWheelProps {
  labels: string[];
  size?: number;
  rotation: number; // degrees (animated externally)
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export function RouletteWheel({ labels, size = 280, rotation }: RouletteWheelProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  const count = labels.length;
  const segmentAngle = 360 / count;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Pointer triangle at top */}
      <View style={styles.pointer}>
        <Svg width={20} height={16} viewBox="0 0 20 16">
          <Path d="M10 16 L0 0 L20 0 Z" fill={colors.primary} />
        </Svg>
      </View>
      <Svg width={size} height={size} style={{ transform: [{ rotate: `${rotation}deg` }] }}>
        <G>
          {labels.map((label, i) => {
            const startAngle = i * segmentAngle;
            const endAngle = startAngle + segmentAngle;
            const d = arcPath(cx, cy, r, startAngle, endAngle);
            const midAngle = startAngle + segmentAngle / 2;
            const textR = r * 0.6;
            const textPos = polarToCartesian(cx, cy, textR, midAngle);

            return (
              <G key={i}>
                <Path
                  d={d}
                  fill={SEGMENT_COLORS[i % SEGMENT_COLORS.length]}
                  stroke="#fff"
                  strokeWidth={2}
                />
                <SvgText
                  x={textPos.x}
                  y={textPos.y}
                  fill="#fff"
                  fontSize={Math.min(12, 120 / count)}
                  fontWeight="600"
                  textAnchor="middle"
                  alignmentBaseline="central"
                  rotation={midAngle}
                  origin={`${textPos.x}, ${textPos.y}`}
                >
                  {label.length > 12 ? label.slice(0, 11) + '…' : label}
                </SvgText>
              </G>
            );
          })}
        </G>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointer: {
    position: 'absolute',
    top: -8,
    zIndex: 10,
    alignSelf: 'center',
  },
});
