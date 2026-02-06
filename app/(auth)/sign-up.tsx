import CustomButton from '@/components/CustomButton'
import CustomInput from '@/components/CustomInput'
import { createUser } from '@/lib/appwrite'
import { Link, router } from 'expo-router'
import { useState } from 'react'
import { Alert, Text, View } from 'react-native'

const SignUp = () => {
  const [isSubmitting, setisSubmitting] = useState(false)
  const [form, setForm] = useState({name: '', email: '', password: '' })

  const submit = async () => {


    if (!form.name || !form.email || !form.password)
     return Alert.alert('Error', 'Please enter vaild email address and password')

    setisSubmitting(true)
    try {
      // call Appwrite sign Up function
      await createUser({
        name:form.name,
        email:form.email,
        password:form.password
      })
      router.replace('/')
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'An unknown error occurred')
    } finally {
      setisSubmitting(false)
    }
  }

  return (
    <View className='gap-10 bg-white rounded-lg p-5 mt-5'>
      <CustomInput
        placeholder='Enter your fullname'
        value={form.name}
        onChangeText={text => {
          setForm(prev => ({ ...prev, name: text }))
        }}
        label='Full Name'
      />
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
      <CustomButton 
      title='Sign Up'
      isLoading={isSubmitting}
      onPress={submit}
      />

      <View className='flex justify-center mt-5 flex-row gap-2'>
        <Text className='base-regular text-gray-100'>Already have an account</Text>
        <Link href='/(auth)/sign-in' className='base-bold text-primary'>
          Sign In
        </Link>
      </View>
    </View>
  )
}

export default SignUp
