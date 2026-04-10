import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, TextInput, IconButton, useTheme, Divider } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useAuthStore, selectUser } from '@/src/stores/authStore';
import { addComment, subscribeComments, type TaskComment } from '@/src/services/commentService';
import { spacing } from '@/src/theme';

interface TaskCommentsProps {
  coupleId: string;
  taskId: string;
}

function CommentItem({ comment, isMe }: { comment: TaskComment; isMe: boolean }) {
  const theme = useTheme();
  const timeStr = comment.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = comment.createdAt.toLocaleDateString([], { day: 'numeric', month: 'short' });

  return (
    <View
      style={[styles.commentItem, isMe && styles.commentItemMe]}
      accessibilityRole="text"
      accessibilityLabel={`${comment.userName}: ${comment.text}, ${dateStr} ${timeStr}`}
    >
      <View
        style={[
          styles.commentBubble,
          { backgroundColor: isMe ? theme.colors.primaryContainer : theme.colors.surfaceVariant },
        ]}
      >
        {!isMe && (
          <Text variant="labelSmall" style={{ color: theme.colors.primary, marginBottom: 2 }}>
            {comment.userName}
          </Text>
        )}
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
          {comment.text}
        </Text>
        <Text
          variant="labelSmall"
          style={{ color: theme.colors.onSurfaceVariant, alignSelf: 'flex-end', marginTop: 2 }}
        >
          {dateStr} {timeStr}
        </Text>
      </View>
    </View>
  );
}

export function TaskComments({ coupleId, taskId }: TaskCommentsProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const user = useAuthStore(selectUser);
  const [comments, setComments] = useState<TaskComment[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const unsub = subscribeComments(coupleId, taskId, setComments, (error) => {
      console.warn('Comments subscription error:', error);
    });
    return unsub;
  }, [coupleId, taskId]);

  const handleSend = useCallback(async () => {
    if (!text.trim() || !user || sending) return;
    setSending(true);
    try {
      await addComment(coupleId, taskId, user.id, user.displayName, text.trim());
      setText('');
    } finally {
      setSending(false);
    }
  }, [text, user, coupleId, taskId, sending]);

  return (
    <View style={styles.container}>
      <Text
        variant="titleSmall"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
      >
        {t('comments.title')} ({comments.length})
      </Text>
      <Divider style={{ marginBottom: spacing.sm }} />
      {comments.length > 0 && (
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CommentItem comment={item} isMe={item.userId === user?.id} />}
          style={styles.list}
          scrollEnabled={false}
        />
      )}
      <View style={styles.inputRow}>
        <TextInput
          mode="outlined"
          value={text}
          onChangeText={setText}
          placeholder={t('comments.placeholder')}
          style={styles.input}
          dense
          maxLength={500}
          onSubmitEditing={handleSend}
        />
        <IconButton
          icon="send"
          mode="contained"
          onPress={handleSend}
          disabled={!text.trim() || sending}
          size={20}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
  },
  list: {
    maxHeight: 300,
  },
  commentItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  commentItemMe: {
    justifyContent: 'flex-end',
  },
  commentBubble: {
    maxWidth: '80%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  input: {
    flex: 1,
  },
});
