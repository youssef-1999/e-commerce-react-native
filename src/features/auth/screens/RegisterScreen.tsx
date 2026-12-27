import React, { useState } from 'react';
import { Text, StyleSheet, SafeAreaView, Image, Pressable, ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../core/navigation/types';
import { AppColors } from '../../../core/AppColors';
import { AppTextStyles } from '../../../core/AppTextStyles';
import SizeBox from '../../../components/SizeBox';
import AppTextField from '../../../components/AppTextField';
import { signUp } from '../api/authApi';

// Gives us a typed `navigation` prop for the "Register" screen.
type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;
type RegisterError={ email?: string; password?: string,fullName?:string,MobileNumber?:string };
export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullname,setFullName]=useState('')
  const [mobilenumber,setMobileNumber]=useState('')
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<RegisterError>({});

  const route = [
  require("../../../assets/images/route.png"),
  ]
const validate = (): RegisterError => {
  const e: RegisterError = {};
  if (!fullname.trim()) e.fullName = 'Full name is required';
  if (!/^\d{10,15}$/.test(mobilenumber)) e.MobileNumber = 'Enter a valid mobile number';
  if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email';
  if (password.length < 6) e.password = 'Password must be at least 6 characters';
  return e;
};

const onRegister = async () => {
  const e = validate();
  setErrors(e);
  if (Object.keys(e).length > 0) return;   // stop if invalid

  setIsLoading(true);
  try {
    await signUp({
      name: fullname,
      email,
      password,
      rePassword: password, // no "confirm password" field yet, so send the same value
      phone: mobilenumber,
    });
    Toast.show({ type: 'success', text1: 'Account created', text2: 'Please sign in' });
    navigation.replace('Login');
  } catch (err: any) {
    // The API sends back a readable message, e.g. "Account Already Exists"
    const message = err?.response?.data?.message ?? 'Something went wrong, please try again';
    Toast.show({ type: 'error', text1: 'Registration failed', text2: message });
  } finally {
    setIsLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
<Image source={route[0]} style={styles.image} />
      <SizeBox height={86} />

<AppTextField label="Full Name" placeholder="Enter your Full Name" value={fullname} onChangeText={setFullName} error={errors.fullName} />
<AppTextField label="Mobile Number" placeholder="Enter your Mobile Number" value={mobilenumber} onChangeText={setMobileNumber} error={errors.MobileNumber} />

     
<AppTextField label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} error={errors.email} />

<AppTextField label="Password" placeholder="Enter your password" secureTextEntry value={password} onChangeText={setPassword} error={errors.password} />

<Pressable style={styles.button} onPress={onRegister}>
  <Text style={[AppTextStyles.semiBold20s600w, styles.buttonText]}>
    {isLoading ? <ActivityIndicator/> : 'Register'}
  </Text>
</Pressable>

<Pressable
  style={({ pressed }) => [styles.create_account_btn, pressed && { opacity: 0.6 }]}
  onPress={() => navigation.navigate('Login')}
>
  {({ pressed }) => (
    <Text
      style={[
        AppTextStyles.medium18s500w,
        styles.create_account_text,
        pressed && { textDecorationLine: 'underline' },
      ]}
    >
      have an account? Signin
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
    padding: 14,
  },
  image: {
    alignSelf: 'center',
  },


  button: {
    backgroundColor:AppColors.white,
    padding: 18,
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: AppColors.blue,
   
  },
  create_account_btn:{
    marginTop: 14,

  },
  create_account_text:{
    textAlign:'center'
  }
});
