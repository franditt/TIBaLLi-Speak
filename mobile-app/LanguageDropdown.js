import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedLanguage } from "./redux/languageSlice";
import { selectLanguage } from "./redux/languageSlice";

const LanguageDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const language = useSelector((state) => state.language.language);

  const dispatch = useDispatch();
  const selectedLanguage = useSelector(selectLanguage);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLanguageChange = (language) => {
    dispatch(setSelectedLanguage(language));
  };

  return (
    <View style={{ position: "relative", marginTop: 3, marginRight: 20 }}>
      <TouchableOpacity onPress={toggleDropdown}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {selectedLanguage === "EN" ? (
            <Image
              source={require("./assets/uk_flag.png")}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
          ) : (
            <Image
              source={require("./assets/ghana_flag.png")}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
          )}
          <Text style={{ fontSize: 16 }}>{selectedLanguage}</Text>
          <Ionicons
            name={dropdownOpen ? "caret-up-outline" : "caret-down-outline"}
            size={16}
            color="black"
            style={{ marginLeft: 5 }}
          />
        </View>
      </TouchableOpacity>
      {dropdownOpen && (
        <View
          style={{
            position: "absolute",
            top: 30,
            right: 0,
            width: 120,
            backgroundColor: "white",
            borderRadius: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.5,
            shadowRadius: 2,
            elevation: 3,
          }}
        >
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 5,
            }}
            onPress={() => handleLanguageChange("EN")}
          >
            <Image
              source={require("./assets/uk_flag.png")}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
            <Text style={{ fontSize: 16 }}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 5,
            }}
            onPress={() => handleLanguageChange("DAG")}
          >
            <Image
              source={require("./assets/ghana_flag.png")}
              style={{ width: 20, height: 20, marginRight: 5 }}
            />
            <Text style={{ fontSize: 16 }}>DAG</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default LanguageDropdown;
