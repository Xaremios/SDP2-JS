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

  let imageSrc: string | null = null;

  if (machine.image) {
    if (machine.image.startsWith('data:image')) {
      // If machine.image is already a full Data URL, use it directly
      imageSrc = machine.image;
    } else {
      // Otherwise, assume machine.image is the raw Base64 data string
      // and construct the Data URL.
      // We can use machine.image_name to try and infer the MIME type.
      let mimeType = 'image/jpeg'; // Default
      if (machine.image_name) {
        const extension = machine.image_name.split('.').pop()?.toLowerCase();
        if (extension === 'png') {
          mimeType = 'image/png';
        } else if (extension === 'gif') {
          mimeType = 'image/gif';
        } else if (extension === 'webp') {
          mimeType = 'image/webp';
        } else if (extension === 'svg') {
          mimeType = 'image/svg+xml';
        }
      }

      imageSrc = `data:${mimeType};base64,${machine.image}`;
    }
  }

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
