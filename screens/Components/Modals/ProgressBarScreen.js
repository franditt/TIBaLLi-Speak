import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Icon } from "@rneui/themed/dist";
import { useNetInfo } from "@react-native-community/netinfo";
import { ProgressBar, Colors } from "react-native-paper";

const WIDTH = Dimensions.get("window").width;
const HEIGHT_MODAL = 220;
const ProgressBarScreen = (props) => {
  const netInfo = useNetInfo();
  const [progress, setProgress] = useState(props.progressValue);
  const percentage = Math.round(progress * 100);

  closeModal = (bool, data) => {
    console.log("Is connected?", netInfo.isConnected);
    props.changeModalVisible(bool, data);
    props.setData(netInfo.isConnected);
  };

  // Define a function to update the progress value
  const updateProgress = (progress) => {
    setProgress(progress);
  };

  // Define a function to run the Expo CLI command
  const expoCommand = async (updateProgress) => {
    // Your Expo CLI command goes here
    // Call the updateProgress function to update the progress bar
    updateProgress(0.25);
    // Call the updateProgress function to update the progress bar
    updateProgress(0.5);
    // Call the updateProgress function to update the progress bar
    updateProgress(0.75);
    // Call the updateProgress function to update the progress bar
    updateProgress(1);
  };
  return (
    <TouchableOpacity disabled={true} style={styles.container}>
      <View style={styles.modal}>
        <View style={styles.textView}>
          <View style={styles.header}>
            <Icon
              name="wifi"
              color="black"
              size={38}
              style={{
                float: "right",
                marginLeft: 30,
              }}
            />
            <Text style={[styles.text, { fontSize: 22, marginRight: 30 }]}>
              {props.headerText}
            </Text>
          </View>

          <ProgressBar
            style={{ width: 200, height: 10 }}
            progress={progress}
            color={"blue"}
          />
          <Text style={styles.text}>{percentage}%</Text>
        </View>

        <View style={styles.buttonsView}>
          <TouchableOpacity
            style={styles.touchableOpacity}
            onPress={() => closeModal(false, "Check")}
          >
            <Text style={[styles.text, { color: "blue" }]}>Check now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "grey",
  },
  header: {
    flexDirection: "row",
    alignContent: "center",
  },
  modal: {
    height: HEIGHT_MODAL,
    width: WIDTH - 80,
    backgroundColor: "white",
    borderRadius: 10,
  },
  textView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 20,
    marginRight: 20,
    textAlign: "center",
  },
  buttonsView: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 20,
  },
  touchableOpacity: {
    flex: 1,
    alignItems: "center",
  },
});

export { ProgressBarScreen };
