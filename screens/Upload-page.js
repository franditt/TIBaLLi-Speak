import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { CategoryModal } from "./Components/Modals/ChangeCategoryModal.js";

const UploadPage = () => {
  const [isModalVisible, setisModalVisible] = useState(false);
  const [chooseData, setischooseData] = useState();

  const changeModalVisible = (bool) => {
    setisModalVisible(bool);
  };

  const setData = (data) => {
    setischooseData(data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}> {chooseData}</Text>
      <TouchableOpacity
        onPress={() => changeModalVisible(true)}
        style={styles.TouchableOpacity}
      >
        <Text style={styles.text}>Open Modal</Text>
      </TouchableOpacity>
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisible}
        nRequestClose={() => changeModalVisible(false)}
      >
        <CategoryModal
          changeModalVisible={changeModalVisible}
          setData={setData}
          headerText="Header Text"
          descriptionText="Description Text"
        />
      </Modal>
    </SafeAreaView>
  );
};

export default UploadPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "green",
  },
  TouchableOpacity: {
    backgroundColor: "orange",
    paddingHorizontal: 50,
  },
  text: {
    marginVertical: 20,
    fontSize: 12,
  },
});
