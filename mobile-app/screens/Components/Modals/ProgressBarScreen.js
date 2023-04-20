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
import firebase from "../../../firebaseConfig.js";
import { storage } from "../../../firebaseConfig.js";
import { ref, uploadBytes } from "firebase/storage";
import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system";

const WIDTH = Dimensions.get("window").width;
const HEIGHT_MODAL = 230;
const ProgressBarScreen = (props) => {
  const netInfo = useNetInfo();
  const [progress, setProgress] = useState(0);
  const [loadingBarScreen, setloadingBarScreen] = useState(false);
  const [succesfulScreen, setsuccesfulScreen] = useState(false);
  const [firstScreen, setfirstScreen] = useState(true);
  const [havingAnError, sethavingAnError] = useState(false);
  const [failureScreen, setfailureScreen] = useState(false);

  const percentage = Math.round(progress * 100);

  closeModal = (bool, data) => {
    props.changeModalVisible(bool, data);
    props.setData(data);
  };

  // Define a function to update the progress value
  const updateProgress = (progress) => {
    setProgress(progress);
  };

  async function checkSavePermission() {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.status != "granted") {
      return;
    }
  }

  /*async function handleSubmit() {
    setfirstScreen(false);
    setloadingBarScreen(true);
    checkSavePermission();
    props.checkBoxes.forEach(UploadData);
  }*/

  async function UploadData(index, i) {
    await new Promise((resolve) => setTimeout(resolve, 2000 * i));
    updateProgress((i + 1) / props.checkBoxes.length);
    printDirectoryFiles("RecordingsTiballi");

    const fileRef = ref(
      storage,
      `recordings/Category${props.dataArray[index].categoryID}/Word${props.dataArray[index].wordID}/${props.dataArray[index].fileName}`
    );
    const response = await fetch(props.dataArray[index].file);
    const blob = await response.blob();

    const metadata = {
      customMetadata: {
        author: props.dataArray[index].author,
        gender: props.dataArray[index].gender,
      },
    };

    return uploadBytes(fileRef, blob, metadata).then(() => {
      return Promise.all([
        deleteFromJSONFile("RecordingsPhone.json", props.dataArray[index].ID),
        deleteFile(props.dataArray[index].fileName),
      ]);
    });
  }

  async function handleSubmit() {
    setfirstScreen(false);
    setloadingBarScreen(true);
    checkSavePermission();

    try {
      await Promise.all(props.checkBoxes.map(UploadData));
      setloadingBarScreen(false);
      setsuccesfulScreen(true);
    } catch (error) {
      sethavingAnError(true);
      console.log(error);
      setloadingBarScreen(false);
      setfailureScreen(true);
    }
  }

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
    }
  }

  /*async function UploadData(index, i) {
    await new Promise((resolve) => setTimeout(resolve, 2000 * i));
    updateProgress((i + 1) / props.checkBoxes.length);
    printDirectoryFiles("RecordingsTiballi");

    const fileRef = ref(
      storage,
      `recordings/Category${props.dataArray[index].categoryID}/Word${props.dataArray[index].wordID}/${props.dataArray[index].fileName}`
    );
    const response = await fetch(props.dataArray[index].file);
    const blob = await response.blob();

    const metadata = {
      customMetadata: {
        author: props.dataArray[index].author,
        gender: props.dataArray[index].gender,
      },
    };

    uploadBytes(fileRef, blob, metadata)
      .then(() => {
        Promise.all([
          deleteFromJSONFile("RecordingsPhone.json", props.dataArray[index].ID),
          deleteFile(props.dataArray[index].fileName),
        ]).then(() => {
          setloadingBarScreen(false);
          setsuccesfulScreen(true);
        });
      })
      .catch((error) => {
        sethavingAnError(true);
        console.log(error);
        setloadingBarScreen(false);
        setfailureScreen(true);
      });
  }*/

  /*Usefull helpful function- DONT delete*/
  async function deleteFile(fileName) {
    const directoryPath = FileSystem.documentDirectory + "RecordingsTiballi";
    const filePath = `${directoryPath}/${fileName}`;
    const { exists } = await FileSystem.getInfoAsync(filePath);
    if (exists) {
      await FileSystem.deleteAsync(filePath);
      //      console.log(`Deleted file: ${fileName}`);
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

  return (
    <TouchableOpacity disabled={true} style={styles.container}>
      {firstScreen && (
        <View style={styles.modal}>
          <View style={styles.textView}>
            <View style={styles.header}>
              <Icon
                name="cloud-upload"
                color="#1338BE"
                size={38}
                style={{
                  float: "right",
                  marginLeft: 30,
                }}
              />
              <Text
                style={[
                  styles.text,
                  { fontSize: 24, marginRight: 30, color: "#1338BE" },
                ]}
              >
                Uploading files...
              </Text>
            </View>
            <Text style={[styles.text, { fontWeight: "light", marginTop: 20 }]}>
              Uploading will delete the files from your device and upload them
              to the cloud for further use. Are you sure you want to proceed ?
            </Text>
          </View>

          <View style={styles.buttonsView}>
            <TouchableOpacity
              style={styles.touchableOpacity}
              onPress={() => closeModal(false, "Back")}
            >
              <Text style={[styles.text, { color: "grey" }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.touchableOpacity}
              onPress={() => handleSubmit()}
            >
              <Text style={[styles.text, { color: "#1338BE" }]}>
                Upload files
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {loadingBarScreen && (
        <View style={styles.modal}>
          <View style={styles.textView}>
            <View style={styles.header}>
              <Text style={[styles.text, { fontSize: 22, marginRight: 30 }]}>
                Uploading data to server. Please wait...
              </Text>
            </View>

            <ProgressBar
              style={{ width: 200, height: 10, marginTop: 30 }}
              progress={progress}
              color={"blue"}
            />
            <Text style={styles.text}>{percentage}%</Text>
          </View>
        </View>
      )}
      {succesfulScreen && (
        <View style={styles.modal}>
          <View style={styles.textView}>
            <View style={styles.header}>
              <Icon
                name="check-circle"
                color="green"
                size={38}
                style={{
                  float: "right",
                  marginLeft: 30,
                }}
              />
              <Text
                style={[
                  styles.text,
                  { fontSize: 24, marginRight: 30, color: "green" },
                ]}
              >
                Upload successful!
              </Text>
            </View>
            <Text style={[styles.text, { fontWeight: "light", marginTop: 20 }]}>
              Congratulations! Your recordings have been successfully uploaded
              to the server.
            </Text>
          </View>

          <View style={styles.buttonsView}>
            <TouchableOpacity
              style={styles.touchableOpacity}
              onPress={() => closeModal(false, "Back")}
            >
              <Text style={[styles.text, { color: "grey" }]}>Return Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {failureScreen && (
        <View style={styles.modal}>
          <View style={styles.textView}>
            <View style={styles.header}>
              <Icon
                name="warning"
                color="#b22222"
                size={38}
                style={{
                  float: "right",
                  marginLeft: 30,
                }}
              />
              <Text
                style={[
                  styles.text,
                  { fontSize: 24, marginRight: 30, color: "#b22222" },
                ]}
              >
                Upload failed!
              </Text>
            </View>
            <Text style={[styles.text, { fontWeight: "light", marginTop: 20 }]}>
              Please try again later or check your internet connection. If you
              continue to experience issues, please contact us for further
              assistance. Thank you.
            </Text>
          </View>

          <View style={styles.buttonsView}>
            <TouchableOpacity
              style={styles.touchableOpacity}
              onPress={() => closeModal(false, "ErrorBack")}
            >
              <Text style={[styles.text, { color: "grey" }]}>Return Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
