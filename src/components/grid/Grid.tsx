import React from 'react';
import { View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { createGridTokens } from './Grid.tokens';
import { GridProps } from './Grid.types';

/**
 * Grid component for Yara Memory Game.
 *
 * Responsive grid layout for cards or other items.
 * Accepts rows, columns, and children, and uses theme tokens for spacing and layout.
 *
 * @param {object} props - Grid props
 * @param {number} props.columns - Number of columns
 * @param {number} props.rows - Number of rows
 * @param {React.ReactNode} props.children - Grid items
 * @param {ViewStyle} [props.style] - Custom styles
 * @returns {JSX.Element} Responsive grid container
 */

export const Grid = React.forwardRef<View, GridProps>(
  ({ columns = 2, rows = 4, children, style, ...props }, ref) => {
    const styles = useThemedStyles(createGridTokens);

    const childArray = React.Children.toArray(children);

    const gridRows = React.useMemo(() => {
      const expectedCount = rows * columns;

      const filledArray =
        childArray.length < expectedCount
          ? [...childArray, ...Array(expectedCount - childArray.length).fill(null)]
          : childArray.slice(0, expectedCount);

      const rowsArr = [];

      for (let row = 0; row < rows; row++) {
        const startIdx = row * columns;
        const endIdx = startIdx + columns;
        const rowItems = filledArray.slice(startIdx, endIdx);
        rowsArr.push(
          <View key={`row-${row}`} style={styles.gridWrapper}>
            {rowItems.map((child, colIdx) => (
              <View
                key={`item-${row}-${colIdx}`}
                accessibilityRole="button"
                accessibilityLabel={`Grid item ${row * columns + colIdx + 1}`}
              >
                {child}
              </View>
            ))}
          </View>
        );
      }
      return rowsArr;
    }, [rows, columns, childArray, styles.gridWrapper]);

    return (
      <View ref={ref} style={[styles.container, style]} {...props}>
        <View style={styles.gridContainer}>{gridRows}</View>
      </View>
    );
  }
);

Grid.displayName = 'Grid';
