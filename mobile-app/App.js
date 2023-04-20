import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Text,
  View,
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Linking,
  Share,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { HomeScreen, UploadPage, About } from "./screens/screen.js";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";

const CustomDrawer = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ backgroundColor: "#fff" }}
      >
        <ImageBackground
          source={require("./assets/bg3.png")}
          style={{ padding: 20 }}
        >
          <Image
            source={require("./assets/avatar.png")}
            style={{
              height: 80,
              width: 80,
              borderRadius: 40,
              marginBottom: 10,
            }}
          />
          <Text
            style={{
              color: "#fff",
              fontSize: 18,
              marginBottom: 5,
              fontWeight: "bold",
            }}
          >
            {" "}
            User Account{" "}
          </Text>
        </ImageBackground>
        <View style={{ flex: 1, backgroundColor: "#fff", paddingTop: 10 }}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: "#ccc" }}>
        <TouchableOpacity
          onPress={() => {
            Linking.openURL("mailto:tiballi.project@gmail.com");
          }}
          style={{ paddingVertical: 10 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="mail-outline" size={22} />
            <Text style={{ fontSize: 15, marginLeft: 5 }}>Contact us</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onShare()}
          style={{ paddingVertical: 10 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="share-social-outline" size={22} />
            <Text style={{ fontSize: 15, marginLeft: 5 }}>Tell a friend</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ padding: 10, borderTopWidth: 1, borderTopColor: "#ccc" }}>
        <TouchableOpacity
          onPress={() => {}}
          style={{ paddingVertical: 5, alignItems: "center" }}
        >
          <View
            style={{
              padding: 20,
              paddingTop: 0,
              flexDirection: "row",
              height: 70,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("./assets/W4RA_logo.jpg")}
              style={{
                height: 50,
                flex: 1,
                resizeMode: "contain",
                marginRight: 5,
              }}
            />
            <Image
              source={require("./assets/logo_Tiballi_2.png")}
              style={{
                height: 70,
                flex: 1,
                resizeMode: "contain",
              }}
            />
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 13, marginLeft: 5 }}>
              OTHER RESOURCES:
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              paddingVertical: 7,
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  "https://dagbani-speak.web.app/PrivacyPolicyPage#mitLicense"
                )
              }
            >
              <Text style={{ fontSize: 13 }}>MIT License</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  "https://dagbani-speak.web.app/PrivacyPolicyPage#termsAndConditions"
                )
              }
            >
              <Text style={{ fontSize: 13 }}>Terms & Conditions</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const Drawer = createDrawerNavigator();

function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        drawerContent={(props) => <CustomDrawer {...props} />}
      >
        <Drawer.Screen
          name="Record words"
          component={HomeScreen}
          options={({ navigation }) => ({
            drawerIcon: ({ focused }) => (
              <Ionicons
                name="mic-outline"
                size={24}
                color={focused ? "#00357B" : "black"}
              />
            ),
          })}
        />
        <Drawer.Screen
          name="Upload recordings"
          component={UploadPage}
          options={({ navigation }) => ({
            drawerIcon: ({ focused }) => (
              <Ionicons
                name="cloud-upload-outline"
                size={24}
                color={focused ? "#00357B" : "black"}
              />
            ),
          })}
        />
        <Drawer.Screen
          name="About us"
          component={About}
          options={({ navigation }) => ({
            drawerIcon: ({ focused }) => (
              <Ionicons
                name="business-outline"
                size={24}
                color={focused ? "#00357B" : "black"}
              />
            ),
          })}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const onShare = async () => {
  try {
    const result = await Share.share({
      message:
        "Hey, I wanted to share this cool app called 'Dagbani Speak' with you. It's a crowdsourcing app that collects voice recordings and transcriptions of Dagbani words and phrases to improve automatic speech recognition and voice-to-text technology! https://dagbani-speak.web.app/",
      title: "Dagbani Speak",
      url: "https://dagbani-speak.web.app/",
    });
    if (result.action === Share.sharedAction) {
      console.log("Shared successfully");
    } else if (result.action === Share.dismissedAction) {
      console.log("Share cancelled");
    }
  } catch (error) {
    console.error(error.message);
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  background: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  avatarContainer: {
    alignItems: "center",
    padding: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "white",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    color: "white",
  },
  drawerContainer: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
});

export default App;
