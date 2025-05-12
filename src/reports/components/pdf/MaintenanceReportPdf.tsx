import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
} from '@react-pdf/renderer';
import type { Machine, MachineMetricWithDate } from '@/types/machine';
import {useTranslation} from "react-i18next";

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 11, lineHeight: 1.4 },
  header: { fontSize: 18, marginBottom: 12, textAlign: 'center', textTransform: 'uppercase' },
  section: { marginBottom: 12 },
  detailRow: { flexDirection: 'row', marginBottom: 4 },
  detailLabel: { width: '30%', fontWeight: 'bold' },
  detailValue: { width: '70%' },
  image: { width: 80, height: 80, marginBottom: 10, objectFit: 'cover' },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#000',
    borderBottomWidth: 0,
    borderRightWidth: 0,
    marginTop: 8,
  },
  tableRow: { flexDirection: 'row' },
  tableColHeader: {
    width: '33.33%',
    borderWidth: 1,
    borderColor: '#000',
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: '#eeeeee',
    padding: 4,
    fontSize: 10,
    fontWeight: 'bold',
  },
  tableCol: {
    width: '33.33%',
    borderWidth: 1,
    borderColor: '#000',
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 4,
    fontSize: 10,
  },
});

interface MaintenanceReportPdfProps {
  machine: Machine;
  machineMetrics?: MachineMetricWithDate[];
  report: {
    date: Date;
    time: string;
    technicianName: string;
    siteName: string | undefined;
    maintenanceType: string;
    actionsPerformed: string[];
    documentation: string;
  };
}

export default function MaintenanceReportPdf({
  machine,
  machineMetrics = [],
  report,
}: MaintenanceReportPdfProps) {
  const { t } = useTranslation();

  let imageUrl: string | undefined;
  if (machine.image) {
    const byteArray = new Uint8Array(Object.values(machine.image as unknown as Uint8Array));
    const blob = new Blob([byteArray], { type: 'image/jpeg' });
    imageUrl = URL.createObjectURL(blob);
  }

  const lastMetric = machineMetrics[machineMetrics.length - 1];

  return (
    <Document>
      <Page style={styles.page} wrap>
        <Text style={styles.header}>Maintenance Report</Text>

        {imageUrl && <Image src={imageUrl} style={styles.image} />}
        <View style={styles.section}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Machine:</Text>
            <Text style={styles.detailValue}>{machine.name}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Code:</Text>
            <Text style={styles.detailValue}>{machine.code}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status:</Text>
            <Text style={styles.detailValue}>{machine.status}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Site:</Text>
            <Text style={styles.detailValue}>
              {machine.Site.name} ({machine.Site.city})
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Report Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>
              {report.date.toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>{report.time}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Technician:</Text>
            <Text style={styles.detailValue}>{report.technicianName}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Maintenance Type:</Text>
            <Text style={styles.detailValue}>{report.maintenanceType}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Actions Performed</Text>
          {report.actionsPerformed.length > 0 ? (
            report.actionsPerformed.map((action) => (
              <View key={action} style={{ flexDirection: 'row', marginBottom: 2 }}>
                <Text style={{ width: 10 }}>•</Text>
                <Text style={{ flex: 1 }}>{t(action, {lng: 'en'})}</Text>
              </View>
            ))
          ) : (
            <Text>No actions recorded.</Text>
          )}        </View>

        <View style={styles.section}>
          <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>
            Documentation
          </Text>
          <Text>{report.documentation}</Text>
        </View>

        {lastMetric && (
          <View style={styles.section}>
            <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>
              Latest Metrics ({new Date(lastMetric.date).toLocaleDateString()})
            </Text>
            <Text>
              Units Produced: {lastMetric.unitsProduced}, Downtime: {lastMetric.downtimeHours}h
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
