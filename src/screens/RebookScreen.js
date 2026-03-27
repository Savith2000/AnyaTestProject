import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, SPACE, RADIUS } from '../theme';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { REBOOK_OPTIONS } from '../data/mockData';

export default function RebookScreen() {
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      contentContainerStyle={{ padding: SPACE.lg }}
    >
      {/* Alert banner */}
      <Card
        style={{
          backgroundColor: COLORS.dangerLight,
          borderLeftWidth: 4,
          borderLeftColor: COLORS.danger,
        }}
      >
        <Text
          style={{
            fontFamily: FONTS.bold,
            color: COLORS.danger,
            fontSize: 14,
          }}
        >
          Connection at risk
        </Text>
        <Text
          style={{
            fontFamily: FONTS.regular,
            color: COLORS.textSecondary,
            marginTop: 4,
            fontSize: 13,
            lineHeight: 19,
          }}
        >
          AL-1390 (LAX→ORD) is delayed 45 min. Your connecting flight AL-5510
          (ORD→BOS) may be missed.
        </Text>
      </Card>

      <SectionHeader
        title="Rebooking options"
        subtitle="ORD → BOS — all at no extra cost"
      />

      {REBOOK_OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          onPress={() => {
            setSelected(opt.id);
            setConfirmed(false);
          }}
          style={{
            backgroundColor: COLORS.card,
            borderRadius: RADIUS.lg,
            padding: SPACE.lg,
            marginBottom: SPACE.sm,
            borderWidth: selected === opt.id ? 2 : 1,
            borderColor:
              selected === opt.id ? COLORS.primary : COLORS.border,
          }}
        >
          {opt.recommended && (
            <View
              style={{
                backgroundColor: COLORS.accentLight,
                paddingHorizontal: 10,
                paddingVertical: 3,
                borderRadius: RADIUS.pill,
                alignSelf: 'flex-start',
                marginBottom: 8,
              }}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontFamily: FONTS.bold,
                  color: COLORS.accent,
                }}
              >
                Recommended
              </Text>
            </View>
          )}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text
              style={{
                fontFamily: FONTS.bold,
                color: COLORS.primary,
                fontSize: 15,
              }}
            >
              {opt.id}
            </Text>
            <Text
              style={{
                fontFamily: FONTS.bold,
                color: COLORS.success,
                fontSize: 13,
              }}
            >
              {opt.price}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: FONTS.regular,
              color: COLORS.textSecondary,
              marginTop: 6,
              fontSize: 13,
            }}
          >
            Departs {opt.depart} → Arrives {opt.arrive}
          </Text>
          <Text
            style={{
              fontFamily: FONTS.regular,
              color: COLORS.textMuted,
              fontSize: 12,
              marginTop: 2,
            }}
          >
            {opt.seats} seats left
          </Text>
        </TouchableOpacity>
      ))}

      {selected && !confirmed && (
        <TouchableOpacity
          onPress={() => setConfirmed(true)}
          style={{
            backgroundColor: COLORS.primary,
            borderRadius: RADIUS.md,
            padding: 16,
            alignItems: 'center',
            marginTop: SPACE.md,
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontFamily: FONTS.bold,
              fontSize: 15,
            }}
          >
            Confirm rebooking → {selected}
          </Text>
        </TouchableOpacity>
      )}

      {confirmed && (
        <Card
          style={{
            backgroundColor: COLORS.successLight,
            marginTop: SPACE.md,
          }}
        >
          <Text
            style={{
              fontFamily: FONTS.bold,
              color: COLORS.success,
              fontSize: 16,
              textAlign: 'center',
            }}
          >
            ✓ Rebooked successfully
          </Text>
          <Text
            style={{
              fontFamily: FONTS.regular,
              color: COLORS.textSecondary,
              textAlign: 'center',
              marginTop: 6,
              fontSize: 13,
            }}
          >
            You're on {selected} now. Updated boarding pass sent to your
            email.
          </Text>
        </Card>
      )}
    </ScrollView>
  );
}
