import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS, STATUS_COLORS } from '../theme';
import Card from '../components/Card';
import StatusPill from '../components/StatusPill';
import SectionHeader from '../components/SectionHeader';
import { USER, FLIGHTS, NOTIFICATIONS } from '../data/mockData';

const NOTIF_COLORS = {
  delay: COLORS.danger,
  gate: COLORS.warning,
  info: COLORS.primary,
  warning: COLORS.accent,
};

export default function HomeScreen({ navigation }) {
  const f = FLIGHTS[0];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      {/* Greeting */}
      <View style={{ marginBottom: SPACE.lg }}>
        <Text
          style={{
            fontSize: 15,
            fontFamily: FONTS.regular,
            color: COLORS.textSecondary,
          }}
        >
          Good morning,
        </Text>
        <Text
          style={{
            fontSize: 28,
            fontFamily: FONTS.bold,
            color: COLORS.text,
          }}
        >
          {USER.name} ☀️
        </Text>
      </View>

      {/* Points strip */}
      <Card accent>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.medium,
                color: COLORS.textMuted,
                letterSpacing: 1,
              }}
            >
              AEROLINK POINTS
            </Text>
            <Text
              style={{
                fontSize: 32,
                fontFamily: FONTS.bold,
                color: COLORS.accent,
              }}
            >
              {USER.points.toLocaleString()}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: COLORS.accentLight,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: RADIUS.pill,
            }}
          >
            <Text
              style={{
                fontFamily: FONTS.bold,
                color: COLORS.accent,
                fontSize: 13,
              }}
            >
              ⭐ {USER.tier}
            </Text>
          </View>
        </View>
        {/* Progress bar */}
        <View style={{ marginTop: 16 }}>
          <View
            style={{
              height: 6,
              backgroundColor: COLORS.border,
              borderRadius: 3,
            }}
          >
            <View
              style={{
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                width: `${(USER.points / USER.nextTierAt) * 100}%`,
              }}
            />
          </View>
          <Text
            style={{
              fontSize: 11,
              fontFamily: FONTS.regular,
              color: COLORS.textMuted,
              marginTop: 4,
            }}
          >
            {(USER.nextTierAt - USER.points).toLocaleString()} pts to{' '}
            {USER.nextTier}
          </Text>
        </View>
      </Card>

      {/* Next flight */}
      <SectionHeader title="Next flight" />
      <Card>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontFamily: FONTS.bold,
              color: COLORS.primary,
              fontSize: 14,
            }}
          >
            {f.id}
          </Text>
          <StatusPill
            text={f.status}
            color={STATUS_COLORS[f.statusType].text}
            bgColor={STATUS_COLORS[f.statusType].bg}
          />
        </View>

        {/* Route display */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ alignItems: 'center', width: 70 }}>
            <Text
              style={{
                fontSize: 26,
                fontFamily: FONTS.bold,
                color: COLORS.text,
              }}
            >
              {f.from}
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              {f.fromCity}
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: FONTS.medium,
                color: COLORS.textSecondary,
                marginTop: 4,
              }}
            >
              {f.depart}
            </Text>
          </View>
          <View
            style={{ flex: 1, alignItems: 'center', paddingHorizontal: 12 }}
          >
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
                marginBottom: 6,
              }}
            >
              {f.duration}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
              }}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.primary,
                }}
              />
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: COLORS.border,
                  marginHorizontal: 4,
                }}
              >
                <View
                  style={{
                    height: 2,
                    backgroundColor: COLORS.primary,
                    width: '65%',
                    borderRadius: 1,
                  }}
                />
              </View>
              <Text style={{ fontSize: 14 }}>✈️</Text>
              <View
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: COLORS.border,
                  marginHorizontal: 4,
                }}
              />
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  borderWidth: 2,
                  borderColor: COLORS.primary,
                }}
              />
            </View>
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
                marginTop: 6,
              }}
            >
              {f.aircraft}
            </Text>
          </View>
          <View style={{ alignItems: 'center', width: 70 }}>
            <Text
              style={{
                fontSize: 26,
                fontFamily: FONTS.bold,
                color: COLORS.text,
              }}
            >
              {f.to}
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              {f.toCity}
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: FONTS.medium,
                color: COLORS.textSecondary,
                marginTop: 4,
              }}
            >
              {f.arrive}
            </Text>
          </View>
        </View>

        {/* Flight meta */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: 20,
            paddingTop: 16,
            borderTopWidth: 1,
            borderTopColor: COLORS.border,
          }}
        >
          {[
            { label: 'Date', value: f.date },
            { label: 'Gate', value: f.gate },
            { label: 'Seat', value: f.seat },
            { label: 'Class', value: f.cls },
          ].map((item) => (
            <View key={item.label} style={{ alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 10,
                  fontFamily: FONTS.medium,
                  color: COLORS.textMuted,
                  letterSpacing: 0.5,
                }}
              >
                {item.label.toUpperCase()}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: FONTS.bold,
                  color: COLORS.text,
                  marginTop: 2,
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Notifications */}
      <SectionHeader
        title="Notifications"
        subtitle="Real-time updates on your flights"
      />
      {NOTIFICATIONS.map((n) => (
        <View
          key={n.id}
          style={{
            backgroundColor: COLORS.card,
            borderRadius: RADIUS.md,
            padding: SPACE.md,
            marginBottom: SPACE.sm,
            borderLeftWidth: 4,
            borderLeftColor: NOTIF_COLORS[n.type],
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 4,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontFamily: FONTS.bold,
                color: COLORS.primary,
              }}
            >
              {n.flight}
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              {n.time}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 13,
              fontFamily: FONTS.regular,
              color: COLORS.textSecondary,
              lineHeight: 19,
            }}
          >
            {n.msg}
          </Text>
        </View>
      ))}

      {/* Quick Actions */}
      <SectionHeader title="Quick actions" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {[
          { label: 'Track Flight', icon: '📍', screen: 'Tracker' },
          { label: 'Rebook', icon: '🔄', screen: 'Rebook' },
          { label: 'AI Assistant', icon: '💬', screen: 'AI Chat' },
          { label: 'Crew Ops', icon: '👥', screen: 'CrewOps' },
        ].map((a) => (
          <TouchableOpacity
            key={a.label}
            onPress={() => navigation.navigate(a.screen)}
            style={{
              width: '47%',
              backgroundColor: COLORS.card,
              borderRadius: RADIUS.lg,
              padding: 20,
              alignItems: 'center',
              shadowColor: COLORS.shadow,
              shadowOpacity: 1,
              shadowRadius: 8,
              elevation: 2,
            }}
          >
            <Text style={{ fontSize: 28 }}>{a.icon}</Text>
            <Text
              style={{
                marginTop: 8,
                fontFamily: FONTS.medium,
                color: COLORS.text,
                fontSize: 13,
              }}
            >
              {a.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}
