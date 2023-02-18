import { Audio } from "expo-av";
import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { SubmitCorrect1Word } from "./Modals/SubmitCorrect1Word.js";
import { Button, StyleSheet, Text, View, Modal } from "react-native";

const RecordingSectionManyWord = (props) => {
  let [index, setIndex] = useState(0);
  let [message, setMessage] = React.useState("");
  let [recording, setRecording] = React.useState();
  let [recordings, setRecordings] = React.useState([]);
  let [currentRecording, setCurrentRecording] = useState(null);

  const words = [
    { id: 1, word: "Hello" },
    { id: 2, word: "World" },
    { id: 3, word: "React" },
    { id: 4, word: "Native" },
  ];

  //Modal ---------------------------------------------------------
  const [isModalVisibleCorrectSubmit, setisModalVisibleCorrectSubmit] =
    useState(false);
  const [chooseDataCorrectSubmit, setischooseDataCorrectSubmit] = useState();

  const changeModalVisibleCorrectSubmit = (bool) => {
    setisModalVisibleCorrectSubmit(bool);
  };

  //Empty the recordings array
  // Add a new state variable to keep track of the previous recordings
  const [previousRecordings, setPreviousRecordings] = React.useState([]);

  // Add a useEffect hook to log the recordings array when it changes
  React.useEffect(() => {
    console.log(recordings);
    setPreviousRecordings(recordings);
  }, [recordings]);

  const setDataCorrectSubmit = (data) => {
    setischooseDataCorrectSubmit(data);
    if (data == "Return") {
      changeModalVisibleCorrectSubmit(false);
      props.setSubmitedWord(true);
    }
  };

  async function updateJSONFile(fileName) {
    const path = `${FileSystem.documentDirectory}${
      "RecordingsTiballi/" + fileName
    }`;
    let isFileExists = false;

    try {
      const info = await FileSystem.getInfoAsync(path);
      isFileExists = info.exists;
    } catch (error) {
      console.log(error);
    }

    if (!isFileExists) {
      try {
        console.log("exist");
        await FileSystem.writeAsStringAsync(path, JSON.stringify({}), {
          encoding: FileSystem.EncodingType.UTF8,
        });
      } catch (error) {
        console.log(error);
      }
    }
    let fileContents = {};
    const fileData = await FileSystem.readAsStringAsync(path);
    if (fileData) {
      fileContents = JSON.parse(fileData);
    }
    let lastID = 0;
    if (Object.keys(fileContents).length > 0) {
      lastID = Math.max(...Object.keys(fileContents));
    }

    for (const recording of recordings) {
      if (recording.file !== "empty") {
        let fileArray = recording.file.split("/");
        let name = fileArray[fileArray.length - 1];
        const newID = lastID + 1;
        fileContents = Object.assign({}, fileContents, {
          [newID]: {
            sound: recording.sound,
            ID: newID,
            duration: recording.duration,
            date: recording.date,
            time: recording.time,
            fileURI: recording.file,
            fileName: name,
            categoryID: recording.categoryID,
            wordID: recording.wordID,
            wordName: recording.wordName,
          },
        });
        lastID = newID;
      }
    }

    await FileSystem.writeAsStringAsync(path, JSON.stringify(fileContents), {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }

  async function printFilesInDirectory(directory) {
    try {
      const files = await Expo.FileSystem.readDirectoryAsync(directory);
      console.log(files);
    } catch (error) {
      console.error(error);
    }
  }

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
      console.log("Directory contents: ", directoryContents);
    }
  }

  async function saveRecordingsPhone(directoryName) {
    const directoryPath = FileSystem.documentDirectory + directoryName;
    const { exists, isDirectory } = await FileSystem.getInfoAsync(
      directoryPath
    );

    if (!exists) {
      await FileSystem.makeDirectoryAsync(directoryPath);
      //console.log("Directory created");
    } else if (!isDirectory) {
      //console.log(`A file with the name ${directoryName} already exists`);
    } else {
      //console.log(`The directory ${directoryName} already exists`);
      recordings.forEach(async (recording) => {
        if (recording.file !== "empty") {
          //const testFile = directoryPath + "/test.txt";
          //await FileSystem.writeAsStringAsync(testFile, "This is a test file.");
          //console.log("Test file created");
          const destination =
            directoryPath + "/" + recording.file.split("/").pop();
          await FileSystem.copyAsync({
            from: recording.file,
            to: destination,
          });
        }
      });

      saveRecordingsPhone("RecordingsTiballi");
    }
  }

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

    let fileContents = {};
    try {
      const path = `${dirPath}/${fileName}`;
      const fileData = await FileSystem.readAsStringAsync(path);
      if (fileData) {
        fileContents = JSON.parse(fileData);
      }
    } catch (error) {
      console.log(error);
    }

    if (fileContents[id]) {
      let fileToDelete = fileContents[id].fileName;
      console.log(fileToDelete);
      deleteFile(fileToDelete);

      /*   const pathJson = `${FileSystem.documentDirectory}${
        "RecordingsTiballi/" + fileName
      }`;

      delete fileContents[id];
      await FileSystem.writeAsStringAsync(
        pathJson,
        JSON.stringify(fileContents),
        {
          encoding: FileSystem.EncodingType.UTF8,
        }
      );*/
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
    } catch (error) {
      console.log(error);
    }

    console.log(fileContents);
  }

  const handleSkip = (index) => {
    if (index + 1 == words.length) {
      handleSubmit(index);
      return;
    }
    if (index + 1 != words.length) setIndex(index + 1);
    let updatedRecordings = [...recordings];
    updatedRecordings[index] = { duration: 0, file: "empty", sound: "empty" };
    setRecordings(updatedRecordings);
    //function for submiting
  };

  async function handleSubmit(index) {
    setRecordings([...recordings]);
    checkSavePermission();
    saveRecordingsPhone("RecordingsTiballi");
    updateJSONFile("RecordingsPhone.json");
    //deleteFile("recording-685d1b3d-322c-42e7-90d0-9bff3674f2b5.3gp");
    //deleteFromJSONFile("RecordingsPhone.json", 1);
    //deleteFile("recording-685d1b3d-322c-42e7-90d0-9bff3674f2b5.3gp");
    //printDirectoryFiles("RecordingsTiballi");
    //readJSONFile("RecordingsPhone.json");
    console.log("edo");
    setRecordings([]);
    console.log(recordings);
    //readJSONFile("RecordingsPhone.json");

    changeModalVisibleCorrectSubmit(true);
  }

  async function checkSavePermission() {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.status != "granted") {
      return;
    }
  }

  async function handleSave(index) {
    if (recordings[index] == undefined) {
      console.log("show modal with error - dont save");
      return;
    }
    setIndex(index + 1);
    setCurrentRecording(null);
    setRecordings([...recordings]);
  }

  async function startRecording() {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status === "granted") {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });
        const { recording } = await Audio.Recording.createAsync(
          Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY
        );
        setRecording(recording);
        setCurrentRecording(recording);
      } else {
        setMessage("Please grant permission to app to access microphone");
      }
    } catch (err) {
      console.error("Failed to start recording", err);
    }
  }

  async function stopRecording() {
    setRecording(undefined);
    setCurrentRecording(null);

    await recording.stopAndUnloadAsync();

    let updatedRecordings = [...recordings];
    const { sound, status } = await recording.createNewLoadedSoundAsync();
    // replace the previously recorded audio for the current word
    const date = new Date();
    updatedRecordings[index] = {
      sound: sound,
      duration: getDurationFormatted(status.durationMillis),
      file: recording.getURI(),
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString(),
      categoryID: props.categoryID,
      wordID: words[index].id,
      wordName: words[index].word,
    };
    setRecordings(updatedRecordings);
  }

  function displayRecordingsData(recordings) {
    recordings.forEach((recordingLine, index) => {
      console.log("Recording", index + 1);
      console.log("Duration:", recordingLine.duration);
      console.log("File Name:", recordingLine.file);
      console.log("Sound:", recordingLine.sound);
    });
  }

  function getDurationFormatted(millis) {
    const minutes = millis / 1000 / 60;
    const minutesDisplay = Math.floor(minutes);
    const seconds = Math.round((minutes - minutesDisplay) * 60);
    const secondsDisplay = seconds < 10 ? `0${seconds}` : seconds;
    return `${minutesDisplay}:${secondsDisplay}`;
  }

  function getRecordingLines() {
    return recordings.map((recordingLine, i) => {
      if (!recordingLine || i !== index) return null;

      return (
        <View key={i} style={styles.recordingsList}>
          <Text style={styles.fill}>
            Recording {i + 1} - {recordingLine.duration}
          </Text>
          <FontAwesome.Button
            name="headphones"
            onPress={() => recordingLine.sound.replayAsync()}
            style={styles.buttonWrapper}
          >
            {"PLAY "}
          </FontAwesome.Button>
        </View>
      );
    });
  }

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "center",
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontStyle: "italic",
            marginBottom: 20,
            color: "grey",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          " {words[index].word} "
        </Text>
      </View>
      <View style={styles.buttonWrapper}>
        <FontAwesome.Button
          name={
            recording
              ? "stop"
              : recordings[index] == null
              ? "microphone"
              : "repeat"
          }
          onPress={recording ? stopRecording : startRecording}
          style={styles.buttonWrapper}
        >
          {recording
            ? "Stop Recording"
            : recordings[index] == null
            ? "Start Recording"
            : "Record Again"}
        </FontAwesome.Button>
      </View>
      {recording ? (
        <Text style={styles.recordingmessage}>
          {" "}
          You are currently recording...
        </Text>
      ) : null}

      {getRecordingLines()}
      <StatusBar style="auto" />
      <View style={styles.buttonWrapperSubmitView}>
        {index !== words.length - 1 ? (
          <View
            style={[
              styles.buttonsContainer,
              {
                flexDirection: "row",
                justifyContent: "space-between",
              },
            ]}
          >
            <FontAwesome.Button
              name={"step-forward"}
              color="#cc5500"
              title="Skip"
              onPress={() => handleSkip(index)}
              underlayColor="#fff"
              activeOpacity={1}
              style={[styles.buttonWrapperSkip, { backgroundColor: "#fff" }]}
            >
              Skip the word
            </FontAwesome.Button>
            <View style={{ width: 15 }} />
            <FontAwesome.Button
              name={"save"}
              color="#3f9d2f"
              onPress={() => handleSave(index)}
              style={styles.buttonWrapperSave}
            >
              Save and Continue
            </FontAwesome.Button>
          </View>
        ) : (
          <View
            style={[
              styles.buttonsContainer,
              {
                flexDirection: "row",
                justifyContent: "space-between",
              },
            ]}
          >
            <FontAwesome.Button
              name={"step-forward"}
              color="#cc5500"
              title="Skip"
              onPress={() => handleSkip(index)}
              underlayColor="#fff"
              activeOpacity={1}
              style={[styles.buttonWrapperSkip, { backgroundColor: "#fff" }]}
            >
              Skip and Submit
            </FontAwesome.Button>
            <View style={{ width: 15 }} />
            <FontAwesome.Button
              name={"save"}
              color="#00357B"
              title="Skip"
              onPress={() => handleSubmit(index)}
              style={[styles.buttonWrapperSubmit]}
            >
              Finish and Submit
            </FontAwesome.Button>
          </View>
        )}
      </View>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisibleCorrectSubmit}
        nRequestClose={() => changeModalVisibleCorrectSubmit(false)}
      >
        <SubmitCorrect1Word
          changeModalVisible={changeModalVisibleCorrectSubmit}
          setData={setDataCorrectSubmit}
          headerText="Saved Successfully"
          descriptionText="Congratulations! Your recording has been saved successfully to your local device. You can now record more words or phrases, or you can visit the Upload Recording page to save your recordings online."
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  recordingsList: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  fill: {
    flex: 1,
    margin: 16,
  },
  button: {
    margin: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
  },
  buttonWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    backgroundColor: "#00357B",
  },
  buttonWrapperSkip: {
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#cc5500",
    backgroundColor: "#fff",
    borderWidth: 2.5,
  },
  buttonWrapperSave: {
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#3f9d2f",
    backgroundColor: "#fff",
    borderWidth: 2.5,
  },
  buttonWrapperSubmit: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#00357B",
    backgroundColor: "#fff",
    borderWidth: 2.5,
  },
  buttonWrapperSubmitView: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 50,
  },
  recordingmessage: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    color: "red",
    paddingTop: 15,
    paddingBottom: 10,
  },
});

export default RecordingSectionManyWord;
