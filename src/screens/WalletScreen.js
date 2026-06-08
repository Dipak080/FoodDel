import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Screen, AppHeader, Card, PrimaryButton, Divider } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { walletTxns } from '../data/appData';

export default function WalletScreen({ navigation }) {
  return (
    <Screen>
      <AppHeader title="Wallet" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.balanceCard}>
          <Text style={styles.balLabel}>Available Balance</Text>
          <Text style={styles.balance}>₹250.00</Text>
          <View style={styles.addRow}>
            <PrimaryButton title="+ Add Money" style={styles.addBtn} onPress={() => {}} />
          </View>
        </View>

        <Text style={styles.section}>TRANSACTIONS</Text>
        <Card style={{ padding: 0 }}>
          {walletTxns.map((t, i) => (
            <View key={t.id} style={[styles.txn, i < walletTxns.length - 1 && styles.txnBorder]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.txnTitle}>{t.title}</Text>
                <Text style={styles.txnDate}>{t.date}</Text>
              </View>
              <Text style={[styles.amount, { color: t.amount > 0 ? COLORS.success : COLORS.danger }]}>
                {t.amount > 0 ? '+' : '-'}₹{Math.abs(t.amount)}
              </Text>
            </View>
          ))}
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  balanceCard: { backgroundColor: COLORS.primary, borderRadius: 18, padding: 24 },
  balLabel: { color: '#fff', fontSize: 14, opacity: 0.9 },
  balance: { color: '#fff', fontSize: 38, fontWeight: '900', marginTop: 6 },
  addRow: { marginTop: 16 },
  addBtn: { backgroundColor: 'rgba(255,255,255,0.25)', paddingVertical: 12 },
  section: { fontSize: 12, fontWeight: '800', color: COLORS.textMuted, letterSpacing: 1, marginTop: 22, marginBottom: 10 },
  txn: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  txnBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.divider },
  txnTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  txnDate: { fontSize: 12, color: COLORS.textMuted, marginTop: 3 },
  amount: { fontSize: 16, fontWeight: '800' },
});
