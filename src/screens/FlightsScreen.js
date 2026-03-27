import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS, STATUS_COLORS } from '../theme';
import Card from '../components/Card';
import StatusPill from '../components/StatusPill';
import SectionHeader from '../components/SectionHeader';
import { FLIGHTS } from '../data/mockData';

export default function FlightsScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      <SectionHeader
        title="Upcoming flights"
        subtitle="3 flights in your itinerary"
      />

      {FLIGHTS.map((f) => (
        <Card key={f.id}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 14,
            }}
          >
            <View>
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.primary,
                }}
              >
                {f.id}
              </Text>
              <Text
                style={{
                  fontSize: 11,
                  fontFamily: FONTS.regular,
                  color: COLORS.textMuted,
                }}
              >
                {f.date}
              </Text>
            </View>
            <StatusPill
              text={f.status}
              color={STATUS_COLORS[f.statusType].text}
              bgColor={STATUS_COLORS[f.statusType].bg}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: FONTS.bold,
                  color: COLORS.text,
                }}
              >
                {f.from}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: FONTS.medium,
                  color: COLORS.textSecondary,
                }}
              >
                {f.depart}
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                marginHorizontal: 16,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: COLORS.primary,
                  }}
                />
                <View
                  style={{
                    flex: 1,
                    height: 1.5,
                    backgroundColor: COLORS.border,
                  }}
                />
                <Text>✈️</Text>
                <View
                  style={{
                    flex: 1,
                    height: 1.5,
                    backgroundColor: COLORS.border,
                  }}
                />
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    borderWidth: 1.5,
                    borderColor: COLORS.primary,
                  }}
                />
              </View>
              <Text
                style={{
                  fontSize: 11,
                  color: COLORS.textMuted,
                  marginTop: 4,
                }}
              >
                {f.duration} • {f.aircraft}
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: FONTS.bold,
                  color: COLORS.text,
                }}
              >
                {f.to}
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

          <View
            style={{
              flexDirection: 'row',
              gap: 16,
              marginTop: 14,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: COLORS.border,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              Gate {f.gate}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              Seat {f.seat}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              {f.cls}
            </Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}
