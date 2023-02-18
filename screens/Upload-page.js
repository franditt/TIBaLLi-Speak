import { Audio } from "expo-av";
import Checkbox from "expo-checkbox";
import * as FileSystem from "expo-file-system";
import { FontAwesome } from "@expo/vector-icons";
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  ScrollView,
} from "react-native";
import { EmptySelection } from "./Components/Modals/SubmitEmptySelection.js";
import { CheckConnectionDefault } from "./Components/Modals/CheckConnectionDefault.js";
import { SubmitCorrect1Word } from "./Components/Modals/SubmitCorrect1Word.js";

const UploadPage = () => {
  //Modal ---------------------------------------------------------
  const [isModalEmptySelectionRecording, setisModalEmptySelectionRecording] =
    useState(false);
  const [chooseDataCorrectSubmit, setischooseDataCorrectSubmit] = useState();

  const changeModalEmptySelectionRecording = (bool) => {
    setisModalEmptySelectionRecording(bool);
  };

  const setEmptyRecordingSelection = (data) => {
    setischooseDataCorrectSubmit(data);
    if (data == "Okay") {
      changeModalEmptySelectionRecording(false);
    }
  };

  const [checked, setChecked] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      let fileUri =
        FileSystem.documentDirectory + "RecordingsTiballi/RecordingsPhone.json";
      let fileExists = await FileSystem.getInfoAsync(fileUri);

      if (fileExists.exists) {
        let fileContent = await FileSystem.readAsStringAsync(fileUri);
        let jsonData = JSON.parse(fileContent);
        let audioFiles = Object.values(jsonData).map((item) => ({
          name: item.ID,
          date: item.date,
          time: item.time,
          category: item.wordName,
          sound: item.sound,
          file: item.fileURI,
        }));

        setData(audioFiles);
      }
    }
    fetchData();
  }, [data]);

  const handleSubmit = () => {
    let checkBoxes = checkedIndexes;
    console.log(checkBoxes);
    if (checkBoxes.length == 0) {
      //modal notifying
      changeModalEmptySelectionRecording(true);
      return;
    }
  };

  const handleDelete = (index) => {
    console.log(`Deleting file: ${data[index].name}`);
  };

  const handlePlay = async (index, recordingUri, soundData) => {
    console.log(`Playing file: ${data[index].name}`);
    const { sound } = await Audio.Sound.createAsync(
      { uri: recordingUri },
      { shouldPlay: false }
    );

    // Apply sound data if available
    if (soundData) {
      await sound.setVolumeAsync(soundData.volume);
      await sound.setPositionAsync(soundData.position);
      await sound.setRateAsync(soundData.rate);
    }

    await sound.playAsync();
  };
  const checkedIndexes = checked.reduce((acc, curr, index) => {
    if (curr) {
      return [...acc, index];
    } else {
      return acc;
    }
  }, []);

  /*Usefull helpful function- DONT delete*/
  async function readJSONFile(fileName) {
    const path = `${FileSystem.documentDirectory}${
      "RecordingsTiballi/" + fileName
    }`;
    let fileContents = {};

    try {
      const info = await FileSystem.getInfoAsync(path);
      if (!info.exists) {
        console.log("The file does not exist");
        return;
      }
    } catch (error) {
      console.log(error);
    }

    try {
      const fileData = await FileSystem.readAsStringAsync(path);
      if (fileData) {
        fileContents = JSON.parse(fileData);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleToggle = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  async function printDirectoryFiles(directoryName) {
    const directoryPath = FileSystem.documentDirectory + directoryName;
    const { exists, isDirectory } = await FileSystem.getInfoAsync(
      directoryPath
    );

    if (!exists) {
      await FileSystem.makeDirectoryAsync(directoryPath);
      console.log("Directory created");
    } else if (!isDirectory) {
      console.log(`A file with the name ${directoryName} already exists`);
    } else {
      const directoryContents = await FileSystem.readDirectoryAsync(
        directoryPath
      );
    }
  }
  //   console.log(checkedIndexes);

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text
          style={{
            fontSize: 16,
            marginLeft: 10,
            marginTop: 10,
            color: "#00357B",
            fontWeight: "bold",
          }}
        >
          All of your recordings are saved locally on your device and you can
          manage your recordings from the list below.
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginLeft: 10,
            marginTop: 10,
            color: "#00357B",
            fontWeight: "bold",
          }}
        >
          You can select the recordings that you want to upload to our server
          online by clicking the button below.
        </Text>
      </View>
      <View style={styles.container}>
        {data.map((file, index) => (
          <View key={index} style={styles.rowContainer}>
            <View style={styles.row}>
              <Checkbox
                value={checked[index]}
                onValueChange={() => handleToggle(index)}
                color="#4F6D7A"
                style={styles.checkbox}
              />
              <View style={styles.textContainer}>
                <View style={styles.nameAndDate}>
                  <Text style={styles.fileName}>Recording {file.name}</Text>
                  <Text style={styles.date}>
                    {file.date} {file.time}
                  </Text>
                </View>
                <View style={styles.categoryContainer}>
                  <Text style={styles.category}>Recorded Word:</Text>
                  <Text style={styles.category}>"{file.category}"</Text>
                </View>
              </View>
            </View>
            <View style={styles.actionsRow}>
              <TouchableOpacity
                onPress={() => handleDelete(index)}
                style={styles.actionContainer}
              >
                <FontAwesome
                  name="trash-o"
                  style={[styles.icon, styles.DeleteIcon]}
                />
                <Text style={[styles.actionText, styles.DeleteText]}>
                  Delete
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handlePlay(index, file.file, file.sound)}
                style={styles.actionContainer}
              >
                <FontAwesome
                  name="play-circle-o"
                  style={[styles.icon, styles.PlayIcon]}
                />
                <Text style={[styles.actionText, styles.PlayText]}>Play</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <View
        style={[
          styles.buttonWrapper,
          {
            flexDirection: "row",
            justifyContent: "space-between",
          },
        ]}
      >
        <FontAwesome.Button
          name={"cloud-upload"}
          color="#008000"
          title="Upload"
          onPress={() => handleSubmit()}
          underlayColor="#008000"
          activeOpacity={1}
          style={[styles.buttonWrapperSkip, { backgroundColor: "#fff" }]}
          fontsize={50}
        >
          Upload the selected files
        </FontAwesome.Button>
      </View>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalEmptySelectionRecording}
        nRequestClose={() => changeModalEmptySelectionRecording(false)}
      >
        <EmptySelection
          changeModalVisible={changeModalEmptySelectionRecording}
          setData={setEmptyRecordingSelection}
          headerText="Uploading error"
          descriptionText="WARNING: Please select all the recording files that you want to upload before clicking this button."
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalEmptySelectionRecording}
        nRequestClose={() => changeModalEmptySelectionRecording(false)}
      >
        <EmptySelection
          changeModalVisible={changeModalEmptySelectionRecording}
          setData={setEmptyRecordingSelection}
          headerText="Uploading error"
          descriptionText="WARNING: Please select all the recording files that you want to upload before clicking this button."
        />
      </Modal>
    </ScrollView>
  );
};

export default UploadPage;

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  buttonWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    backgroundColor: "#00357B",
    marginBottom: 20,
  },
  buttonWrapperSkip: {
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#008000",
    backgroundColor: "#008000",
    borderWidth: 2.5,
  },
  rowContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
    backgroundColor: "#fff",
    width: "100%",
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    backgroundColor: "#f2f2f2",
    padding: 10,
  },
  textContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 10,
  },
  fileName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  date: {
    fontSize: 14,
    color: "#666",
  },
  categoryContainer: {
    flex: 0.9,
  },
  actionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  icon: {
    fontSize: 24,
    color: "#333",
    marginRight: 5,
  },
  actionText: {
    fontSize: 18,
    color: "#333",
  },
  checkbox: {
    alignSelf: "center",
  },
  DeleteText: {
    color: "#b22222",
  },
  PlayText: {
    color: "#1338BE",
  },
  DeleteIcon: {
    color: "#b22222",
  },
  PlayIcon: {
    color: "#1338BE",
  },
  category: {
    color: "#999",
    fontSize: 14,
    marginLeft: 10,
  },
});
