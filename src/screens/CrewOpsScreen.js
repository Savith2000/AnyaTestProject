import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS } from '../theme';
import Card from '../components/Card';
import StatusPill from '../components/StatusPill';
import SectionHeader from '../components/SectionHeader';
import { CREW_SCHEDULE } from '../data/mockData';

export default function CrewOpsScreen() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      <SectionHeader
        title="Crew operations"
        subtitle="AI-optimized scheduling for today's flights"
      />

      {/* AI Optimization summary */}
      <Card accent>
        <Text
          style={{
            fontFamily: FONTS.bold,
            color: COLORS.accent,
            fontSize: 14,
          }}
        >
          🤖 AI scheduling insight
        </Text>
        <Text
          style={{
            fontFamily: FONTS.regular,
            color: COLORS.textSecondary,
            marginTop: 6,
            fontSize: 13,
            lineHeight: 19,
          }}
        >
          J. Thompson is approaching duty hour limits. AI has flagged L.
          Park (standby) as a ready replacement for the AL-1390 leg.
          Auto-reassignment available.
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.accent,
            borderRadius: RADIUS.sm,
            paddingVertical: 10,
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontFamily: FONTS.bold,
              fontSize: 13,
            }}
          >
            Apply AI recommendation
          </Text>
        </TouchableOpacity>
      </Card>

      {/* Crew list */}
      {CREW_SCHEDULE.map((c, i) => (
        <Card key={i}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  color: COLORS.text,
                  fontSize: 15,
                }}
              >
                {c.name}
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.regular,
                  color: COLORS.textMuted,
                  fontSize: 12,
                  marginTop: 2,
                }}
              >
                {c.role}
              </Text>
            </View>
            <StatusPill
              text={c.status}
              color={
                c.statusType === 'success'
                  ? COLORS.success
                  : c.statusType === 'danger'
                  ? COLORS.danger
                  : COLORS.warning
              }
              bgColor={
                c.statusType === 'success'
                  ? COLORS.successLight
                  : c.statusType === 'danger'
                  ? COLORS.dangerLight
                  : COLORS.warningLight
              }
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              gap: 20,
              marginTop: 12,
              paddingTop: 10,
              borderTopWidth: 1,
              borderTopColor: COLORS.border,
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 10,
                  fontFamily: FONTS.medium,
                  color: COLORS.textMuted,
                  letterSpacing: 0.5,
                }}
              >
                FLIGHTS
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: FONTS.medium,
                  color: COLORS.text,
                  marginTop: 2,
                }}
              >
                {c.flights.length > 0 ? c.flights.join(', ') : '—'}
              </Text>
            </View>
            <View>
              <Text
                style={{
                  fontSize: 10,
                  fontFamily: FONTS.medium,
                  color: COLORS.textMuted,
                  letterSpacing: 0.5,
                }}
              >
                DUTY HOURS
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: FONTS.bold,
                  marginTop: 2,
                  color: c.hours >= 8.5 ? COLORS.danger : COLORS.text,
                }}
              >
                {c.hours}h / 10h max
              </Text>
            </View>
          </View>

          {/* Hours bar */}
          <View style={{ marginTop: 8 }}>
            <View
              style={{
                height: 4,
                backgroundColor: COLORS.border,
                borderRadius: 2,
              }}
            >
              <View
                style={{
                  height: 4,
                  borderRadius: 2,
                  backgroundColor:
                    c.hours >= 8.5
                      ? COLORS.danger
                      : c.hours >= 6
                      ? COLORS.warning
                      : COLORS.success,
                  width: `${(c.hours / 10) * 100}%`,
                }}
              />
            </View>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}
