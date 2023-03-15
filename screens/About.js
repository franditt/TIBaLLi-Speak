import React from "react";
import { StyleSheet, View, Text, Image, ScrollView } from "react-native";

const AboutContent = () => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View
          style={{
            padding: 20,
            paddingTop: 0,
            flexDirection: "row",
            height: 90,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={require("../assets/W4RA_logo.jpg")}
            style={{
              height: 70,
              flex: 1,
              resizeMode: "contain",
              marginRight: 5,
            }}
          />
          <Image
            source={require("../assets/logo_Tiballi_2.png")}
            style={{
              height: 90,
              flex: 1,
              resizeMode: "contain",
            }}
          />
        </View>
        <Text style={styles.title}>
          TIBaLLi: Making AI Work for Internet Inclusiveness in the Global South
        </Text>
        <Text style={[styles.text, { marginTop: 20 }]}>
          The TIBaLLi project aims to deliver a novel and participatory AI
          method that can deal with many "small" local languages in spoken form.
          This project uses crowd-sourcing and field experimentation to develop
          a new approach to participatory AI that is especially relevant for the
          Global South.
        </Text>
        <Text style={styles.subtitle}>
          Future Applications of TIBaLLi Project:
        </Text>
        <Text style={styles.text}>
          The TIBaLLi project will also explore new ways to deliver information
          in speech and local languages to communities beyond the current
          boundaries of the internet. This will help bridge the digital divide
          in low-resource environments and empower local businesses and
          enterprises in the Global South.
        </Text>
        <Image
          source={require("../assets/About_Us.jpg")}
          style={{
            height: 200,
            resizeMode: "contain",
          }}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "white",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 25,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    marginBottom: 10,
    marginTop: 10,
  },
});

export default AboutContent;
