import React, { useCallback, useRef, useState } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, TextInput, IconButton, useTheme, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { useHouseChat } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import { hapticLight, hapticError } from '@/src/utils/haptics';
import type { ChatMessage, ChatAction } from '@/src/services/aiAssistantService';

/** Single chat bubble with asymmetric corners (AI vs User). */
function ChatBubble({ message, isLast }: { message: ChatMessage; isLast: boolean }) {
  const theme = useTheme();
  const isUser = message.role === 'user';

  return (
    <Animated.View
      entering={isLast ? FadeInUp.duration(300).springify().damping(18) : undefined}
      style={[styles.bubbleRow, isUser ? styles.userRow : styles.assistantRow]}
    >
      {/* Avatar for assistant */}
      {!isUser && (
        <View style={[styles.avatar, { backgroundColor: colors.primary + '15' }]}>
          <MaterialCommunityIcons name="robot-happy-outline" size={18} color={colors.primary} />
        </View>
      )}

      <View
        style={[
          styles.bubble,
          isUser
            ? [styles.userBubble, { backgroundColor: colors.primary }]
            : [
                styles.assistantBubble,
                {
                  backgroundColor: theme.dark
                    ? colors.dark.surfaceElevated
                    : colors.light.surfaceElevated,
                  borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(99,102,241,0.08)',
                  borderWidth: 1,
                },
              ],
        ]}
      >
        <Text
          variant="bodyMedium"
          style={{
            color: isUser ? '#FFFFFF' : theme.colors.onSurface,
            lineHeight: 21,
          }}
        >
          {message.content}
        </Text>
      </View>
    </Animated.View>
  );
}

/** Single pulsing dot — animation runs entirely on UI thread. */
function PulsingDot({ delay, color }: { delay: number; color: string }) {
  const opacity = useSharedValue(0.3);

  React.useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(withTiming(1, { duration: 400 }), withTiming(0.3, { duration: 400 })),
        -1, // infinite
      ),
    );
  }, [delay, opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

/** Animated typing dots with staggered pulse. */
function TypingIndicator() {
  const theme = useTheme();
  const dotColor = theme.colors.onSurfaceVariant;
  return (
    <Animated.View entering={FadeIn.duration(200)} style={[styles.bubbleRow, styles.assistantRow]}>
      <View style={[styles.avatar, { backgroundColor: colors.primary + '15' }]}>
        <MaterialCommunityIcons name="robot-happy-outline" size={18} color={colors.primary} />
      </View>
      <View
        style={[
          styles.bubble,
          styles.assistantBubble,
          {
            backgroundColor: theme.dark
              ? colors.dark.surfaceElevated
              : colors.light.surfaceElevated,
            borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(99,102,241,0.08)',
            borderWidth: 1,
          },
        ]}
      >
        <View style={styles.dots}>
          <PulsingDot delay={0} color={dotColor} />
          <PulsingDot delay={150} color={dotColor} />
          <PulsingDot delay={300} color={dotColor} />
        </View>
      </View>
    </Animated.View>
  );
}

/** Action labels for the confirmation panel. */
function actionLabel(
  action: ChatAction,
  t: (key: string, opts?: Record<string, unknown>) => string,
): string {
  switch (action.type) {
    case 'create_task':
      return t('aiAssistant.actionCreate', { title: action.title });
    case 'edit_task':
      return t('aiAssistant.actionEdit', { title: action.taskId });
    case 'delete_task':
      return t('aiAssistant.actionDelete', { title: action.title });
    case 'complete_task':
      return t('aiAssistant.actionComplete', { title: action.title });
    case 'reopen_task':
      return t('aiAssistant.actionReopen', { title: action.title });
  }
}

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
const ACTION_ICONS: Record<ChatAction['type'], IconName> = {
  create_task: 'plus-circle-outline',
  edit_task: 'pencil-outline',
  delete_task: 'delete-outline',
  complete_task: 'check-circle-outline',
  reopen_task: 'refresh',
};

export default function AIChatScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { send, history, isLoading, pendingActions, confirmActions, dismissActions } =
    useHouseChat();
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    hapticLight();
    send(trimmed);
    setInput('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 150);
  }, [input, isLoading, send]);

  const handleConfirm = useCallback(() => {
    hapticLight();
    confirmActions();
  }, [confirmActions]);

  const handleDismissActions = useCallback(() => {
    hapticError();
    dismissActions();
  }, [dismissActions]);

  const allMessages: ChatMessage[] =
    history.length > 0 ? history : [{ role: 'assistant', content: t('aiAssistant.chatWelcome') }];

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: t('aiAssistant.chatTitle'),
          headerStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <KeyboardAvoidingView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={insets.top + 56}
      >
        <FlatList
          ref={flatListRef}
          data={allMessages}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item, index }) => (
            <ChatBubble message={item} isLast={index === allMessages.length - 1} />
          )}
          contentContainerStyle={styles.list}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={isLoading ? <TypingIndicator /> : null}
        />

        {/* Action confirmation panel */}
        {pendingActions && pendingActions.length > 0 && (
          <Animated.View
            entering={FadeInUp.duration(250)}
            style={[
              styles.actionsPanel,
              {
                backgroundColor: theme.dark
                  ? colors.dark.surfaceElevated
                  : colors.light.surfaceElevated,
                borderTopColor: theme.dark ? 'rgba(255,255,255,0.08)' : colors.primary + '20',
              },
            ]}
          >
            <Text
              variant="labelMedium"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
            >
              {t('aiAssistant.actionsPending')}
            </Text>
            {pendingActions.map((action, i) => (
              <View key={i} style={styles.actionItem}>
                <MaterialCommunityIcons
                  name={ACTION_ICONS[action.type]}
                  size={18}
                  color={action.type === 'delete_task' ? colors.error : colors.primary}
                />
                <Text
                  variant="bodySmall"
                  style={{ flex: 1, color: theme.colors.onSurface }}
                  numberOfLines={1}
                >
                  {actionLabel(action, t)}
                </Text>
              </View>
            ))}
            <View style={styles.actionButtons}>
              <Button
                mode="text"
                onPress={handleDismissActions}
                textColor={theme.colors.onSurfaceVariant}
                compact
              >
                {t('aiAssistant.actionsDismiss')}
              </Button>
              <Button mode="contained" onPress={handleConfirm} buttonColor={colors.primary} compact>
                {t('aiAssistant.actionsConfirm')}
              </Button>
            </View>
          </Animated.View>
        )}

        {/* Input bar */}
        <View
          style={[
            styles.inputBar,
            {
              backgroundColor: theme.dark ? colors.dark.surface : '#FFFFFF',
              paddingBottom: Math.max(insets.bottom, spacing.sm),
              borderTopColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
              ...elevation.sm,
            },
          ]}
        >
          <TextInput
            mode="outlined"
            value={input}
            onChangeText={setInput}
            placeholder={t('aiAssistant.chatPlaceholder')}
            style={styles.textInput}
            dense
            outlineStyle={styles.inputOutline}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <IconButton
            icon="send"
            mode="contained"
            containerColor={colors.primary}
            iconColor="#FFFFFF"
            size={20}
            onPress={handleSend}
            disabled={!input.trim() || isLoading}
            style={[styles.sendButton, (!input.trim() || isLoading) && { opacity: 0.4 }]}
          />
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  bubbleRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  assistantRow: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  userBubble: {
    borderRadius: borderRadius.lg,
    borderBottomRightRadius: borderRadius.sm,
  },
  assistantBubble: {
    borderRadius: borderRadius.lg,
    borderBottomLeftRadius: borderRadius.sm,
  },
  dots: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.sm,
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
  },
  inputOutline: {
    borderRadius: borderRadius.xl,
  },
  sendButton: {
    margin: 0,
  },
  actionsPanel: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 2,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
