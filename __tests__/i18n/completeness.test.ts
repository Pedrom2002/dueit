import pt from '@/src/i18n/pt';
import en from '@/src/i18n/en';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null) {
      return flattenKeys(value as Record<string, unknown>, fullKey);
    }
    return [fullKey];
  });
}

describe('i18n completeness', () => {
  const ptKeys = flattenKeys(pt).sort();
  const enKeys = flattenKeys(en).sort();

  it('PT and EN have the same number of keys', () => {
    expect(ptKeys.length).toBe(enKeys.length);
  });

  it('every PT key exists in EN', () => {
    const missingInEn = ptKeys.filter((k) => !enKeys.includes(k));
    expect(missingInEn).toEqual([]);
  });

  it('every EN key exists in PT', () => {
    const missingInPt = enKeys.filter((k) => !ptKeys.includes(k));
    expect(missingInPt).toEqual([]);
  });

  it('no values are empty strings', () => {
    const emptyPt = ptKeys.filter((key) => {
      const parts = key.split('.');
      let val: unknown = pt;
      for (const p of parts) val = (val as Record<string, unknown>)[p];
      return val === '';
    });
    const emptyEn = enKeys.filter((key) => {
      const parts = key.split('.');
      let val: unknown = en;
      for (const p of parts) val = (val as Record<string, unknown>)[p];
      return val === '';
    });
    expect(emptyPt).toEqual([]);
    expect(emptyEn).toEqual([]);
  });
});
