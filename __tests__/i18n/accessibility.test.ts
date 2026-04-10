import en from '../../src/i18n/en';
import pt from '../../src/i18n/pt';

describe('Accessibility i18n keys', () => {
  const enKeys = Object.keys(en.accessibility);
  const ptKeys = Object.keys(pt.accessibility);

  it('has an accessibility section in both languages', () => {
    expect(en.accessibility).toBeDefined();
    expect(pt.accessibility).toBeDefined();
  });

  it('has matching keys between EN and PT', () => {
    expect(enKeys.sort()).toEqual(ptKeys.sort());
  });

  it('has no empty accessibility values in EN', () => {
    for (const key of enKeys) {
      const value = (en.accessibility as Record<string, string>)[key];
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  it('has no empty accessibility values in PT', () => {
    for (const key of ptKeys) {
      const value = (pt.accessibility as Record<string, string>)[key];
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  it('has all required accessibility keys', () => {
    const requiredKeys = [
      'togglePassword',
      'hidePassword',
      'showPassword',
      'tapToSelect',
      'tapToOpen',
      'tapToToggle',
      'tapToShare',
      'tapToChange',
      'swipeToComplete',
      'inviteCodeDisplay',
      'settingsItem',
      'formRequired',
    ];

    for (const key of requiredKeys) {
      expect(enKeys).toContain(key);
      expect(ptKeys).toContain(key);
    }
  });
});
