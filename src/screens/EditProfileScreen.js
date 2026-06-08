import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet } from 'react-native';
import { Screen, AppHeader, Field, PrimaryButton } from '../components/ui';
import { COLORS, SPACING } from '../theme';
import { user } from '../data/appData';

export default function EditProfileScreen({ navigation }) {
  return (
    <Screen bg={COLORS.surface}>
      <AppHeader title="Edit Profile" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: SPACING.lg }}>
        <View style={styles.avatarWrap}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Pressable style={styles.camera}><Text style={styles.cameraIcon}>📷</Text></Pressable>
        </View>

        <Field label="Full name" icon="👤" defaultValue={user.name} />
        <Field label="Phone number" icon="📱" defaultValue={user.phone} keyboardType="phone-pad" />
        <Field label="Email" icon="✉️" defaultValue={user.email} keyboardType="email-address" />
        <Field label="Date of birth" icon="🎂" placeholder="DD / MM / YYYY" />

        <View style={{ marginTop: 12 }}>
          <PrimaryButton title="Save Changes" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignSelf: 'center', marginBottom: 28 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.border },
  camera: { position: 'absolute', bottom: 0, right: 0, width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  cameraIcon: { fontSize: 15 },
});
