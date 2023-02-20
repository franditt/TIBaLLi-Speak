import { Audio } from "expo-av";
import Checkbox from "expo-checkbox";
import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system";
import { FontAwesome } from "@expo/vector-icons";
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { EmptySelection } from "./Components/Modals/SubmitEmptySelection.js";
import { CheckConnectionDefault } from "./Components/Modals/CheckConnectionDefault.js";
import { CheckConnectionStep2Pos } from "./Components/Modals/CheckConnectionStep2Pos";
import { CheckConnectionStep2Neg } from "./Components/Modals/CheckConnectionStep2Neg";
import { ProgressBarScreen } from "./Components/Modals/ProgressBarScreen";

import { DeleteARecording } from "./Components/Modals/DeleteARecording.js";
import firebase from "../firebaseConfig.js";
import { storage } from "../firebaseConfig.js";
import { ref, uploadBytes } from "firebase/storage";

const UploadPage = () => {
  //Variables
  const [progress, setProgress] = useState(0.5);
  const [deletedRecordingID, setDeletedRecordingID] = useState(null);
  const [deletedRecordingFileName, setDeletedRecordingFileName] =
    useState(null);

  //Modal ---------------------------------------------------------
  //------------------EMPTY SELECTION RECORDING -------------------
  const [isModalEmptySelectionRecording, setisModalEmptySelectionRecording] =
    useState(false);
  const [chooseDataCorrectSubmit, setischooseDataCorrectSubmit] = useState();

  const changeModalEmptySelectionRecording = (bool) => {
    setisModalEmptySelectionRecording(bool);
  };

  const setEmptyRecordingSelection = (data) => {
    if (data == "Okay") {
      changeModalEmptySelectionRecording(false);
    }
  };

  //---------------- CONNECTION DEFAULT RECORDING -------------------
  const [isModalConnectionDefault, setisModalConnectionDefault] =
    useState(false);
  const [chooseDataConnectionDefault, setischooseDataConnectionDefault] =
    useState();

  const changeModalConnectionDefault = (bool) => {
    setisModalConnectionDefault(bool);
  };

  const setModalConnectionDefault = (data) => {
    if (data == true) {
      changeModalConnectionDefault(false);
      changeModalConnectionStep2Pos(true);
    } else {
    }
  };

  //---------------- CONNECTION STEP 2 POSSITIVE RECORDING -------------------
  const [isModalConnectionStep2Pos, setisModalConnectionStep2Pos] =
    useState(false);
  const [chooseDataConnectionStep2Pos, setischooseDataConnectionStep2Pos] =
    useState();

  const changeModalConnectionStep2Pos = (bool) => {
    setisModalConnectionStep2Pos(bool);
  };

  const setModalConnectionStep2Pos = (data) => {
    console.log(data);
    if (data == "Cancel") {
      setisModalConnectionStep2Pos(false);
      console.log("edo");
      //changeModalConnectionStep2Pos(true);
    } else if (data == "Upload") {
      //changeModalConnectionStep2Neg(true);
    }
  };

  //---------------- CONNECTION STEP 2 NEGGATIVE RECORDING -------------------
  const [isModalConnectionStep2Neg, setisModalConnectionStep2Neg] =
    useState(false);
  const [chooseDataConnectionStep2Neg, setischooseDataConnectionStep2Neg] =
    useState();

  const changeModalConnectionStep2Neg = (bool) => {
    setisModalConnectionStep2Neg(bool);
  };

  const setModalConnectionStep2Neg = (data) => {
    if (data == true) {
      changeModalConnectionStep2Neg(false);
    } else {
    }
  };

  //---------------- Progress Bar Screen -------------------
  const [isModalProgressBarScreen, setisProgressBarScreen] = useState(true);
  const [chooseDataProgressBarScreen, setischooseDataProgressBarScreen] =
    useState();

  const changeModalProgressBarScreen = (bool) => {
    setisModalProgressBarScreen(bool);
  };

  const setModalProgressBarScreen = (data) => {
    if (data == true) {
      changeModalProgressBarScreen(false);
    } else {
    }
  };

  //--------------------- DELETE RECORDING -----------------------
  const [isModalDeleteRecording, setisModalDeleteRecording] = useState(false);
  const [chooseDataDeleteRecording, setischooseDataDeleteRecording] =
    useState();

  const changeModalDeleteRecording = (bool) => {
    setisModalDeleteRecording(bool);
  };

  async function checkSavePermission() {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.status != "granted") {
      return;
    }
  }

  const setDataModalDeleteRecording = (message) => {
    if (message == "Delete") {
      changeModalDeleteRecording(false);
      checkSavePermission();
      deleteFromJSONFile("RecordingsPhone.json", deletedRecordingID);
      deleteFile(deletedRecordingFileName);
      //printDirectoryFiles("RecordingsTiballi");
      //readJSONFile("RecordingsPhone.json");
    } else if (message == "Cancel") {
      changeModalDeleteRecording(false);
    }
    setDeletedRecordingID(null);
    setDeletedRecordingFileName(null);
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
          ID: item.ID,
          date: item.date,
          time: item.time,
          wordName: item.wordName,
          sound: item.sound,
          file: item.fileURI,
          fileName: item.fileName,
          categoryID: item.categoryID,
          wordID: item.wordID,
        }));

        setData(audioFiles);
      }
    }
    fetchData();
  }, [data]);

  const fetch = require("node-fetch"); // import fetch function from global window object

  async function handleSubmit() {
    let checkBoxes = checkedIndexes;
    console.log(checkBoxes);
    if (checkBoxes.length == 0) {
      //modal notifying
      changeModalEmptySelectionRecording(true);
      return;
    } else {
      //modal gia elegxo connection
      changeModalConnectionDefault(true);
      //checkBoxes.forEach(UploadData);
      //na anikso modal edo kai na allaso tin timi sto screen
    }
  }

  async function UploadData(index) {
    console.log("Index" + index);

    //deleteFromJSONFile("RecordingsPhone.json", deletedRecordingID);
    //deleteFile(deletedRecordingFileName);

    const fileRef = ref(
      storage,
      `recordings/Category${data[index].categoryID}/Word${data[index].wordID}/${data[index].fileName}`
    );
    const response = await fetch(data[index].file);
    const blob = await response.blob();
    uploadBytes(fileRef, blob).then(() => {
      console.log("File Uploaded");
    });
  }

  const handleDelete = (index) => {
    setDeletedRecordingID(data[index].ID);
    setDeletedRecordingFileName(data[index].fileName);
    changeModalDeleteRecording(true);
  };

  const handlePlay = async (index, recordingUri, soundData) => {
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
  async function deleteFile(fileName) {
    const directoryPath = FileSystem.documentDirectory + "RecordingsTiballi";
    const filePath = `${directoryPath}/${fileName}`;
    const { exists } = await FileSystem.getInfoAsync(filePath);
    if (exists) {
      await FileSystem.deleteAsync(filePath);
      console.log(`Deleted file: ${fileName}`);
    } else {
      console.log(`File: ${fileName} does not exist`);
    }
  }

  /*Usefull helpful function- DONT delete*/
  async function deleteFromJSONFile(fileName, id) {
    const dirPath = `${FileSystem.documentDirectory}RecordingsTiballi/`;
    const path = `${dirPath}/${fileName}`;
    const pathJson = `${dirPath}/${fileName}`;
    try {
      let fileContents = {};
      const fileData = await FileSystem.readAsStringAsync(path);
      if (fileData) {
        fileContents = JSON.parse(fileData);
      }
      const index = Object.keys(fileContents).find(
        (key) => fileContents[key].ID === id
      );
      if (index) {
        delete fileContents[index];
        await FileSystem.writeAsStringAsync(
          pathJson,
          JSON.stringify(fileContents),
          {
            encoding: FileSystem.EncodingType.UTF8,
          }
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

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
      console.log(fileContents);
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
    } else if (!isDirectory) {
      console.log(`A file with the name ${directoryName} already exists`);
    } else {
      const directoryContents = await FileSystem.readDirectoryAsync(
        directoryPath
      );
      console.log(directoryContents);
    }
  }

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
        {data.length == 0 && (
          <View style={styles.textContainer}>
            <View style={[styles.row, styles.emptyRowMessage]}>
              <Text style={styles.emptyData}>
                There are no voice recordings!
              </Text>
            </View>
          </View>
        )}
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
                  <Text style={styles.fileName}>Recording {file.ID}</Text>
                  <Text style={styles.date}>
                    {file.date} {file.time}
                  </Text>
                </View>
                <View style={styles.categoryContainer}>
                  <Text style={styles.category}>Recorded Word:</Text>
                  <Text style={styles.category}>"{file.wordName}"</Text>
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
        visible={isModalConnectionDefault}
        nRequestClose={() => changeModalConnectionDefault(false)}
      >
        <CheckConnectionDefault
          changeModalVisible={changeModalConnectionDefault}
          setData={setModalConnectionDefault}
          headerText="Check your connection"
          descriptionText="We recommend a download speed of at least 3Mbps to upload recording to the server."
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalConnectionStep2Pos}
        nRequestClose={() => changeModalConnectionStep2Pos(false)}
      >
        <CheckConnectionStep2Pos
          changeModalVisible={changeModalConnectionStep2Pos}
          setData={setModalConnectionStep2Pos}
          headerText="OK connection"
          descriptionText="We recommend a download speed of at least 3Mbps to upload recording to the server."
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalConnectionStep2Neg}
        nRequestClose={() => changeModalConnectionStep2Neg(false)}
      >
        <CheckConnectionStep2Neg
          changeModalVisible={changeModalConnectionStep2Neg}
          setData={setModalConnectionStep2Neg}
          headerText="No connection"
          descriptionText="We recommend a download speed of at least 3Mbps to upload recording to the server."
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalDeleteRecording}
        nRequestClose={() => changeModalDeleteRecording(false)}
      >
        <DeleteARecording
          changeModalVisible={changeModalDeleteRecording}
          setData={setDataModalDeleteRecording}
          headerText="Remove Selected Recording"
          descriptionText="WARNING: Are you sure you want to permanetly delete this recording?"
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalProgressBarScreen}
        nRequestClose={() => changeModalProgressBarScreen(false)}
      >
        <ProgressBarScreen
          changeModalVisible={changeModalProgressBarScreen}
          setData={setModalProgressBarScreen}
          progressValue={progress}
          headerText="Progress bar"
          descriptionText="WARNING: Are you sure you want to permanetly delete this recording?"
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
  emptyData: {
    fontSize: 14,
    color: "#666",
  },
  emptyRowMessage: {
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
    marginTop: 20,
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
