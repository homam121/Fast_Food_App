import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { signIn } from '@/lib/appwrite'
import * as Sentry from '@sentry/react-native'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { Alert, Button, Text, View } from 'react-native'
const SignIn = () => {
  const [isSubmitting, setisSubmitting] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const submit = async () => {
    const { email, password } = form
    if (!email || !password)
      return Alert.alert('Error', 'Please enter vaild email address and password')

    setisSubmitting(true)
    try {
      // call Appwrite sign In function
      await signIn({ email, password })
      router.replace('/')
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'An unknown error occurred')
      
      if (error instanceof Error) {
        Sentry.captureEvent({
          message: error.message,
          level: 'error',
          exception: { values: [{ type: error.name, value: error.message }] },
        })
      } else {
        Sentry.captureEvent({
          message: 'Unknown error occurred',
          level: 'error',
        })
      }
    } finally {
      setisSubmitting(false)
    }
  }

  return (
    <View className='gap-10 bg-white rounded-lg p-5 mt-5'>
      <CustomInput
        placeholder='Enter your email'
        value={form.email}
        onChangeText={text => {
          setForm(prev => ({ ...prev, email: text }))
        }}
        label='Email'
        keyboardType='email-address'
      />
      <CustomInput
        placeholder='Enter your password'
        value={form.password}
        onChangeText={text => {
          setForm(prev => ({ ...prev, password: text }))
        }}
        label='Password'
        secureTextEntry={true}
      />
      <CustomButton title='Sign In' isLoading={isSubmitting} onPress={submit} />

      <View className='flex justify-center mt-5 flex-row gap-1'>
        <Text className='base-regular text-gray-100 p-1'>Don't have an account ?</Text>
        <Link href='/(auth)/sign-up' className='base-bold text-primary p-1'>
          Sign Up
        </Link>
        <Button
          title='Try!'
          onPress={() => {
            Sentry.captureException(new Error('First error'))
          }}
        />
      </View>
    </View>
  )
}

export default SignIn
