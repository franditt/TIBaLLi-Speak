import { Audio } from "expo-av";
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { StyleSheet, Text, View, Modal } from "react-native";
import { SubmitEmpty1Word } from "./Modals/SubmitEmpty1Word.js";
import { FillEmptyWord } from "./Modals/FillEmptyWord.js";
import { SubmitCorrect1Word } from "./Modals/SubmitCorrect1Word.js";

const RecordingSection1Word = (props) => {
  let [index, setIndex] = useState(0);
  const [recording, setRecording] = React.useState();
  const [recordings, setRecordings] = React.useState([]);
  const [message, setMessage] = React.useState("");

  //Empty the recordings array
  // Add a new state variable to keep track of the previous recordings
  const [previousRecordings, setPreviousRecordings] = React.useState([]);

  // Add a useEffect hook to log the recordings array when it changes
  React.useEffect(() => {
    setPreviousRecordings(recordings);
  }, [recordings]);

  //Modals------------------------------------------------------------------------
  const [isModalVisibleEmptySubmit, setisModalVisibleEmptySubmit] =
    useState(false);
  const [chooseDataEmptySubmit, setischooseDataEmptySubmit] = useState();

  const changeModalVisibleEmptySubmit = (bool) => {
    setisModalVisibleEmptySubmit(bool);
  };

  const [isModalVisibleEmptyFill, setisModalVisibleEmptyFill] = useState(false);

  const changeModalVisibleEmptyFill = (bool) => {
    setisModalVisibleEmptyFill(bool);
  };

  const setDataEmptyFill = (data) => {
    setisModalVisibleEmptyFill(data);
    if (data == "Return") {
      changeModalVisibleEmptyFill(false);
    }
  };

  const setDataEmptySubmit = (data) => {
    setischooseDataEmptySubmit(data);
    if (data == "Return") {
      changeModalVisibleEmptySubmit(false);
    }
  };

  const [isModalVisibleCorrectSubmit, setisModalVisibleCorrectSubmit] =
    useState(false);
  const [chooseDataCorrectSubmit, setischooseDataCorrectSubmit] = useState();

  const changeModalVisibleCorrectSubmit = (bool) => {
    setisModalVisibleCorrectSubmit(bool);
  };

  const setDataCorrectSubmit = (data) => {
    setischooseDataCorrectSubmit(data);
    if (data == "Return") {
      changeModalVisibleCorrectSubmit(false);
      props.setSubmitedWord(true);
    }
  };

  async function checkSavePermission() {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.status != "granted") {
      return;
    }
  }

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
            author: recording.author,
            gender: recording.gender,
          },
        });
        lastID = newID;
      }
    }

    await FileSystem.writeAsStringAsync(path, JSON.stringify(fileContents), {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }

  async function updateJSONFileDetails(fileName) {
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

    // check if the nickname key exists and update its value if it does
    if (fileContents.hasOwnProperty("nickname")) {
      fileContents["nickname"] = props.name;
    } else {
      // create the nickname key if it doesn't exist
      fileContents["nickname"] = props.name;
    }

    // check if the gender key exists and update its value if it does
    if (fileContents.hasOwnProperty("gender")) {
      fileContents["gender"] = props.gender;
    } else {
      // create the gender key if it doesn't exist
      fileContents["gender"] = props.gender;
    }

    await FileSystem.writeAsStringAsync(path, JSON.stringify(fileContents), {
      encoding: FileSystem.EncodingType.UTF8,
    });
  }

  async function handleSave(index) {
    checkSavePermission();

    if (recordings[index] == undefined) {
      changeModalVisibleEmptySubmit(true);
      return;
    }
    setRecordings([...recordings]);
    saveRecordingsPhone("RecordingsTiballi");
    updateJSONFile("RecordingsPhone.json");
    updateJSONFileDetails("UserName.json");
    //printDirectoryFiles("RecordingsTiballi");
    //readJSONFile("RecordingsPhone.json");
    setRecordings([]);
    //modal for congrats
    changeModalVisibleCorrectSubmit(true);
  }
  readJSONFile("UserName.json");

  async function deleteJSONFileContents(fileName) {
    const path = `${FileSystem.documentDirectory}${
      "RecordingsTiballi/" + fileName
    }`;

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
      await FileSystem.writeAsStringAsync(path, "{}");
      console.log(`All data deleted from ${fileName}`);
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
        console.log(fileContents);
      }
    } catch (error) {
      console.log(error);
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

  async function saveRecordingsPhone(directoryName) {
    const directoryPath = FileSystem.documentDirectory + directoryName;
    const { exists, isDirectory } = await FileSystem.getInfoAsync(
      directoryPath
    );

    if (!exists) {
      await FileSystem.makeDirectoryAsync(directoryPath);
    } else if (!isDirectory) {
    } else {
      recordings.forEach(async (recording) => {
        if (recording.file !== "empty") {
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

  async function startRecording() {
    if (props.name === "" || props.gender === "") {
      changeModalVisibleEmptyFill(true);
      return;
    }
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
      } else {
        setMessage("Please grant permission to app to access microphone");
      }
    } catch (err) {
      console.error("Failed to start recording", err);
    }
  }

  async function stopRecording() {
    setRecording(undefined);
    await recording.stopAndUnloadAsync();
    let updatedRecordings = [];
    const { sound, status } = await recording.createNewLoadedSoundAsync();
    const date = new Date();
    updatedRecordings[index] = {
      sound: sound,
      duration: getDurationFormatted(status.durationMillis),
      file: recording.getURI(),
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString(),
      categoryID: props.categoryID,
      wordID: props.wordID,
      wordName: props.wordValue,
      author: props.name,
      gender: props.gender,
    };
    setRecordings(updatedRecordings);
    props.setRecorded(true);
  }

  function getDurationFormatted(millis) {
    const minutes = millis / 1000 / 60;
    const minutesDisplay = Math.floor(minutes);
    const seconds = Math.round((minutes - minutesDisplay) * 60);
    const secondsDisplay = seconds < 10 ? `0${seconds}` : seconds;
    return `${minutesDisplay}:${secondsDisplay}`;
  }
  function getRecordingLines() {
    return recordings.map((recordingLine, index) => {
      return (
        <View key={index} style={styles.recordingsList}>
          <Text style={styles.fill}>
            Recording {index + 1} - {recordingLine.duration}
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
      <View style={styles.buttonWrapper}>
        <FontAwesome.Button
          name={
            recording ? "stop" : recordings[0] == null ? "microphone" : "repeat"
          }
          onPress={recording ? stopRecording : startRecording}
          style={styles.buttonWrapper}
        >
          {recording
            ? "Stop Recording"
            : recordings[0] == null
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
        <FontAwesome.Button
          name={"save"}
          color="#00357B"
          onPress={() => handleSave(index)}
          style={styles.buttonWrapperSubmit}
        >
          Save the recording
        </FontAwesome.Button>
      </View>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisibleEmptySubmit}
        nRequestClose={() => changeModalVisibleEmptySubmit(false)}
      >
        <SubmitEmpty1Word
          changeModalVisible={changeModalVisibleEmptySubmit}
          setData={setDataEmptySubmit}
          headerText="Submitting empty recording"
          descriptionText="We're sorry, but your submission cannot be processed as it appears to be an empty recording. Please record the word and try again."
        />
      </Modal>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisibleEmptyFill}
        nRequestClose={() => changeModalVisibleEmptyFill(false)}
      >
        <FillEmptyWord
          changeModalVisible={changeModalVisibleEmptyFill}
          setData={setDataEmptyFill}
          headerText="Please fill your details"
          descriptionText="We're sorry, but your submission cannot be processed without filling your details. Please fill your details and try again."
        />
      </Modal>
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
  buttonWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    backgroundColor: "#00357B",
    borderRadius: 8,
  },
  buttonWrapperSubmit: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#00357B",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 0.7,
  },
  buttonWrapperSubmitView: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#00357B",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 0.7,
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

export default RecordingSection1Word;
