import React, { useState } from 'react';
import { Text, StyleSheet, SafeAreaView, Image, Pressable, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../core/navigation/types';
import { AppColors } from '../../../core/AppColors';
import { AppTextStyles } from '../../../core/AppTextStyles';
import SizeBox from '../../../components/SizeBox';
import AppTextField from '../../../components/AppTextField';
import { signIn } from '../api/authApi';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Gives us a typed `navigation` prop for the "Login" screen.
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
type LoginError={ email?: string; password?: string };
export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<LoginError>({});

  const route = [
  require("../../../assets/images/route.png"),
  ]
  const validate = (): LoginError => {
  const e: LoginError = {};
  if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email';
  if (password.length < 6) e.password = 'Password is invalid';
  return e;
};
const onLogin = async () => {
  const e = validate();
  setErrors(e);
  if (Object.keys(e).length > 0) return;   // stop if invalid

  setIsLoading(true);
  try {
    const res = await signIn({ email, password });
    await AsyncStorage.setItem('token', res.token);
    Toast.show({ type: 'success', text1: 'Login Success' });
    navigation.replace('MainTabs');
  } catch (err: any) {
    // The API sends back a readable message, e.g. "Account Already Exists"
    const message = err?.response?.data?.message ?? 'Something went wrong, please try again';
    Toast.show({ type: 'error', text1: 'Login failed', text2: message });
  } finally {
    setIsLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
<Image source={route[0]} style={styles.image} />
      <SizeBox height={86} />

      <Text style={AppTextStyles.semiBold24s600w}>Welcome Back To Route</Text>
      <SizeBox height={18} />
      <Text style={AppTextStyles.light16s300w}>Please sign in with your email</Text>
      <SizeBox height={8} />
<AppTextField label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} error={errors.email} />

<AppTextField label="Password" placeholder="Enter your password" secureTextEntry value={password} onChangeText={setPassword} error={errors.password} />
<Text style={[AppTextStyles.regular18s400w, styles.forgetPassword]}>
  Forget Password?
</Text>
<Pressable style={styles.button} onPress={onLogin}>
  <Text style={[AppTextStyles.semiBold20s600w, styles.buttonText]}>
    {isLoading ? <ActivityIndicator/> : 'Login'}
  </Text>
</Pressable>

<Pressable
  style={({ pressed }) => [styles.create_account_btn, pressed && { opacity: 0.6 }]}
  onPress={() => navigation.navigate('Register')}
>
  {({ pressed }) => (
    <Text
      style={[
        AppTextStyles.medium18s500w,
        styles.create_account_text,
        pressed && { textDecorationLine: 'underline' },
      ]}
    >
      Don't have an account? Create Account
    </Text>
  )}
</Pressable>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    backgroundColor: AppColors.blue,
    padding: 24,
  },
  image: {
    alignSelf: 'center',
  },
  forgetPassword: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 32,
  },
  button: {
    backgroundColor:AppColors.white,
    padding: 18,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: AppColors.blue,
   
  },
  create_account_btn:{
    marginTop: 24,

  },
  create_account_text:{
    textAlign:'center'
  }
});
