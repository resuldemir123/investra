import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';
import { AnalysisResult } from '../types';

// Register Fonts
// Standard Fonts used (Helvetica) to prevent loading errors
// Font.register({ family: 'Inter', fonts: [...] });

// Styles
// Styles
const styles = StyleSheet.create({
    page: {
        backgroundColor: '#FFFFFF',
        fontFamily: 'Helvetica',
        padding: 0,
    },
    // Cover Page
    coverPage: {
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#0b1120', // Sophisticated Navy
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    coverLogo: {
        width: 100,
        height: 100,
        marginBottom: 40,
        backgroundColor: '#0891b2', // Cyan-600 (placeholder for logo)
        borderRadius: 20,
    },
    coverTitle: {
        color: '#FFFFFF',
        fontSize: 36,
        fontWeight: 900,
        letterSpacing: 2,
        marginBottom: 20,
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    coverSubtitle: {
        color: '#06b6d4', // Cyan-500
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: 4,
        marginBottom: 80,
        textTransform: 'uppercase',
    },
    coverFooter: {
        position: 'absolute',
        bottom: 40,
        color: '#64748b', // Slate-500
        fontSize: 10,
        letterSpacing: 1,
    },
    // Standard Page
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        padding: 20,
        marginBottom: 20,
    },
    headerText: {
        fontSize: 10,
        color: '#64748b',
        textTransform: 'uppercase',
        fontWeight: 700,
    },
    content: {
        paddingHorizontal: 40,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 900,
        color: '#0b1120',
        marginBottom: 15,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    text: {
        fontSize: 11,
        color: '#334155',
        lineHeight: 1.6,
        marginBottom: 10,
        textAlign: 'justify',
    },
    highlightBox: {
        backgroundColor: '#f8fafc',
        borderRadius: 8,
        padding: 15,
        borderLeftWidth: 4,
        borderLeftColor: '#06b6d4',
        marginBottom: 20,
    },
    highlightTitle: {
        fontSize: 10,
        fontWeight: 700,
        color: '#0f172a',
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    highlightValue: {
        fontSize: 14,
        fontWeight: 900,
        color: '#0b1120',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20,
    },
    gridItem: {
        flex: 1,
        minWidth: '30%',
    },
    chartImage: {
        width: '100%',
        height: 300,
        objectFit: 'contain',
        marginBottom: 20,
        backgroundColor: '#f8fafc',
        borderRadius: 10,
        padding: 10,
    },
    table: {
        display: 'flex',
        width: 'auto',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 20,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
    },
    tableColLeft: {
        width: '70%',
        borderRightWidth: 1,
        borderRightColor: '#e2e8f0',
        padding: 8,
        backgroundColor: '#f8fafc',
    },
    tableColRight: {
        width: '30%',
        padding: 8,
    },
    tableCellHeader: {
        fontSize: 10,
        fontWeight: 700,
        color: '#475569',
    },
    tableCell: {
        fontSize: 11,
        fontWeight: 900,
        color: '#0f172a',
    },
    swotSection: {
        marginBottom: 20,
        padding: 15,
        borderRadius: 8,
    },
    swotTitle: {
        fontSize: 12,
        fontWeight: 900,
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    swotList: {
        fontSize: 10,
        color: '#334155',
    }
});

interface ReportDocumentProps {
    data: AnalysisResult;
    title: string;
    radarChartImage?: string;
    trendChartImage?: string;
    comparativeChartImage?: string;
}

export const ReportDocument: React.FC<ReportDocumentProps> = ({ data, title, radarChartImage, trendChartImage, comparativeChartImage }) => (
    <Document>
        {/* Cover Page */}
        <Page size="A4" style={styles.coverPage}>
            <View style={styles.coverLogo}></View>
            <Text style={styles.coverSubtitle}>Investment Memorandum</Text>
            <Text style={styles.coverTitle}>{title}</Text>
            <Text style={styles.coverFooter}>{new Date().toLocaleDateString('tr-TR')} • PRIVATE & CONFIDENTIAL</Text>
        </Page>

        {/* Executive Summary & Key Metrics */}
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Investra Intelligence</Text>
                <Text style={styles.headerText}>Executive Summary</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Executive Summary</Text>
                <Text style={styles.text}>{data.executiveSummary}</Text>

                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Key Metrics</Text>
                <View style={styles.grid}>
                    <View style={[styles.highlightBox, styles.gridItem]}>
                        <Text style={styles.highlightTitle}>Valuation Range</Text>
                        <Text style={styles.highlightValue}>{data.valuationRange}</Text>
                    </View>
                    <View style={[styles.highlightBox, styles.gridItem]}>
                        <Text style={styles.highlightTitle}>TAM (2025)</Text>
                        <Text style={styles.highlightValue}>{data.tam2025}</Text>
                    </View>
                    <View style={[styles.highlightBox, styles.gridItem]}>
                        <Text style={styles.highlightTitle}>Burn Rate Factor</Text>
                        <Text style={styles.highlightValue}>{data.burnRateFactor}</Text>
                    </View>
                </View>

                {radarChartImage && (
                    <View break>
                        <Text style={styles.sectionTitle}>Venture Vector Analysis</Text>
                        <Image src={radarChartImage} style={styles.chartImage} />
                        <Text style={styles.text}>The vector analysis visualizes the startup's strength across four key dimensions: Market, Team, Product, and Finance. A balanced polygon indicates a resilient business model.</Text>
                    </View>
                )}
            </View>
        </Page>

        {/* Financials & Market */}
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Investra Intelligence</Text>
                <Text style={styles.headerText}>Financial & Market Analysis</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Unit Economics</Text>
                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <View style={styles.tableColLeft}><Text style={styles.tableCellHeader}>Customer Acquisition Cost (CAC)</Text></View>
                        <View style={styles.tableColRight}><Text style={styles.tableCell}>{data.unitEconomics.cac}</Text></View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableColLeft}><Text style={styles.tableCellHeader}>Lifetime Value (LTV)</Text></View>
                        <View style={styles.tableColRight}><Text style={styles.tableCell}>{data.unitEconomics.ltv}</Text></View>
                    </View>
                    <View style={styles.tableRow}>
                        <View style={styles.tableColLeft}><Text style={styles.tableCellHeader}>LTV:CAC Ratio</Text></View>
                        <View style={styles.tableColRight}><Text style={styles.tableCell}>{data.unitEconomics.ratio}</Text></View>
                    </View>
                    <View style={[styles.tableRow, { borderBottomWidth: 0 }]}>
                        <View style={styles.tableColLeft}><Text style={styles.tableCellHeader}>Payback Period</Text></View>
                        <View style={styles.tableColRight}><Text style={styles.tableCell}>{data.unitEconomics.payback}</Text></View>
                    </View>
                </View>

                {trendChartImage && (
                    <View>
                        <Text style={styles.sectionTitle}>Market Growth Projection</Text>
                        <Image src={trendChartImage} style={styles.chartImage} />
                    </View>
                )}
            </View>
        </Page>

        {/* SWOT */}
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Investra Intelligence</Text>
                <Text style={styles.headerText}>Strategic Assessment</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>SWOT Analysis</Text>
                <View style={styles.grid}>
                    <View style={[styles.swotSection, styles.gridItem, { backgroundColor: '#ecfdf5' }]}>
                        <Text style={[styles.swotTitle, { color: '#047857' }]}>Strengths</Text>
                        {data.swot.strengths.map((s, i) => <Text key={i} style={styles.swotList}>• {s}</Text>)}
                    </View>
                    <View style={[styles.swotSection, styles.gridItem, { backgroundColor: '#fffbeb' }]}>
                        <Text style={[styles.swotTitle, { color: '#b45309' }]}>Weaknesses</Text>
                        {data.swot.weaknesses.map((s, i) => <Text key={i} style={styles.swotList}>• {s}</Text>)}
                    </View>
                </View>
                <View style={styles.grid}>
                    <View style={[styles.swotSection, styles.gridItem, { backgroundColor: '#eff6ff' }]}>
                        <Text style={[styles.swotTitle, { color: '#1d4ed8' }]}>Opportunities</Text>
                        {data.swot.opportunities.map((s, i) => <Text key={i} style={styles.swotList}>• {s}</Text>)}
                    </View>
                    <View style={[styles.swotSection, styles.gridItem, { backgroundColor: '#fff1f2' }]}>
                        <Text style={[styles.swotTitle, { color: '#be123c' }]}>Threats</Text>
                        {data.swot.threats.map((s, i) => <Text key={i} style={styles.swotList}>• {s}</Text>)}
                    </View>
                </View>

                {comparativeChartImage && (
                    <View break>
                        <Text style={styles.sectionTitle}>Industry Benchmark</Text>
                        <Image src={comparativeChartImage} style={styles.chartImage} />
                    </View>
                )}
            </View>
        </Page>
    </Document>
);
