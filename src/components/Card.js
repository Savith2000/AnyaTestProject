import React from 'react';
import { View } from 'react-native';
import { COLORS, RADIUS, SPACE } from '../theme';

export default function Card({ children, style, accent }) {
  return (
    <View
      style={[
        {
          backgroundColor: accent ? COLORS.cardAlt : COLORS.card,
          borderRadius: RADIUS.lg,
          padding: SPACE.lg,
          marginBottom: SPACE.md,
          shadowColor: COLORS.shadow,
          shadowOpacity: 1,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 4 },
          elevation: 3,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
