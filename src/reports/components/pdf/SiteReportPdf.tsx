import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import type { Site, SiteMetric } from '@/types/site';

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12 },
  header: { fontSize: 18, marginBottom: 10, textAlign: 'center' },
  tableContainer: { marginTop: 10 },
  tableRow: { flexDirection: 'row' },
  tableColHeader: {
    width: '25%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: '#eee',
    padding: 4,
  },
  tableCol: {
    width: '25%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 4,
  },
  section: { marginTop: 8 },
});

interface SiteReportPdfProps {
  site: Site;
  siteMetrics: SiteMetric[];
}

export default function SiteReportPdf({ site, siteMetrics }: SiteReportPdfProps) {
  const lastMetric = siteMetrics[siteMetrics.length - 1];

  return (
    <Document>
      <Page style={styles.page} wrap>
        <Text style={styles.header}>{site.name} - 30-Day Report</Text>

        <View style={styles.tableContainer}>
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Date</Text>
            <Text style={styles.tableColHeader}>Scrap</Text>
            <Text style={styles.tableColHeader}>% Change</Text>
            <Text style={styles.tableColHeader}># Machines</Text>
          </View>
          {siteMetrics.map((m) => (
            <View key={m.date} style={styles.tableRow}>
              <Text style={styles.tableCol}>{new Date(m.date).toLocaleDateString()}</Text>
              <Text style={styles.tableCol}>{m.scrap}</Text>
              <Text style={styles.tableCol}>{(m.scrapPercentageChange * 100).toFixed(1)}%</Text>
              <Text style={styles.tableCol}>{m.machines.length}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text>Details for {new Date(lastMetric.date).toLocaleDateString()}:</Text>
          {lastMetric.machines.map((mc) => (
            <Text key={mc.id}>
              Machine {mc.id}: Produced {mc.unitsProduced} units, Downtime {mc.downtimeHours}h
            </Text>
          ))}
        </View>
      </Page>
    </Document>
  );
}
