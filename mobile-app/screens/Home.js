import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  ScrollView,
} from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import RadioGroup from "react-native-radio-buttons-group";
import RecordingSection from "./Components/RecordingSection-1word";
import RecordingSectionCategory from "./Components/RecordingSection-manywords";
import { CategoryModal } from "./Components/Modals/ChangeCategoryModal.js";
import * as FileSystem from "expo-file-system";

let selectedOptionRadioButton = "one-word";
const categoryData = require("../assets/categoryData.json");
const wordsData = require("../assets/wordsData.json");

const category_list = categoryData.map((item) => ({
  label: item.label,
  value: item.value,
}));

const words_list = wordsData.map((item) => ({
  label: item.label,
  value: item.value,
  category: item.category,
}));

const DropdownComponent = () => {
  const [valueDropdown1, setValueDropdown1] = useState(null);
  const [isFocusDropdown1, setIsFocusDropdown1] = useState(false);
  const [valueDropdown2, setValueDropdown2] = useState(null);
  const [isFocusDropdown2, setIsFocusDropdown2] = useState(false);
  const [radioButtons, setRadioButtons] = useState([
    {
      id: "1", // acts as primary key, should be unique and non-empty string
      label: "Word",
      value: "one-word",
      color: "#00357B",
      selected: "true",
      key: "one-word",
    },
    {
      id: "2",
      label: "List",
      value: "one-category",
      color: "#00357B",
      key: "one-category",
    },
  ]);
  let [selectedGenderRadioButton, setSelectedGenderRadioButton] = useState("");

  const [radioButtonsGender, setRadioButtonsGender] = useState([
    { id: "1", label: "Male", value: "male", key: "male" },
    { id: "2", label: "Female", value: "female", key: "female" },
  ]);

  const [name, setName] = useState("");

  const onNameChange = (value) => {
    setName(value);
  };

  const onPressGenderRadioButton = (value) => {
    value.forEach((button) => {
      if (button.selected) {
        setSelectedGenderRadioButton(button.value);
      }
    });
  };

  async function onPressRadioButton(radioButtonsArray) {
    if (valueDropdown2 != null && recordedWord) {
      changeModalVisible(true);
      warningModalCategory = true;
      if (chooseData == "Proceed") {
        setRadioButtons(radioButtonsArray);
        setValueDropdown1(null);
        setIsFocusDropdown1(false);
        setValueDropdown2(null);
        setIsFocusDropdown2(false);
        radioButtonsArray.forEach((button) => {
          if (button.selected) {
            selectedOptionRadioButton = button.value;
          }
        });
      }
    } else {
      setRadioButtons(radioButtonsArray);
      setValueDropdown1(null);
      setIsFocusDropdown1(false);
      setValueDropdown2(null);
      setIsFocusDropdown2(false);
      radioButtonsArray.forEach((button) => {
        if (button.selected) {
          selectedOptionRadioButton = button.value;
        }
      });
    }
  }

  const findLabel2 = (value) => {
    const selectedOption = words_list.find((option) => option.value === value);
    return selectedOption ? selectedOption.label : "";
  };

  const findLabel1 = (value) => {
    const selectedOption = category_list.find(
      (option) => option.value === value
    );
    return selectedOption ? selectedOption.label : "";
  };

  //Modals------------------------------------------------------------------------
  const [isModalVisible, setisModalVisible] = useState(false);
  const [chooseData, setischooseData] = useState();

  const changeModalVisible = (bool) => {
    setisModalVisible(bool);
  };

  const setData = (data) => {
    setischooseData(data);
    if (data == "Cancel") {
      radioButtons.forEach((button) => {
        if (button.value == "one-word") {
          selectedOptionRadioButton = button.value;
          button.selected = true;
        } else {
          button.selected = false;
        }
      });
    } else if (data == "Proceed") {
      setValueDropdown1(null);
      setIsFocusDropdown1(false);
      setValueDropdown2(null);
      setIsFocusDropdown2(false);
      radioButtons.forEach((button) => {
        if (button.value == "one-category") {
          selectedOptionRadioButton = button.value;
          button.selected = true;
        } else {
          button.selected = false;
        }
      });
    }
  };

  //Recordings Data ------------------------------------------------------------------------------------------------
  let recordedWord = false;
  let warningModalCategory = false;
  const setRecorded = (bool) => {
    recordedWord = bool;
  };

  const setSubmitedWord = (option) => {
    recordedWord = false;
  };

  useEffect(() => {
    async function getNicknameFromJSON() {
      const path = `${FileSystem.documentDirectory}RecordingsTiballi/UserName.json`;
      let isFileExists = false;

      try {
        const info = await FileSystem.getInfoAsync(path);
        isFileExists = info.exists;
      } catch (error) {
        console.log(error);
      }

      if (isFileExists) {
        try {
          const fileData = await FileSystem.readAsStringAsync(path);
          const fileContents = JSON.parse(fileData);
          if (fileContents.hasOwnProperty("nickname")) {
            setName(fileContents["nickname"]);
          }
          if (fileContents.hasOwnProperty("gender")) {
            const newRadioButtonsGender = radioButtonsGender.map((button) =>
              button.value === fileContents["gender"]
                ? { ...button, selected: true }
                : { ...button, selected: false }
            );
            setRadioButtonsGender(newRadioButtonsGender);
          }
        } catch (error) {
          console.log(error);
        }
      }
    }

    getNicknameFromJSON();
  }, []);
  return (
    <ScrollView>
      <View
        style={[
          { marginTop: 20, backgroundColor: "white" },
          styles.containerDropdown,
        ]}
      >
        <Text
          style={{
            fontSize: 16,
            marginTop: 10,
            color: "#00357B",
            fontWeight: "bold",
          }}
        >
          1. Fill your details:
        </Text>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ marginRight: 10 }}>Nickname:</Text>
          <TextInput
            style={{
              borderColor: "#00357B",
              borderWidth: 1,
              borderRadius: 5,
              padding: 5,
              flex: 1,
            }}
            onChangeText={onNameChange}
            value={name}
          />

          <View style={{ marginLeft: 0 }}>
            <RadioGroup
              radioButtons={radioButtonsGender}
              onPress={onPressGenderRadioButton}
              layout="column"
              containerStyle={{ marginLeft: 10 }}
              buttonContainerStyle={{
                marginRight: 10,
                alignSelf: "flex-start",
              }}
              buttonStyle={{ marginRight: 10 }}
              labelStyle={{ marginRight: 10 }}
            />
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 16,
              marginTop: 10,
              color: "#00357B",
              fontWeight: "bold",
            }}
          >
            2. Select your recording option:
          </Text>
        </View>
        <View>
          <RadioGroup
            radioButtons={radioButtons}
            onPress={onPressRadioButton}
            layout="row"
            style={{ marginBottom: 10 }}
          />
        </View>
      </View>
      <View style={styles.containerDropdown}>
        <View>
          <Text
            style={{
              fontSize: 16,
              marginBottom: 10,
              color: "#00357B",
              fontWeight: "bold",
            }}
          >
            3. Select your recording category:
          </Text>
        </View>
        <Dropdown
          style={[
            styles.dropdown,
            isFocusDropdown1 && { borderColor: "#00357B" },
          ]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={category_list.sort((a, b) => a.label.localeCompare(b.label))}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocusDropdown1 ? "Select category" : "..."}
          searchPlaceholder="Search..."
          value={valueDropdown1}
          onFocus={() => setIsFocusDropdown1(true)}
          onBlur={() => setIsFocusDropdown1(false)}
          onChange={(item) => {
            setValueDropdown1(item.value);
            setIsFocusDropdown1(false);
            setValueDropdown2(null);
            setIsFocusDropdown2(false);
          }}
        />
      </View>
      {valueDropdown1 != null && selectedOptionRadioButton === "one-word" && (
        <View style={styles.containerDropdown2}>
          <View>
            <Text
              style={{
                fontSize: 16,
                marginBottom: 10,
                color: "#00357B",
                fontWeight: "bold",
              }}
            >
              4. Select the word that you want to record:
            </Text>
          </View>
          <Dropdown
            style={[
              styles.dropdown,
              isFocusDropdown2 && { borderColor: "#00357B" },
            ]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={words_list
              .filter((word) => word.category === valueDropdown1)
              .sort((a, b) => a.label.localeCompare(b.label))}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocusDropdown2 ? "Select word" : "..."}
            searchPlaceholder="Search..."
            value={valueDropdown2}
            onFocus={() => setIsFocusDropdown2(true)}
            onBlur={() => setIsFocusDropdown2(false)}
            onChange={(item) => {
              setValueDropdown2(item.value);
              setIsFocusDropdown2(false);
            }}
          />
        </View>
      )}
      {valueDropdown1 != null &&
        selectedOptionRadioButton === "one-category" && (
          <View style={styles.RecordSection1Word}>
            <View>
              <Text
                style={{
                  fontSize: 16,
                  marginBottom: 20,
                  color: "#00357B",
                  fontWeight: "bold",
                }}
              >
                4. Record the selected list of words and submit them:
              </Text>
            </View>
            <RecordingSectionCategory
              categoryValue={findLabel1(valueDropdown1)}
              categoryID={valueDropdown1}
              wordValue={findLabel2(valueDropdown2)}
              wordID={valueDropdown2}
              setSubmitedWord={setSubmitedWord}
              name={name}
              gender={
                radioButtonsGender[0].selected
                  ? "Male"
                  : radioButtonsGender[1].selected
                  ? "Female"
                  : ""
              }
            />
          </View>
        )}
      {valueDropdown1 != null &&
        valueDropdown2 != null &&
        selectedOptionRadioButton === "one-word" && (
          <View style={styles.RecordSection1Word}>
            <View>
              <Text
                style={{
                  fontSize: 16,
                  marginBottom: 20,
                  color: "#00357B",
                  fontWeight: "bold",
                }}
              >
                5. Record the selected word and submit it:
              </Text>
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
                  " {findLabel2(valueDropdown2)} "
                </Text>
              </View>
            </View>
            <RecordingSection
              wordValue={findLabel2(valueDropdown2)}
              wordID={valueDropdown2}
              categoryValue={findLabel1(valueDropdown1)}
              categoryID={valueDropdown1}
              setRecorded={setRecorded}
              setSubmitedWord={setSubmitedWord}
              name={name}
              gender={
                radioButtonsGender[0].selected
                  ? "Male"
                  : radioButtonsGender[1].selected
                  ? "Female"
                  : ""
              }
            />
          </View>
        )}
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisible}
        nRequestClose={() => changeModalVisible(false)}
      >
        <CategoryModal
          changeModalVisible={changeModalVisible}
          setData={setData}
          headerText="Submit your recording"
          descriptionText="If you leave the page without saving the recording your progress will be lost. Finish the recording and save them before changing selection option."
        />
      </Modal>
    </ScrollView>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  buttonWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "#00357B",
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    borderWidth: 0.7,
  },
  containerDropdown: {
    backgroundColor: "white",
    padding: 15,
    paddingTop: 25,
  },
  containerDropdown2: {
    backgroundColor: "#F2F2F2",
    padding: 15,
    paddingTop: 25,
  },
  RecordSection1Word: {
    backgroundColor: "#fff",
    padding: 15,
    paddingTop: 25,
  },
  dropdown: {
    height: 50,
    borderColor: "#00357B",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  labelDropdown: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  modalButtonCancel: {
    width: "auto",
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  TouchableOpacityModal: {},
});
