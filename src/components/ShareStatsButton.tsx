import React, { useState } from 'react';
import { Modal, View, StyleSheet, ScrollView } from 'react-native';
import { IconButton, Button, Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { ShareableStatsCard } from '@/src/components/ShareableStatsCard';
import { useShareStats } from '@/src/hooks/useShareStats';
import { colors, spacing } from '@/src/theme';

interface ShareStatsButtonProps {
  myName: string;
  partnerName: string;
  myCompleted: number;
  partnerCompleted: number;
  fairnessScore: number;
  currentStreak: number;
  level: number;
  weekLabel: string;
}

export function ShareStatsButton(props: ShareStatsButtonProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const { viewRef, share } = useShareStats();

  const handleShare = async () => {
    await share();
  };

  return (
    <>
      <IconButton
        icon="share-variant"
        size={24}
        onPress={() => setVisible(true)}
        accessibilityLabel={t('shareStats.share')}
      />
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.6)' }]}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
                {t('shareStats.preview')}
              </Text>
              <IconButton icon="close" onPress={() => setVisible(false)} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
              <View style={styles.cardWrapper}>
                <ShareableStatsCard ref={viewRef} {...props} />
              </View>
            </ScrollView>

            <View style={styles.actions}>
              <Button
                mode="contained"
                onPress={handleShare}
                icon="share"
                buttonColor={colors.primary}
                textColor="#fff"
                style={styles.shareButton}
              >
                {t('shareStats.share')}
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    paddingBottom: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  cardWrapper: {
    transform: [{ scale: 0.75 }],
  },
  actions: {
    paddingHorizontal: spacing.xl,
  },
  shareButton: {
    borderRadius: 12,
  },
});
