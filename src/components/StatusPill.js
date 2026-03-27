import React from 'react';
import { View, Text } from 'react-native';
import { RADIUS, FONTS } from '../theme';

export default function StatusPill({ text, color, bgColor }) {
  return (
    <View
      style={{
        backgroundColor: bgColor,
        paddingHorizontal: 14,
        paddingVertical: 5,
        borderRadius: RADIUS.pill,
      }}
    >
      <Text style={{ color, fontSize: 12, fontFamily: FONTS.bold }}>
        {text}
      </Text>
    </View>
  );
}
