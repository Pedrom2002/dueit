import {
  taskSchema,
  categorySchema,
  loginSchema,
  registerSchema,
  inviteCodeSchema,
} from '@/src/validation/schemas';

describe('taskSchema', () => {
  it('accepts valid task', () => {
    const result = taskSchema.safeParse({
      title: 'Buy groceries',
      priority: 'medium',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty title', () => {
    const result = taskSchema.safeParse({
      title: '',
      priority: 'none',
    });
    expect(result.success).toBe(false);
  });

  it('rejects title with HTML', () => {
    const result = taskSchema.safeParse({
      title: '<script>alert("xss")</script>',
      priority: 'none',
    });
    expect(result.success).toBe(false);
  });

  it('rejects title over 200 chars', () => {
    const result = taskSchema.safeParse({
      title: 'A'.repeat(201),
      priority: 'none',
    });
    expect(result.success).toBe(false);
  });

  it('accepts all priority levels', () => {
    for (const priority of ['none', 'low', 'medium', 'high', 'urgent']) {
      const result = taskSchema.safeParse({ title: 'Test', priority });
      expect(result.success).toBe(true);
    }
  });

  it('rejects invalid priority', () => {
    const result = taskSchema.safeParse({
      title: 'Test',
      priority: 'critical',
    });
    expect(result.success).toBe(false);
  });

  it('trims whitespace from title', () => {
    const result = taskSchema.safeParse({
      title: '  Buy milk  ',
      priority: 'none',
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.title).toBe('Buy milk');
    }
  });
});

describe('categorySchema', () => {
  it('accepts valid category', () => {
    const result = categorySchema.safeParse({
      name: 'Home',
      icon: '🏠',
      color: '#FF5733',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid hex color', () => {
    const result = categorySchema.safeParse({
      name: 'Home',
      icon: '🏠',
      color: 'red',
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty name', () => {
    const result = categorySchema.safeParse({
      name: '',
      icon: '🏠',
      color: '#FF5733',
    });
    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('accepts valid credentials', () => {
    const result = loginSchema.safeParse({
      email: 'test@example.com',
      password: 'mypassword',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = loginSchema.safeParse({
      email: 'not-an-email',
      password: 'mypassword',
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty password', () => {
    const result = loginSchema.safeParse({
      email: 'test@example.com',
      password: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('registerSchema', () => {
  it('accepts valid registration', () => {
    const result = registerSchema.safeParse({
      email: 'test@example.com',
      password: 'tr0ubadour42', // not in common-password set; has letter + digit
      displayName: 'John',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a password on the common-password blocklist', () => {
    const result = registerSchema.safeParse({
      email: 'test@example.com',
      password: 'password123',
      displayName: 'John',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a password without digits', () => {
    const result = registerSchema.safeParse({
      email: 'test@example.com',
      password: 'lettersonly',
      displayName: 'John',
    });
    expect(result.success).toBe(false);
  });

  it('rejects password under 6 chars', () => {
    const result = registerSchema.safeParse({
      email: 'test@example.com',
      password: '12345',
      displayName: 'John',
    });
    expect(result.success).toBe(false);
  });

  it('rejects empty display name', () => {
    const result = registerSchema.safeParse({
      email: 'test@example.com',
      password: 'password123',
      displayName: '',
    });
    expect(result.success).toBe(false);
  });
});

describe('inviteCodeSchema', () => {
  it('accepts valid 12-char uppercase alphanumeric code', () => {
    const result = inviteCodeSchema.safeParse('ABCD1234EFGH');
    expect(result.success).toBe(true);
  });

  it('rejects lowercase', () => {
    const result = inviteCodeSchema.safeParse('abcd1234efgh');
    expect(result.success).toBe(false);
  });

  it('rejects wrong length', () => {
    const result = inviteCodeSchema.safeParse('ABC123');
    expect(result.success).toBe(false);
  });

  it('rejects special characters', () => {
    const result = inviteCodeSchema.safeParse('ABCD-1234-EF');
    expect(result.success).toBe(false);
  });
});
