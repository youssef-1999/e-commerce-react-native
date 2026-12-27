import React from 'react';
import { View } from 'react-native';

type Props = {
  height?: number;
  width?: number;
};

// Empty spacer, like Flutter's SizedBox: <SizeBox height={16} />
export default function SizeBox({ height = 0, width = 0 }: Props) {
  return <View style={{ height, width }} />;
}
