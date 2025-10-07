import type { ImageSourcePropType } from 'react-native';

export const TILE_IMAGES: Record<
  'nTester' | 'tera' | 'bela' | 'vita' | 'vera' | 'rega' | 'mila' | 'liva' | 'prideLogo',
  ImageSourcePropType
> = {
  nTester: require('./tileImages/01_Yara-NTester.png'),
  tera: require('./tileImages/02_YaraTera.png'),
  bela: require('./tileImages/03_YaraBela.png'),
  vita: require('./tileImages/04_YaraVita.png'),
  vera: require('./tileImages/05_YaraVera.png'),
  rega: require('./tileImages/06_YaraRega.png'),
  mila: require('./tileImages/07_YaraMila.png'),
  liva: require('./tileImages/08_YaraLiva.png'),
  prideLogo: require('./tileImages/09_YaraPrideLogo.png'),
};

export const CARD_IMAGES: ImageSourcePropType[] = [
  TILE_IMAGES.nTester,
  TILE_IMAGES.tera,
  TILE_IMAGES.bela,
  TILE_IMAGES.vita,
  TILE_IMAGES.vera,
  TILE_IMAGES.rega,
  TILE_IMAGES.mila,
  TILE_IMAGES.liva,
  TILE_IMAGES.prideLogo,
];
