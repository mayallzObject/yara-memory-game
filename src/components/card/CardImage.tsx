import React, { useState } from 'react';

import { ActivityIndicator, Image, StyleSheet } from 'react-native';

import type { ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

interface CardImageProps {
  source?: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
}

const CardImage = ({ source, style }: CardImageProps) => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && (
        <ActivityIndicator style={StyleSheet.absoluteFill} size="small" color="#007AFF" />
      )}
      <Image
        source={source}
        style={style}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => setLoading(false)}
        resizeMode="contain"
      />
    </>
  );
};

export default CardImage;
