import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS } from '../theme';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { USER } from '../data/mockData';

export default function ProfileScreen() {
  const progress = USER.points / USER.nextTierAt;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      {/* Avatar + name */}
      <View style={{ alignItems: 'center', paddingVertical: SPACE.xl }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: COLORS.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontFamily: FONTS.bold,
              color: '#fff',
            }}
          >
            SC
          </Text>
        </View>
        <Text
          style={{
            fontSize: 22,
            fontFamily: FONTS.bold,
            color: COLORS.text,
            marginTop: 12,
          }}
        >
          {USER.fullName}
        </Text>
        <View
          style={{
            backgroundColor: COLORS.accentLight,
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: RADIUS.pill,
            marginTop: 8,
          }}
        >
          <Text
            style={{
              fontFamily: FONTS.bold,
              color: COLORS.accent,
            }}
          >
            ⭐ {USER.tier} Member
          </Text>
        </View>
      </View>

      {/* Points card */}
      <Card accent>
        <Text
          style={{
            fontSize: 11,
            fontFamily: FONTS.medium,
            color: COLORS.textMuted,
            letterSpacing: 1,
          }}
        >
          TOTAL POINTS
        </Text>
        <Text
          style={{
            fontSize: 40,
            fontFamily: FONTS.bold,
            color: COLORS.accent,
            marginTop: 4,
          }}
        >
          {USER.points.toLocaleString()}
        </Text>

        <View style={{ marginTop: 16 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 6,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.regular,
                color: COLORS.textMuted,
              }}
            >
              Progress to {USER.nextTier}
            </Text>
            <Text
              style={{
                fontSize: 11,
                fontFamily: FONTS.bold,
                color: COLORS.accent,
              }}
            >
              {Math.round(progress * 100)}%
            </Text>
          </View>
          <View
            style={{
              height: 8,
              backgroundColor: COLORS.border,
              borderRadius: 4,
            }}
          >
            <View
              style={{
                height: 8,
                borderRadius: 4,
                backgroundColor: COLORS.accent,
                width: `${progress * 100}%`,
              }}
            />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: FONTS.regular,
              color: COLORS.textMuted,
              marginTop: 6,
            }}
          >
            {(USER.nextTierAt - USER.points).toLocaleString()} points to
            go — about 1 round trip away
          </Text>
        </View>
      </Card>

      {/* Tier perks */}
      <SectionHeader title="Your Gold perks" />
      <Card>
        {[
          { icon: '🎫', perk: 'Priority boarding on all flights' },
          { icon: '🧳', perk: '1 free checked bag' },
          { icon: '🛋', perk: 'Lounge access at domestic hubs' },
          { icon: '✨', perk: '2x points on partner hotels' },
          {
            icon: '💺',
            perk: 'Free seat upgrades when available',
          },
          { icon: '📞', perk: 'Priority customer support line' },
        ].map((item, i) => (
          <View
            key={i}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 10,
              borderBottomWidth: i < 5 ? 1 : 0,
              borderBottomColor: COLORS.border,
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 12 }}>
              {item.icon}
            </Text>
            <Text
              style={{
                fontFamily: FONTS.regular,
                color: COLORS.text,
                fontSize: 14,
              }}
            >
              {item.perk}
            </Text>
          </View>
        ))}
      </Card>

      {/* Point earning tips */}
      <SectionHeader title="Earn faster" />
      <Card accent>
        <Text
          style={{
            fontFamily: FONTS.bold,
            color: COLORS.text,
            fontSize: 14,
            marginBottom: 8,
          }}
        >
          💡 AI-personalized tips
        </Text>
        <Text
          style={{
            fontFamily: FONTS.regular,
            color: COLORS.textSecondary,
            fontSize: 13,
            lineHeight: 20,
          }}
        >
          Book your LAX→ORD return with the AeroLink credit card to earn
          3x points. That's ~2,400 points — enough to hit Platinum this
          month.
        </Text>
      </Card>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}
