import React, { Component } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import i18next from 'i18next';
import { spacing } from '@/src/theme';
import { logger } from '@/src/utils/logger';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/** Top-level error boundary that catches React render errors, logs them, and displays a recovery UI. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('ErrorBoundary caught unhandled error', error, {
      componentStack: info.componentStack ?? 'unknown',
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container} accessibilityRole="alert">
          <Text variant="headlineMedium" style={styles.title}>
            {i18next.t('common.error')}
          </Text>
          <Text variant="bodyMedium" style={styles.message}>
            {i18next.t('errors.generic')}
          </Text>
          {__DEV__ && this.state.error && (
            <Text variant="bodySmall" style={styles.errorDetail}>
              {this.state.error.message}
            </Text>
          )}
          <Button
            mode="contained"
            onPress={this.handleReset}
            style={styles.button}
            accessibilityRole="button"
          >
            {i18next.t('common.retry')}
          </Button>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  title: {
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  message: {
    marginBottom: spacing.lg,
    textAlign: 'center',
    opacity: 0.7,
  },
  errorDetail: {
    marginBottom: spacing.lg,
    fontFamily: 'monospace',
    opacity: 0.5,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.md,
  },
});
