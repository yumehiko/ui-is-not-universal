import { DirectionProvider } from '@base-ui/react/direction-provider';
import type { PropsWithChildren } from 'react';

import type { Direction } from '@/i18n/config';

interface UiProviderProps extends PropsWithChildren {
  direction: Direction;
}

export function UiProvider({ children, direction }: UiProviderProps) {
  return (
    <DirectionProvider direction={direction}>{children}</DirectionProvider>
  );
}
