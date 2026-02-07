import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';

// Register fonts
Font.register({
    family: 'Roboto',
    fonts: [
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf', fontWeight: 300 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf', fontWeight: 400 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf', fontWeight: 500 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf', fontWeight: 700 },
    ],
});

const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        padding: 40,
        fontFamily: 'Roboto',
    },
    header: {
        marginBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#1e293b',
        paddingBottom: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 700,
        color: '#1e293b',
        textTransform: 'uppercase',
    },
    subtitle: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 4,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 700,
        color: '#0f172a',
        backgroundColor: '#f1f5f9',
        padding: 6,
        marginBottom: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#4f46e5', // Indigo
    },
    text: {
        fontSize: 10,
        color: '#334155',
        lineHeight: 1.5,
        marginBottom: 6,
    },
    bulletPoint: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    bullet: {
        width: 10,
        fontSize: 10,
        color: '#4f46e5',
    },
    bulletText: {
        fontSize: 10,
        color: '#334155',
        flex: 1,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 40,
        right: 40,
        fontSize: 8,
        color: '#94a3b8',
        textAlign: 'center',
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
        paddingTop: 10,
    },
    chartContainer: {
        width: '100%',
        height: 250,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
    },
    chartImage: {
        width: 250,
        height: 250,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    col: {
        width: '48%',
    },
    scoreBox: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 4,
        alignItems: 'center',
        marginBottom: 10,
    },
    scoreValue: {
        fontSize: 18,
        fontWeight: 700,
        color: '#4f46e5',
    },
    scoreLabel: {
        fontSize: 8,
        color: '#64748b',
        textTransform: 'uppercase',
    }
});

interface PDFReportProps {
    data: {
        summary: string;
        market_benchmark: string;
        risks: string[];
        actions: string[];
        scores: {
            pazar: number;
            ekip: number;
            urun: number;
            finans: number;
        };
    };
    chartImage?: string; // Base64 image of the chart
}

const PDFReport: React.FC<PDFReportProps> = ({ data, chartImage }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Investra</Text>
                <Text style={styles.subtitle}>Strategic Investment Analysis Memo</Text>
                <Text style={{ position: 'absolute', right: 0, top: 0, fontSize: 10, color: '#94a3b8' }}>
                    {new Date().toLocaleDateString()}
                </Text>
            </View>

            {/* Check for empty data before rendering content */}
            {!data ? (
                <View style={styles.section}>
                    <Text style={styles.text}>No analysis data available.</Text>
                </View>
            ) : (
                <>
                    {/* Executive Summary */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>1. Executive Summary</Text>
                        <Text style={styles.text}>{data.summary}</Text>
                    </View>

                    {/* Market Benchmark */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>2. Market Benchmark</Text>
                        <Text style={styles.text}>{data.market_benchmark}</Text>
                    </View>

                    <View style={styles.row}>
                        {/* Risks */}
                        <View style={styles.col}>
                            <Text style={styles.sectionTitle}>3. Strategic Risks</Text>
                            {data.risks?.map((risk, i) => (
                                <View key={i} style={styles.bulletPoint}>
                                    <Text style={styles.bullet}>•</Text>
                                    <Text style={styles.bulletText}>{risk}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Actions */}
                        <View style={styles.col}>
                            <Text style={styles.sectionTitle}>4. Action Plan</Text>
                            {data.actions?.map((action, i) => (
                                <View key={i} style={styles.bulletPoint}>
                                    <Text style={styles.bullet}>→</Text>
                                    <Text style={styles.bulletText}>{action}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* Scores & Chart */}
                    <View style={{ ...styles.section, marginTop: 20 }}>
                        <Text style={styles.sectionTitle}>5. Venture Scorecard</Text>

                        <View style={styles.row}>
                            <View style={[styles.col, { width: '40%' }]}>
                                <View style={styles.scoreBox}>
                                    <Text style={styles.scoreValue}>{data.scores?.pazar}/10</Text>
                                    <Text style={styles.scoreLabel}>Pazar Potansiyeli</Text>
                                </View>
                                <View style={styles.scoreBox}>
                                    <Text style={styles.scoreValue}>{data.scores?.ekip}/10</Text>
                                    <Text style={styles.scoreLabel}>Ekip Yetkinliği</Text>
                                </View>
                                <View style={styles.scoreBox}>
                                    <Text style={styles.scoreValue}>{data.scores?.urun}/10</Text>
                                    <Text style={styles.scoreLabel}>Ürün & Teknoloji</Text>
                                </View>
                                <View style={styles.scoreBox}>
                                    <Text style={styles.scoreValue}>{data.scores?.finans}/10</Text>
                                    <Text style={styles.scoreLabel}>Finansal Yapı</Text>
                                </View>
                            </View>

                            <View style={[styles.col, { width: '60%' }]}>
                                {chartImage ? (
                                    <View style={styles.chartContainer}>
                                        <Image src={chartImage} style={styles.chartImage} />
                                    </View>
                                ) : (
                                    <Text style={{ fontSize: 10, color: '#94a3b8', textAlign: 'center', marginTop: 50 }}>
                                        Chart not generated
                                    </Text>
                                )}
                            </View>
                        </View>
                    </View>
                </>
            )}

            {/* Footer */}
            <View style={styles.footer}>
                <Text>CONFIDENTIAL - Generated by Investra AI • 2026</Text>
            </View>
        </Page>
    </Document>
);

export default PDFReport;
