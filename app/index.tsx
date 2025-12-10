import { useState } from "react"
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native"
import "../global.css"
import { Link } from "expo-router"

// can't use html tags
// div - <View></View>
// p, h$, - <Text></Text>
// Flexbox is default
// web -> flex dir default row,
// React native - > flex dir default col
const Index = () => {
  const [data, setData] = useState("")
  return (
    <View style={styles.container} className="bg-blue-500">
      <Link href={"/home"} className="bg-black border text-white">
        Home
      </Link>
      <Link href={"/test/sample"} className="bg-black border text-white">
        Sample
      </Link>

      <Text style={styles.text}>Hello, AMD</Text>
      <TextInput
        value={data}
        // onChange={(e) => setData(e.target.value)}
        onChangeText={setData}
      />
      {/* <Button></Button> */}
      <TouchableOpacity onPress={() => {}}>
        <Text>Click me</Text>
      </TouchableOpacity>
      {/* <Image */}
      {/* <ScrollView */}
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
  container: {
    flex: 1, // vh, dhv for use flex: 1
    // height: "100vh" - wrong
    width: "100%",
    justifyContent: "center"
  },
  text: { fontSize: 20 },
  temp: {},
  sample: {}
})
