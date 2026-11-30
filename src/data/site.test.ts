import { describe, expect, it } from 'vitest';
import { siteConfig } from './site';

describe('siteConfig', () => {
  it('tiene nombre y autor', () => {
    expect(siteConfig.name.trim()).not.toBe('');
    expect(siteConfig.author.trim()).not.toBe('');
  });

  it('la URL de GitHub es https válida', () => {
    const url = new URL(siteConfig.githubUrl);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toBe('github.com');
  });
});
