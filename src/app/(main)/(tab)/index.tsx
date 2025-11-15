import {StyleSheet, Alert, Button, Text, View} from 'react-native';
import {Link, useRouter} from 'expo-router';
import {SafeAreaView} from 'react-native-safe-area-context'
import Storage from 'expo-sqlite/kv-store';
import { addUser } from '@/src/redux/usersSlice';
import { useSelector, useDispatch } from 'react-redux';

const About = () => {

    //redux set data and get and update
  const  user = useSelector((state: any)=>state.user);
  const dispatch = useDispatch();
  
  const buttonPress = ()=>{
    //sqlite get data
  console.log(Storage.getItemSync('access_token'));
  
  
  };
  

  
  
  return(
    <SafeAreaView style={{
      backgroundColor: 'skyblue',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text style={{fontSize:30}}>About Page</Text>
      <Button
  title="Click me"
  color="#841584"
  onPress={buttonPress}
 />
 <Link href="Modal/modal">
        Open modal
      </Link>
      
    </SafeAreaView>
    );
}

export default About;