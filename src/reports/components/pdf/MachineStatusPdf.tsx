import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';
import type { Machine, MachineMetricWithDate } from '@/types/machine';

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12 },
  header: { fontSize: 20, marginBottom: 10, textAlign: 'center' },
  section: { marginBottom: 12 },
  detailRow: { flexDirection: 'row', marginBottom: 4 },
  detailLabel: { width: '30%', fontWeight: 'bold' },
  detailValue: { width: '70%' },
  image: { width: 100, height: 100, marginBottom: 10 },
  table: { width: '100%', borderWidth: 1, borderColor: '#000', borderBottomWidth: 0, borderRightWidth: 0 },
  tableRow: { flexDirection: 'row' },
  tableColHeader: { width: '33.33%', borderWidth: 1, borderColor: '#000', borderLeftWidth: 0, borderTopWidth: 0, backgroundColor: '#eee', padding: 4 },
  tableCol: { width: '33.33%', borderWidth: 1, borderColor: '#000', borderLeftWidth: 0, borderTopWidth: 0, padding: 4 },
});

interface MachineStatusPdfProps {
  machine: Machine;
  machineMetrics: MachineMetricWithDate[];
}

export default function MachineStatusPdf({ machine, machineMetrics }: MachineStatusPdfProps) {
  const lastMetric = machineMetrics[machineMetrics.length - 1];

  let imageUrl: string | null = null;

  if (machine?.image) {
    const byteArray = new Uint8Array(Object.values(machine.image as unknown as Uint8Array));
    const blob = new Blob([byteArray], { type: 'image/jpeg' });
    imageUrl = URL.createObjectURL(blob);
  }

  return (
    <Document>
      <Page style={styles.page} wrap>
        <Text style={styles.header}>{machine.name} - Status Report</Text>

        <Image src={imageUrl ?? ''} style={styles.image} />

        <View style={styles.section}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Code:</Text>
            <Text style={styles.detailValue}>{machine.code}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Product Info:</Text>
            <Text style={styles.detailValue}>{machine.productinfo}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status:</Text>
            <Text style={styles.detailValue}>{machine.status}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Production:</Text>
            <Text style={styles.detailValue}>{machine.productionstatus}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Last Downtime:</Text>
            <Text style={styles.detailValue}>{machine.last_downtime}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Site:</Text>
            <Text style={styles.detailValue}>{machine.Site.name} ({machine.Site.city})</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Technician:</Text>
            <Text style={styles.detailValue}>{machine.technician ? `${machine.technician.firstname} ${machine.technician.lastname}` : 'N/A'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Active:</Text>
            <Text style={styles.detailValue}>{machine.active ? 'Yes' : 'No'}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Date</Text>
            <Text style={styles.tableColHeader}>Units</Text>
            <Text style={styles.tableColHeader}>Downtime (h)</Text>
          </View>
          {machineMetrics.map((m) => (
            <View key={m.date} style={styles.tableRow}>
              <Text style={styles.tableCol}>{new Date(m.date).toLocaleDateString()}</Text>
              <Text style={styles.tableCol}>{m.unitsProduced}</Text>
              <Text style={styles.tableCol}>{m.downtimeHours}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text>Latest Metrics ({new Date(lastMetric.date).toLocaleDateString()}):</Text>
          <Text>Units: {lastMetric.unitsProduced}, Downtime: {lastMetric.downtimeHours}h</Text>
        </View>
      </Page>
    </Document>
  );
}
