import { Machine } from '@/types/machine';
import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
  },
});

interface MachineStatusPdfProps {
  machine: Machine | undefined
}

export default function MachineStatusPdf({
  machine,
}: MachineStatusPdfProps) {
  return (
    <Document>
      <Page style={styles.page}>
        <View>
          <Text>
            {machine?.name}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
