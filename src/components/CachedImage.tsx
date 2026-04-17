import { Image, ImageProps } from 'expo-image';

/**
 * expo-image wrapper with sensible caching defaults for user-generated
 * content (task photos, avatars). Use this instead of `<Image />` directly
 * so caching policy stays consistent across the app.
 */
const BLURHASH_PLACEHOLDER = 'L4IY{S00?b00_NWBIUt7?b00_3%M';

export function CachedImage(props: ImageProps) {
  return (
    <Image
      placeholder={BLURHASH_PLACEHOLDER}
      contentFit="cover"
      cachePolicy="memory-disk"
      transition={150}
      recyclingKey={
        typeof props.source === 'object' && props.source && 'uri' in props.source
          ? props.source.uri
          : undefined
      }
      {...props}
    />
  );
}
