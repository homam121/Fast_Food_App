import { View, Text , Button} from 'react-native'
import { router } from 'expo-router'


const SignUp = () => {
  return (
    <View>
      <Text>sign-up</Text>
      <Button title='Sign In' onPress={()=>{router.push("/(auth)/sign-in")}} />
    </View>
  )
}

export default SignUp