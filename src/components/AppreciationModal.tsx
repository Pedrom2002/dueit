import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Portal, Modal, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useAppreciation } from '@/src/hooks/useAIAssistant';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius } from '@/src/theme';

interface AppreciationModalProps {
  visible: boolean;
  onDismiss: () => void;
  taskTitle: string;
  completedBy: string;
}

export function AppreciationModal({
  visible,
  onDismiss,
  taskTitle,
  completedBy,
}: AppreciationModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const { generate, message, isGenerating } = useAppreciation();

  useEffect(() => {
    if (visible && taskTitle) {
      generate({ taskTitle, completedBy });
    }
  }, [visible, taskTitle, completedBy, generate]);

  const handleSend = () => {
    showToast(t('aiAssistant.appreciationSent'));
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[
          styles.modal,
          { backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF' },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Animated.View entering={ZoomIn.duration(400).delay(100)}>
            <View style={[styles.emojiCircle, { backgroundColor: colors.secondary + '15' }]}>
              {message?.emoji ? (
                <Text style={styles.emoji}>{message.emoji}</Text>
              ) : (
                <MaterialCommunityIcons name="heart-outline" size={28} color={colors.secondary} />
              )}
            </View>
          </Animated.View>
          <Text
            variant="titleMedium"
            style={{
              color: theme.colors.onSurface,
              fontWeight: '600',
              marginTop: spacing.md,
              textAlign: 'center',
            }}
          >
            {t('aiAssistant.appreciationTitle')}
          </Text>
          <Text
            variant="bodySmall"
            style={{
              color: theme.colors.onSurfaceVariant,
              textAlign: 'center',
              marginTop: spacing.xs,
            }}
          >
            {completedBy} — {taskTitle}
          </Text>
        </View>

        {/* Message */}
        {message && (
          <Animated.View entering={FadeIn.duration(300).delay(200)}>
            <View
              style={[
                styles.messageBox,
                {
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.03)' : 'rgba(236,72,153,0.04)',
                },
              ]}
            >
              <Text
                variant="bodyLarge"
                style={{ color: theme.colors.onSurface, lineHeight: 24, textAlign: 'center' }}
              >
                {message.message}
              </Text>
            </View>
          </Animated.View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={handleSend}
            loading={isGenerating}
            disabled={isGenerating || !message}
            icon="send"
            style={styles.sendBtn}
            labelStyle={{ fontWeight: '600' }}
          >
            {t('aiAssistant.appreciationSend')}
          </Button>
          <Button mode="text" onPress={onDismiss}>
            {t('common.cancel')}
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    marginHorizontal: spacing.xl,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
  },
  header: {
    alignItems: 'center',
  },
  emojiCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 32,
  },
  messageBox: {
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  actions: {
    marginTop: spacing.lg,
    gap: spacing.xs,
  },
  sendBtn: {
    borderRadius: borderRadius.md,
  },
});
