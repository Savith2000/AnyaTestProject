import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS } from '../theme';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { FLIGHTS } from '../data/mockData';

export default function TrackerScreen() {
  const f = FLIGHTS[0];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      <SectionHeader
        title="Flight tracker"
        subtitle={`${f.id} • ${f.fromCity} → ${f.toCity}`}
      />

      <Card>
        {/* Visual flight path */}
        <View style={{ marginVertical: 20 }}>
          {/* Airport codes */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontSize: 22,
                fontFamily: FONTS.bold,
                color: COLORS.text,
              }}
            >
              {f.from}
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontFamily: FONTS.bold,
                color: COLORS.text,
              }}
            >
              {f.to}
            </Text>
          </View>

          {/* Flight path bar */}
          <View style={{ height: 40, justifyContent: 'center' }}>
            {/* Track background */}
            <View
              style={{
                height: 4,
                backgroundColor: COLORS.border,
                borderRadius: 2,
              }}
            />
            {/* Progress fill */}
            <View
              style={{
                position: 'absolute',
                left: 0,
                top: 18,
                height: 4,
                borderRadius: 2,
                backgroundColor: COLORS.primary,
                width: `${f.progress * 100}%`,
              }}
            />
            {/* Origin dot */}
            <View
              style={{
                position: 'absolute',
                left: -5,
                top: 13,
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor: COLORS.primary,
              }}
            />
            {/* Plane at progress point */}
            <View
              style={{
                position: 'absolute',
                left: `${f.progress * 100 - 4}%`,
                top: 4,
                backgroundColor: COLORS.accent,
                width: 32,
                height: 32,
                borderRadius: 16,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: COLORS.accent,
                shadowOpacity: 0.4,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Text style={{ fontSize: 16 }}>✈️</Text>
            </View>
            {/* Destination dot */}
            <View
              style={{
                position: 'absolute',
                right: -5,
                top: 13,
                width: 14,
                height: 14,
                borderRadius: 7,
                borderWidth: 3,
                borderColor: COLORS.primary,
                backgroundColor: COLORS.bg,
              }}
            />
          </View>

          {/* Time labels */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 8,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontFamily: FONTS.medium,
                color: COLORS.textSecondary,
              }}
            >
              {f.depart}
            </Text>
            <Text
              style={{
                fontSize: 13,
                fontFamily: FONTS.medium,
                color: COLORS.textSecondary,
              }}
            >
              {f.arrive}
            </Text>
          </View>
        </View>
      </Card>

      {/* Live stats grid */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {[
          { label: 'Status', value: f.status, color: COLORS.success },
          { label: 'Altitude', value: '36,000 ft' },
          { label: 'Ground speed', value: '547 mph' },
          { label: 'ETA', value: f.arrive },
          { label: 'Elapsed', value: '3h 25m' },
          { label: 'Remaining', value: '1h 50m' },
          { label: 'Heading', value: '274° W' },
          { label: 'Temp outside', value: '-56°F' },
        ].map((stat) => (
          <View
            key={stat.label}
            style={{
              width: '47%',
              backgroundColor: COLORS.card,
              borderRadius: RADIUS.md,
              padding: SPACE.md,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontFamily: FONTS.medium,
                color: COLORS.textMuted,
                letterSpacing: 0.5,
              }}
            >
              {stat.label.toUpperCase()}
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontFamily: FONTS.bold,
                marginTop: 4,
                color: stat.color || COLORS.text,
              }}
            >
              {stat.value}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
