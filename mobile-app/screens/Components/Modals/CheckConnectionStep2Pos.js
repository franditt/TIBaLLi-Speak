import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Icon } from "@rneui/themed/dist";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const WIDTH = Dimensions.get("window").width;
const HEIGHT_MODAL = 270;

const CheckConnectionStep2Pos = (props) => {
  closeModal = (bool, data) => {
    props.changeModalVisible(bool, data);
    props.setData(data);
  };
  return (
    <TouchableOpacity disabled={true} style={styles.container}>
      <View style={styles.modal}>
        <View style={styles.textView}>
          <View style={styles.header}>
            <Icon
              name="wifi"
              color="green"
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

          <Text
            style={[
              styles.text,
              { fontWeight: "light", marginTop: 20, color: "green" },
            ]}
          >
            You seem to have an active internet connection.
          </Text>
          <Text
            style={[
              styles.text,
              { fontWeight: "light", marginBottom: 15, marginTop: 5 },
            ]}
          >
            {props.descriptionText}
          </Text>
        </View>

        <View style={styles.buttonsView}>
          <TouchableOpacity
            style={styles.touchableOpacity}
            onPress={() => closeModal(false, "Upload")}
          >
            <FontAwesome.Button
              name={"upload"}
              color="green"
              title="Skip"
              underlayColor="#fff"
              onPress={() => closeModal(false, "Upload")}
              activeOpacity={1}
              style={[styles.buttonWrapper, { backgroundColor: "#fff" }]}
            >
              Upload
            </FontAwesome.Button>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.touchableOpacity}
            onPress={() => closeModal(false, "Cancel")}
          >
            <FontAwesome.Button
              name={"ban"}
              color="grey"
              title="Skip"
              underlayColor="#fff"
              activeOpacity={1}
              onPress={() => closeModal(false, "Cancel")}
              style={[
                styles.buttonWrapper,
                { backgroundColor: "#fff", borderColor: "grey" },
              ]}
            >
              Cancel
            </FontAwesome.Button>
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
  buttonWrapper: {
    alignItems: "center",
    width: "auto",
    alignSelf: "center",
    borderColor: "green",
    borderWidth: 2,
    backgroundColor: "#fff",
  },
});

export { CheckConnectionStep2Pos };
