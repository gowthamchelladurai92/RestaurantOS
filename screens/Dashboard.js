import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView, TextInput } from 'react-native';

// Guidance: when testing from a physical device using Expo Go, "localhost"
// refers to the device itself, not your development machine. This component
// attempts common hosts and shows actionable guidance if all fail.

const CANDIDATE_HOSTS = [
  'http://localhost:3000', // works in simulator when backend on same machine
  'http://10.0.2.2:3000', // Android emulator mapping
];

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tried, setTried] = useState([]);
  const [customHost, setCustomHost] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function tryFetch(url) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      return { data };
    } catch (err) {
      return { err };
    }
  }

  async function load() {
    setLoading(true);
    setError(null);
    setTried([]);
    let success = false;

    const hosts = customHost && customHost.trim().length > 0 ? [customHost, ...CANDIDATE_HOSTS] : CANDIDATE_HOSTS;

    for (const host of hosts) {
      const url = host.endsWith('/orders') ? host : `${host}/orders`;
      const result = await tryFetch(url);
      setTried(prev => [...prev, { url, ok: !result.err, err: result.err?.message ?? null }]);
      if (!result.err) {
        setOrders(result.data);
        success = true;
        break;
      }
    }

    if (!success) {
      setError('Could not reach backend. See tried hosts below and follow the guidance.');
    }

    setLoading(false);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={{ width: '100%', marginBottom: 12 }}>
        <Text style={{ marginBottom: 6 }}>API Host (for testing from phone)</Text>
        <TextInput
          value={customHost}
          onChangeText={setCustomHost}
          placeholder="e.g. http://192.168.1.42:3000"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="url"
        />
      </View>

      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <>
          {!error ? (
            <Text>Total Orders: {orders.length}</Text>
          ) : (
            <>
              <Text style={styles.error}>{error}</Text>
              <Text style={styles.help}>When testing on a physical device with Expo Go:</Text>
              <Text style={styles.helpItem}>• Make sure your phone and dev machine are on the same Wi‑Fi network.</Text>
              <Text style={styles.helpItem}>• Start Expo with LAN or Tunnel: <Text style={styles.code}>expo start --lan</Text> or <Text style={styles.code}>expo start --tunnel</Text></Text>
              <Text style={styles.helpItem}>• Enter your machine's LAN IP (for example `http://192.168.x.x:3000`) above and press Retry.</Text>
              <Text style={styles.sub}>Tried hosts:</Text>
              {tried.map((t, i) => (
                <Text key={i}>{t.url} → {t.ok ? 'OK' : 'ERR: ' + t.err}</Text>
              ))}
              <View style={{ marginTop: 18 }}>
                <Button title="Retry" onPress={load} />
              </View>
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  error: { color: '#B00020', marginVertical: 8 },
  help: { fontWeight: '600', marginTop: 8 },
  helpItem: { marginTop: 6 },
  sub: { marginTop: 10, fontWeight: '600' },
  code: { fontFamily: 'monospace' }
});
