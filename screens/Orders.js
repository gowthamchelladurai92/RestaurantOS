import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Button } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

function OrdersList({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [customHost, setCustomHost] = useState('');

  const CANDIDATE_HOSTS = ['http://localhost:3000', 'http://10.0.2.2:3000'];

  useEffect(() => {
    load();
  }, []);

  async function tryFetch(url) {
    try {
      const res = await fetch(url);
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
    let success = false;
    const hosts = customHost && customHost.trim().length > 0 ? [customHost, ...CANDIDATE_HOSTS] : CANDIDATE_HOSTS;
    for (const host of hosts) {
      const url = host.endsWith('/orders') ? host : `${host}/orders`;
      const r = await tryFetch(url);
      if (!r.err) {
        setOrders(r.data);
        success = true;
        break;
      }
    }
    if (!success) setError('Unable to reach backend. Enter host and retry.');
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <View style={{ width: '100%', marginBottom: 12 }}>
        <Text style={{ marginBottom: 6 }}>API Host (for testing)</Text>
        <TextInput
          value={customHost}
          onChangeText={setCustomHost}
          placeholder="http://192.168.x.x:3000"
          style={styles.input}
          autoCapitalize="none"
        />
        <View style={{ marginTop: 8 }}>
          <Button title="Load Orders" onPress={load} />
        </View>
      </View>

      {loading ? (
        <Text>Loading...</Text>
      ) : error ? (
        <Text style={{ color: 'red' }}>{error}</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('OrderDetail', { order: item })}>
              <Text style={styles.itemTitle}>Order #{item.id} — Table {item.table}</Text>
              <Text>{item.items.join(', ')} — ${item.total}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

function OrderDetail({ route }) {
  const { order } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order #{order.id}</Text>
      <Text>Table: {order.table}</Text>
      <Text>Status: {order.status}</Text>
      <Text style={{ marginTop: 8, fontWeight: '600' }}>Items:</Text>
      {order.items.map((it, i) => (
        <Text key={i}>• {it}</Text>
      ))}
      <Text style={{ marginTop: 8 }}>Total: ${order.total}</Text>
    </View>
  );
}

export default function Orders() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="OrdersList" component={OrdersList} options={{ title: 'Orders' }} />
      <Stack.Screen name="OrderDetail" component={OrderDetail} options={{ title: 'Order Detail' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  item: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemTitle: { fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8 }
});
