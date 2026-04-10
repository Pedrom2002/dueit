import type { Category } from '@/src/types';

describe('Category type contract', () => {
  const validCategory: Category = {
    id: 'cat-1',
    coupleId: 'couple-1',
    name: 'Casa',
    icon: '🏠',
    color: '#C75639',
    sortOrder: 0,
    isDefault: true,
    createdAt: new Date(),
  };

  it('has all required fields', () => {
    expect(validCategory.id).toBeDefined();
    expect(validCategory.coupleId).toBeDefined();
    expect(validCategory.name).toBeDefined();
    expect(validCategory.icon).toBeDefined();
    expect(validCategory.color).toBeDefined();
    expect(typeof validCategory.sortOrder).toBe('number');
    expect(typeof validCategory.isDefault).toBe('boolean');
    expect(validCategory.createdAt).toBeInstanceOf(Date);
  });

  it('supports custom categories', () => {
    const custom: Category = {
      ...validCategory,
      id: 'cat-custom',
      name: 'My Custom',
      icon: '⭐',
      isDefault: false,
    };
    expect(custom.isDefault).toBe(false);
    expect(custom.name).toBe('My Custom');
  });

  it('validates color format', () => {
    expect(validCategory.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
  });

  it('sortOrder is a non-negative number', () => {
    expect(validCategory.sortOrder).toBeGreaterThanOrEqual(0);
  });
});
