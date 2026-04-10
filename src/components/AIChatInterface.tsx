import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Chip, IconButton, Text, TextInput, useTheme } from 'react-native-paper';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import { DEFAULT_QUESTIONNAIRE, type QuestionnaireAnswers } from '@/src/validation/aiSchemas';

type ChatStep =
  | 'greeting'
  | 'children'
  | 'children_ages'
  | 'pets'
  | 'pet_types'
  | 'work'
  | 'cooking'
  | 'cleaning'
  | 'shopping'
  | 'extras'
  | 'confirm';

interface ChatMessage {
  id: string;
  type: 'ai' | 'user';
  text: string;
  options?: { label: string; value: string }[];
  multiSelect?: boolean;
}

interface AIChatInterfaceProps {
  onComplete: (answers: QuestionnaireAnswers, freeText?: string) => void;
  onBack: () => void;
}

let messageIdCounter = 0;
function nextId(): string {
  messageIdCounter += 1;
  return `msg_${messageIdCounter}_${Date.now()}`;
}

export function AIChatInterface({ onComplete, onBack }: AIChatInterfaceProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const scrollRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStep, setCurrentStep] = useState<ChatStep>('greeting');
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({ ...DEFAULT_QUESTIONNAIRE });
  const [selectedOptions, setSelectedOptions] = useState<Set<string>>(new Set());
  const [extrasText, setExtrasText] = useState('');

  const addMessage = useCallback((msg: Omit<ChatMessage, 'id'>) => {
    setMessages((prev) => [...prev, { ...msg, id: nextId() }]);
  }, []);

  const scrollToEnd = useCallback(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 150);
  }, []);

  // Advance to a step and push the corresponding AI message
  const goToStep = useCallback(
    (step: ChatStep) => {
      setCurrentStep(step);
      setSelectedOptions(new Set());

      switch (step) {
        case 'children':
          addMessage({
            type: 'ai',
            text: t('ai.chatChildrenQ'),
            options: [
              { label: t('ai.chatYes'), value: 'yes' },
              { label: t('ai.chatNo'), value: 'no' },
            ],
          });
          break;
        case 'children_ages':
          addMessage({
            type: 'ai',
            text: t('ai.chatChildrenAgesQ'),
            options: [
              { label: t('ai.age_baby'), value: 'baby' },
              { label: t('ai.age_toddler'), value: 'toddler' },
              { label: t('ai.age_child'), value: 'child' },
              { label: t('ai.age_teen'), value: 'teen' },
            ],
            multiSelect: true,
          });
          break;
        case 'pets':
          addMessage({
            type: 'ai',
            text: t('ai.chatPetsQ'),
            options: [
              { label: t('ai.chatYes'), value: 'yes' },
              { label: t('ai.chatNo'), value: 'no' },
            ],
          });
          break;
        case 'pet_types':
          addMessage({
            type: 'ai',
            text: t('ai.chatPetTypesQ'),
            options: [
              { label: t('ai.pet_dog'), value: 'dog' },
              { label: t('ai.pet_cat'), value: 'cat' },
              { label: t('ai.pet_other'), value: 'other' },
            ],
            multiSelect: true,
          });
          break;
        case 'work':
          addMessage({
            type: 'ai',
            text: t('ai.chatWorkQ'),
            options: [
              { label: t('ai.work_both_office'), value: 'both_office' },
              { label: t('ai.work_one_home'), value: 'one_home' },
              { label: t('ai.work_both_home'), value: 'both_home' },
            ],
          });
          break;
        case 'cooking':
          addMessage({
            type: 'ai',
            text: t('ai.chatCookingQ'),
            options: [
              { label: t('ai.cook_me'), value: 'me' },
              { label: t('ai.cook_partner'), value: 'partner' },
              { label: t('ai.cook_both'), value: 'both' },
              { label: t('ai.cook_alternate'), value: 'alternate' },
            ],
          });
          break;
        case 'cleaning':
          addMessage({
            type: 'ai',
            text: t('ai.chatCleaningQ'),
            options: [
              { label: t('ai.freq_daily'), value: 'daily' },
              { label: t('ai.freq_weekly'), value: 'weekly' },
              { label: t('ai.freq_biweekly'), value: 'biweekly' },
            ],
          });
          break;
        case 'shopping':
          addMessage({
            type: 'ai',
            text: t('ai.chatShoppingQ'),
            options: [
              { label: t('ai.freq_weekly'), value: 'weekly' },
              { label: t('ai.freq_biweekly'), value: 'biweekly' },
              { label: t('ai.freq_monthly'), value: 'monthly' },
            ],
          });
          break;
        case 'extras':
          addMessage({
            type: 'ai',
            text: t('ai.chatExtrasQ'),
          });
          break;
        case 'confirm':
          addMessage({
            type: 'ai',
            text: t('ai.chatReady'),
          });
          break;
      }
    },
    [addMessage, t],
  );

  // Initial greeting with auto-advance
  useEffect(() => {
    addMessage({
      type: 'ai',
      text: t('ai.chatGreeting'),
    });
    const timer = setTimeout(() => {
      goToStep('children');
    }, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-scroll when messages change
  useEffect(() => {
    scrollToEnd();
  }, [messages, scrollToEnd]);

  const handleSingleSelect = useCallback(
    (step: ChatStep, option: { label: string; value: string }) => {
      // Add user reply bubble
      addMessage({ type: 'user', text: option.label });

      switch (step) {
        case 'children':
          if (option.value === 'yes') {
            setAnswers((prev) => ({ ...prev, hasChildren: true }));
            goToStep('children_ages');
          } else {
            setAnswers((prev) => ({ ...prev, hasChildren: false, children: [] }));
            goToStep('pets');
          }
          break;
        case 'pets':
          if (option.value === 'yes') {
            setAnswers((prev) => ({ ...prev, hasPets: true }));
            goToStep('pet_types');
          } else {
            setAnswers((prev) => ({ ...prev, hasPets: false, petTypes: [] }));
            goToStep('work');
          }
          break;
        case 'work':
          setAnswers((prev) => ({
            ...prev,
            workSetup: option.value as QuestionnaireAnswers['workSetup'],
          }));
          goToStep('cooking');
          break;
        case 'cooking':
          setAnswers((prev) => ({
            ...prev,
            cooking: option.value as QuestionnaireAnswers['cooking'],
          }));
          goToStep('cleaning');
          break;
        case 'cleaning':
          setAnswers((prev) => ({
            ...prev,
            cleaningFrequency: option.value as QuestionnaireAnswers['cleaningFrequency'],
          }));
          goToStep('shopping');
          break;
        case 'shopping':
          setAnswers((prev) => ({
            ...prev,
            shoppingFrequency: option.value as QuestionnaireAnswers['shoppingFrequency'],
          }));
          goToStep('extras');
          break;
      }
    },
    [addMessage, goToStep],
  );

  const handleMultiSelectConfirm = useCallback(
    (step: ChatStep) => {
      const selected = Array.from(selectedOptions);
      if (selected.length === 0) return;

      // Build user reply text from selected labels
      const labels = selected
        .map((val) => {
          if (step === 'children_ages') {
            const key = `ai.age_${val}` as const;
            return t(key);
          }
          const key = `ai.pet_${val}` as const;
          return t(key);
        })
        .join(', ');

      addMessage({ type: 'user', text: labels });

      switch (step) {
        case 'children_ages': {
          const children = selected.map((age) => ({
            ageGroup: age as 'baby' | 'toddler' | 'child' | 'teen',
          }));
          setAnswers((prev) => ({ ...prev, children }));
          goToStep('pets');
          break;
        }
        case 'pet_types': {
          const petTypes = selected as ('dog' | 'cat' | 'other')[];
          setAnswers((prev) => ({ ...prev, petTypes }));
          goToStep('work');
          break;
        }
      }
    },
    [selectedOptions, addMessage, goToStep, t],
  );

  const handleExtrasSubmit = useCallback(() => {
    const text = extrasText.trim();
    if (text) {
      addMessage({ type: 'user', text });
      setAnswers((prev) => ({ ...prev, otherRoutines: text }));
    } else {
      addMessage({ type: 'user', text: '-' });
    }
    goToStep('confirm');
  }, [extrasText, addMessage, goToStep]);

  const handleGenerate = useCallback(() => {
    onComplete(answers, extrasText.trim() || undefined);
  }, [answers, extrasText, onComplete]);

  const toggleOption = useCallback((value: string) => {
    setSelectedOptions((prev) => {
      const next = new Set(prev);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }, []);

  const renderMessageBubble = (msg: ChatMessage, index: number) => {
    const isAI = msg.type === 'ai';
    const isLastMessage = index === messages.length - 1;
    const showOptions = isAI && isLastMessage && msg.options && currentStep !== 'confirm';
    const showExtrasInput = isAI && isLastMessage && currentStep === 'extras';
    const showGenerateButton = isAI && isLastMessage && currentStep === 'confirm';

    return (
      <Animated.View
        key={msg.id}
        entering={FadeIn.duration(300)}
        style={[styles.bubbleWrapper, isAI ? styles.bubbleWrapperLeft : styles.bubbleWrapperRight]}
      >
        <View
          style={[
            styles.bubble,
            isAI
              ? [styles.bubbleAI, { backgroundColor: theme.colors.surfaceVariant }]
              : [styles.bubbleUser, { backgroundColor: colors.primary + '15' }],
          ]}
        >
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            {msg.text}
          </Text>

          {/* Chip options */}
          {showOptions && !msg.multiSelect && (
            <View style={styles.chipsContainer}>
              {msg.options!.map((opt) => (
                <Chip
                  key={opt.value}
                  onPress={() => handleSingleSelect(currentStep, opt)}
                  style={styles.chip}
                  textStyle={{ color: colors.primary }}
                  showSelectedCheck={false}
                >
                  {opt.label}
                </Chip>
              ))}
            </View>
          )}

          {/* Multi-select chip options */}
          {showOptions && msg.multiSelect && (
            <View style={styles.chipsContainer}>
              {msg.options!.map((opt) => {
                const isSelected = selectedOptions.has(opt.value);
                return (
                  <Chip
                    key={opt.value}
                    selected={isSelected}
                    onPress={() => toggleOption(opt.value)}
                    style={[styles.chip, isSelected && { backgroundColor: colors.primary + '20' }]}
                    textStyle={isSelected ? { color: colors.primary } : undefined}
                    showSelectedCheck={false}
                  >
                    {opt.label}
                  </Chip>
                );
              })}
              {selectedOptions.size > 0 && (
                <Button
                  mode="text"
                  onPress={() => handleMultiSelectConfirm(currentStep)}
                  textColor={colors.primary}
                  compact
                  style={styles.nextButton}
                >
                  {t('ai.chatNext')}
                </Button>
              )}
            </View>
          )}

          {/* Free-text input for extras step */}
          {showExtrasInput && (
            <View style={styles.extrasContainer}>
              <TextInput
                value={extrasText}
                onChangeText={setExtrasText}
                placeholder={t('ai.otherRoutinesPlaceholder')}
                mode="outlined"
                multiline
                numberOfLines={3}
                style={styles.extrasInput}
                outlineColor={theme.colors.outline}
                activeOutlineColor={colors.primary}
                onFocus={scrollToEnd}
              />
              <Button
                mode="text"
                onPress={handleExtrasSubmit}
                textColor={colors.primary}
                compact
                style={styles.nextButton}
              >
                {t('ai.chatNext')}
              </Button>
            </View>
          )}

          {/* Generate button at confirm step */}
          {showGenerateButton && (
            <Button
              mode="contained"
              onPress={handleGenerate}
              buttonColor={colors.primary}
              textColor="#FFFFFF"
              style={styles.generateButton}
            >
              {t('ai.chatGenerate')}
            </Button>
          )}
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Back button row */}
      <View style={styles.backRow}>
        <IconButton
          icon="arrow-left"
          onPress={onBack}
          iconColor={theme.colors.onSurface}
          size={20}
        />
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {t('common.back')}
        </Text>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
      >
        {messages.map((msg, index) => renderMessageBubble(msg, index))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  bubbleWrapper: {
    maxWidth: '85%',
  },
  bubbleWrapperLeft: {
    alignSelf: 'flex-start',
  },
  bubbleWrapperRight: {
    alignSelf: 'flex-end',
  },
  bubble: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  bubbleAI: {
    borderTopLeftRadius: 4,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  bubbleUser: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 4,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  chip: {
    marginBottom: spacing.xs,
  },
  nextButton: {
    marginTop: spacing.sm,
  },
  extrasContainer: {
    marginTop: spacing.md,
  },
  extrasInput: {
    backgroundColor: 'transparent',
    minHeight: 80,
  },
  generateButton: {
    marginTop: spacing.lg,
    borderRadius: 12,
  },
});
