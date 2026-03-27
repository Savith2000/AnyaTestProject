import React from 'react';
import { View, Text } from 'react-native';
import { SPACE, FONTS, COLORS } from '../theme';

export default function SectionHeader({ title, subtitle }) {
  return (
    <View style={{ marginTop: SPACE.xl, marginBottom: SPACE.md }}>
      <Text
        style={{
          fontSize: 20,
          fontFamily: FONTS.bold,
          color: COLORS.text,
        }}
      >
        {title}
      </Text>
      {subtitle && (
        <Text
          style={{
            fontSize: 13,
            fontFamily: FONTS.regular,
            color: COLORS.textSecondary,
            marginTop: 2,
          }}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );
}
