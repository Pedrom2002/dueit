import { parseNaturalLanguageTask } from '@/src/services/nlParserService';

describe('parseNaturalLanguageTask', () => {
  it('extracts title from plain text', () => {
    const result = parseNaturalLanguageTask('Comprar leite');
    expect(result.title).toBe('Comprar leite');
    expect(result.dueDate).toBeUndefined();
    expect(result.dueTime).toBeUndefined();
    expect(result.priority).toBeUndefined();
  });

  it('extracts "amanhã" as tomorrow date', () => {
    const result = parseNaturalLanguageTask('Comprar leite amanhã');
    expect(result.title).toBe('Comprar leite');
    expect(result.dueDate).toBeDefined();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(result.dueDate!.getDate()).toBe(tomorrow.getDate());
  });

  it('extracts "tomorrow" as tomorrow date (EN)', () => {
    const result = parseNaturalLanguageTask('Buy milk tomorrow');
    expect(result.title).toBe('Buy milk');
    expect(result.dueDate).toBeDefined();
  });

  it('extracts "hoje" as today date', () => {
    const result = parseNaturalLanguageTask('Limpar casa hoje');
    expect(result.title).toBe('Limpar casa');
    expect(result.dueDate).toBeDefined();
    expect(result.dueDate!.getDate()).toBe(new Date().getDate());
  });

  it('extracts time in HH:mm format', () => {
    const result = parseNaturalLanguageTask('Reunião às 14:30');
    expect(result.dueTime).toBe('14:30');
  });

  it('extracts time in 12h format', () => {
    const result = parseNaturalLanguageTask('Meeting at 3pm');
    expect(result.dueTime).toBe('15:00');
  });

  it('extracts priority "urgente"', () => {
    const result = parseNaturalLanguageTask('Pagar conta urgente');
    expect(result.priority).toBe('urgent');
  });

  it('extracts priority "!!" as high', () => {
    const result = parseNaturalLanguageTask('Fix bug !!');
    expect(result.priority).toBe('high');
  });

  it('extracts assignee "para mim"', () => {
    const result = parseNaturalLanguageTask('Lavar roupa para mim');
    expect(result.assignedTo).toBe('me');
  });

  it('extracts assignee "@partner"', () => {
    const result = parseNaturalLanguageTask('Comprar flores @partner');
    expect(result.assignedTo).toBe('partner');
  });

  it('extracts multiple properties at once', () => {
    const result = parseNaturalLanguageTask('Comprar leite amanhã às 10:00 urgente para mim');
    expect(result.title).toBeTruthy();
    expect(result.dueDate).toBeDefined();
    expect(result.dueTime).toBe('10:00');
    expect(result.priority).toBe('urgent');
    expect(result.assignedTo).toBe('me');
  });

  it('handles date format DD/MM', () => {
    const result = parseNaturalLanguageTask('Dentista 15/03');
    expect(result.dueDate).toBeDefined();
    expect(result.dueDate!.getDate()).toBe(15);
    expect(result.dueDate!.getMonth()).toBe(2); // March
  });

  it('returns original input as title when nothing extracted', () => {
    const result = parseNaturalLanguageTask('abc');
    expect(result.title).toBe('abc');
  });

  it('handles empty input gracefully', () => {
    const result = parseNaturalLanguageTask('');
    expect(result.title).toBe('');
  });
});
