import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import "./recordWords.css"; // import CSS file here
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faStepForward } from "@fortawesome/free-solid-svg-icons";
import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";

import { AudioRecorder, useAudioRecorder } from "react-audio-voice-recorder";
import { storage } from "./firebaseConfig.js";
import { uploadBytesResumable, ref, getStorage } from "firebase/storage";

const categoryData = require("assets/files/categoryData.json");
const wordsData = require("assets/files/wordsData.json");

const category_list = categoryData.map((item) => ({
  label: item.label,
  value: item.value,
}));

const words_list = wordsData.map((item) => ({
  label: item.label,
  value: item.value,
  category: item.category,
}));

const words_list_cat = {
  1: [
    {
      label: "One",
      value: "3",
      category: "1",
    },
    {
      label: "Two",
      value: "4",
      category: "1",
    },
    {
      label: "Three",
      value: "5",
      category: "1",
    },
    {
      label: "Four",
      value: "6",
      category: "1",
    },
    {
      label: "Five",
      value: "7",
      category: "1",
    },
    {
      label: "Six",
      value: "8",
      category: "1",
    },
    {
      label: "Seven",
      value: "9",
      category: "1",
    },
    {
      label: "Eight",
      value: "10",
      category: "1",
    },
    {
      label: "Nine",
      value: "11",
      category: "1",
    },
    {
      label: "Ten",
      value: "12",
      category: "1",
    },
    {
      label: "Zero",
      value: "13",
      category: "1",
    },
  ],
  2: [
    {
      label: "Yes",
      value: "1",
      category: "2",
    },
    {
      label: "No",
      value: "2",
      category: "2",
    },
  ],
};

export default function Profile() {
  const [selectedOption, setSelectedOption] = useState("");
  const [enableFunction, setEnableFunction] = useState(true);
  const [enableFunctionList, setEnableFunctionList] = useState(true);

  let [index, setIndex] = useState(0);
  const [haveRecording1Word, setHaveRecording1Word] = useState(false);
  const [haveRecordingList, setHaveRecordingList] = useState(false);
  const [value, setValue] = useState(null);
  const [CategoryID, setCategoryID] = useState(null);
  const [categoryValue, setcategoryValue] = useState("");

  const [value2, setValue2] = useState(null);
  const [wordValue, setWordValue] = useState("");
  const [wordValueID, setWordValueID] = useState(0);

  let [selectedGenderRadioButton, setSelectedGenderRadioButton] = useState("");
  const [radioButtonsGender, setRadioButtonsGender] = useState([
    { id: "1", label: "Male", value: "male", key: "male", selected: false },
    {
      id: "2",
      label: "Female",
      value: "female",
      key: "female",
      selected: false,
    },
  ]);

  const [nameUser, setName] = useState("");

  const onNameChange = (event) => {
    setName(event.target.value);
  };

  const onPressGenderRadioButton = (index) => {
    const updatedRadioButtons = radioButtonsGender.map((button, i) => {
      return {
        ...button,
        selected: i === index,
      };
    });
    setRadioButtonsGender(updatedRadioButtons);
    setSelectedGenderRadioButton(updatedRadioButtons[index].value);
  };

  /////////MODALS////////////////
  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
    const progressValue = document.querySelector(".progress-value");
    const progressBar = document.querySelector(".loadingBar2");
    progressBar.value = 1;
    progressValue.textContent = `${Math.round(0)}%`;
    progressValue.classList.add("makeItUnvisible");
    progressBar.classList.add("makeItUnvisible");

    const recordingFile = document.getElementById("recording-file-list");
    recordingFile.style.display = "none";
    if (haveRecording1Word) {
      const container1Word = document.getElementById("container1Word");
      container1Word.remove();
      setHaveRecording1Word(false);
    } else if (haveRecordingList) {
      setHaveRecordingList(false);
    }
  };

  useEffect(() => {
    setValue2(null); // Set the value of the second dropdown to null when the first dropdown value changes
  }, [CategoryID]);

  const [showErrorModal, setShowErrorModal] = useState(false);

  const handleCloseErrorModal = () => {
    setShowErrorModal(false);
    const progressBar = document.querySelector(".loadingBar2");
    const progressValue = document.querySelector(".progress-value");
    progressBar.value = 1;
    progressValue.textContent = `${Math.round(0)}%`;
    progressValue.classList.add("makeItUnvisible");
    progressBar.classList.add("makeItUnvisible");
    const div = document.getElementById("divaki");
    div.remove();
    const recordingFile = document.getElementById("recording-file-list");
    recordingFile.style.display = "none";
    if (haveRecording1Word) {
      setHaveRecording1Word(false);
    } else if (haveRecordingList) {
      setHaveRecordingList(false);
    }
  };

  const [showEmptyFill, setShowEmptyFill] = useState(false);

  const handleCloseEmptyFill = () => {
    setShowEmptyFill(false);
  };

  const [showEndModal, setShowEndModal] = useState(false);

  const handleCloseEndModal = () => {
    setIndex(0);
    setShowEndModal(false);
  };

  const [showEndSkipModal, setShowEndSkipModal] = useState(false);

  const handleCloseEndSkipModal = () => {
    setIndex(0);
    setShowEndSkipModal(false);
  };

  function generateRandomPhrase(length) {
    const chars =
      "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "rec";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  }

  /////////RECORDING CATEGORY////////////
  const recorderControls = useAudioRecorder();

  const uploadAudioFile = async (blob) => {
    const filename = generateRandomPhrase(17);
    const storage = getStorage();
    const firebase_location =
      "recordings/Category" +
      CategoryID +
      "/Word" +
      words_list_cat[CategoryID][index].value +
      "/" +
      filename +
      ".wav";
    const storageRef = ref(storage, firebase_location);

    if (selectedOption === "option1") {
      // Create a new progress bar
      const progressBar = document.querySelector(".loadingBar2");

      const progressValue = document.querySelector(".progress-value");
      progressValue.classList.remove("makeItUnvisible");
      progressBar.classList.remove("makeItUnvisible");

      try {
        // Set up an event listener to track the progress of the upload
        const metadata = {
          customMetadata: {
            author: nameUser,
            gender: selectedGenderRadioButton,
          },
        };
        const uploadTask = uploadBytesResumable(storageRef, blob, metadata);
        uploadTask.on(
          "state_changed",
          (snapshot) => {
            const progress =
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            progressBar.value = progress;
            progressValue.textContent = `${Math.round(progress)}%`;
          },
          (error) => {
            console.log(error);
          },
          () => {
            setShowModal(true); // show the modal
          }
        );
      } catch (error) {
        console.log(error);
        setShowErrorModal(true); // show the error modal
      }
    } else if (selectedOption === "option2") {
      // Create a new progress bar
      const progressBar = document.querySelector("#loadingBarCategory");

      const progressValue = document.querySelector("#progress-valueCategory");
      progressValue.classList.remove("makeItUnvisible");
      progressBar.classList.remove("makeItUnvisible");

      try {
        const metadata = {
          customMetadata: {
            author: nameUser,
            gender: selectedGenderRadioButton,
          },
        };
        // Set up an event listener to track the progress of the upload
        const uploadTask = uploadBytesResumable(storageRef, blob, metadata);
        uploadTask.on(
          "state_changed",
          (snapshot) => {
            const progress =
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            progressBar.value = progress;
            progressValue.textContent = `${Math.round(progress)}%`;
          },
          (error) => {
            console.log(error);
          },
          () => {
            setTimeout(() => {
              const progressValue = document.querySelector(
                "#progress-valueCategory"
              );
              const progressBar = document.querySelector("#loadingBarCategory");
              progressBar.value = 1;
              progressValue.textContent = `${Math.round(0)}%`;
              progressValue.classList.add("makeItUnvisible");
              progressBar.classList.add("makeItUnvisible");
              const containerList = document.getElementById("containerList");
              containerList.remove();
              const recordingFile = document.getElementById(
                "recording-file-list-categories"
              );
              recordingFile.style.display = "none";
              let keys = Object.keys(words_list_cat[CategoryID]);

              if (keys && keys.length > 0) {
                let megethos = keys.length;
                if (index === megethos - 1) {
                  // modal that all the recordings are uploaded
                  setShowEndModal(true);
                } else {
                  setIndex(index + 1);
                }
              }
            }, 2000);
          }
        );
      } catch (error) {
        console.log(error);
        setShowErrorModal(true); // show the error modal
      }
    }
  };

  function addAudioElementList(blob) {
    if (!enableFunctionList) {
      return;
    }
    if (nameUser === "" || selectedGenderRadioButton === "") {
      setShowEmptyFill(true); // show the error modal
      return;
    }

    const url = URL.createObjectURL(blob);
    const audio = document.createElement("audio");
    audio.src = url;
    audio.controls = true;
    // na exo to submit the recording and skip the recording so thelo 2 buttons na emfanizonte
    setHaveRecordingList(true);
    const downloadBtn = document.createElement("div");
    downloadBtn.href = url;
    downloadBtn.download = "recording.wav";
    downloadBtn.innerText = "SUBMIT THE RECORDING";
    downloadBtn.classList.add("UploadManyWords"); // Add a class to downloadBtn
    downloadBtn.addEventListener("click", () => {
      uploadAudioFile(blob);
    });

    const submitButton1WordCategories = document.querySelector(
      "#submitButton1WordCategories"
    );
    submitButton1WordCategories.appendChild(downloadBtn);

    const wrapper = document.createElement("div");
    wrapper.setAttribute("id", "containerList");
    wrapper.appendChild(audio);
    wrapper.appendChild(downloadBtn);

    const recordingFile = document.getElementById(
      "recording-file-list-categories"
    );

    recordingFile.style.display = "block";

    const listForRecordings = document.querySelector(
      "#recording-file-list-categories"
    );
    if (listForRecordings) {
      // If the element exists, remove the previous audio element and replace it with the new one
      listForRecordings.innerHTML = "";
      listForRecordings.appendChild(wrapper);
    }
  }

  function addAudioElement(blob) {
    if (!enableFunction) {
      return;
    }
    if (nameUser === "" || selectedGenderRadioButton === "") {
      setShowEmptyFill(true); // show the error modal
      return;
    }
    const url = URL.createObjectURL(blob);
    const audio = document.createElement("audio");
    audio.src = url;
    audio.controls = true;
    setHaveRecording1Word(true);
    const downloadBtn = document.createElement("div");
    downloadBtn.href = url;
    downloadBtn.download = "recording.wav";
    downloadBtn.innerText = "SUBMIT THE RECORDING";
    downloadBtn.classList.add("Upload1word"); // Add a class to downloadBtn
    downloadBtn.addEventListener("click", () => {
      uploadAudioFile(blob);
    });

    const submitButton1WordCategories =
      document.querySelector("#submitButton1Word");
    submitButton1WordCategories.appendChild(downloadBtn);

    const wrapper = document.createElement("div");
    wrapper.setAttribute("id", "container1Word");
    wrapper.appendChild(audio);
    wrapper.appendChild(downloadBtn);

    const recordingFile = document.getElementById("recording-file-list");

    recordingFile.style.display = "block";

    const listForRecordings = document.querySelector("#listForRecordings");
    if (listForRecordings) {
      // If the element exists, remove the previous audio element and replace it with the new one
      listForRecordings.innerHTML = "";
      listForRecordings.appendChild(wrapper);
    }
  }

  const handleOptionChange = (event) => {
    const container1Word = document.getElementById("container1Word");
    if (container1Word !== null) {
      container1Word.remove();
    }
    if (event.target.value === "option2") {
      setIndex(0);
      //  setWordValueID(0);
      setEnableFunction(false);
      if (CategoryID !== null)
        setWordValue(words_list_cat[CategoryID][0].label);
    } else if (event.target.value === "option1") {
      setEnableFunctionList(false);
    }
    setSelectedOption(event.target.value);
  };

  console.log(selectedOption + "fdsfds");
  //FUNCTIONS
  const handleSkip = (index) => {
    const container1Word = document.getElementById("container1Word");
    const containerList = document.getElementById("containerList");
    if (!(container1Word === null)) {
      container1Word.remove();
      setHaveRecording1Word(false);
    }
    if (!(containerList === null)) {
      containerList.remove();
      setHaveRecordingList(false);
    }
    if (index + 1 !== words_list_cat[CategoryID].length) {
      setIndex(index + 1);
    } else {
      setShowEndSkipModal(true);

      //modal for congratulating for recording all the words
    }
  };

  return (
    <>
      <Navbar transparent />
      <main className="profile-page">
        <section className="relative block h-500-px">
          <div
            className="absolute top-0 w-full h-full bg-center bg-cover"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1578174756708-b11252ec6e01?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2664&q=80')",
            }}
          >
            <span
              id="blackOverlay"
              className="w-full h-full absolute opacity-50"
            ></span>
          </div>
          <div
            className="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden h-70-px"
            style={{ transform: "translateZ(0)" }}
          >
            <svg
              className="absolute bottom-0 overflow-hidden"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              version="1.1"
              viewBox="0 0 2560 100"
              x="0"
              y="0"
            >
              <polygon
                className="text-blueGray-200 fill-current"
                points="2560 0 2560 100 0 100"
              ></polygon>
            </svg>
          </div>
        </section>
        <section className="relative py-16 bg-blueGray-200">
          <div className="container mx-auto px-4">
            <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg -mt-64">
              <div className="px-12">
                <div className="flex flex-wrap justify-center">
                  <div className="w-full lg:w-3/12 px-4 lg:order-2 flex justify-center">
                    <div className="relative">
                      <img
                        alt="..."
                        src={require("assets/img/web-profile-logo.png").default}
                        className="shadow-xl rounded-full h-auto align-middle border-none absolute -m-16 -ml-20 lg:-ml-16 max-w-150-px"
                      />
                    </div>
                  </div>
                </div>
                {showModal && (
                  <div id="myModal" className="modalSuc1Word">
                    <div className="modalSuc1Word-content">
                      <span className="close" onClick={handleCloseModal}>
                        &times;
                      </span>
                      <div className="modalSuc1Word-header">
                        <i className="fas fa-check-circle"></i>
                        <h2>Congratulations!</h2>
                      </div>
                      <div className="modalSuc1Word-body">
                        <p>Your file has been uploaded.</p>
                      </div>
                    </div>
                  </div>
                )}
                {showErrorModal && (
                  <div id="myModal" className="modalErr1Word">
                    <div className="modalErr1Word-content">
                      <span className="close" onClick={handleCloseErrorModal}>
                        &times;
                      </span>
                      <div className="modalErr1Word-header">
                        <i className="fas fa-times-circle"></i>
                        <h2>Error!</h2>
                      </div>
                      <div className="modalErr1Word-body">
                        <p>
                          Something went wrong during the upload process. Please
                          try again later.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {showEndModal && (
                  <div id="myModal" className="modalSuc1Word">
                    <div className="modalSuc1Word-content">
                      <span className="close" onClick={handleCloseEndModal}>
                        &times;
                      </span>
                      <div className="modalSuc1Word-header">
                        <i className="fas fa-check-circle"></i>

                        <h2>Congratulations!</h2>
                      </div>
                      <div className="modalSuc1Word-body">
                        <p>
                          You have submitted all the words in this selected
                          category. You can record each word again, or you can
                          choose another category to continue recording.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {showEndSkipModal && (
                  <div id="myModal" className="modalSuc1Word">
                    <div className="modalSuc1Word-content">
                      <span className="close" onClick={handleCloseEndSkipModal}>
                        &times;
                      </span>
                      <div className="modalSuc1Word-header">
                        <i
                          className="fas fa-exclamation-circle"
                          style={{ color: "orange" }}
                        ></i>

                        <h2>Empty Submission</h2>
                      </div>
                      <div className="modalSuc1Word-body">
                        <p>
                          Cannot submit anything because no files have been
                          recorded. Please select the category again and record
                          some words and try again.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {showEmptyFill && (
                  <div id="myModal" className="modalErr1Word">
                    <div className="modalErr1Word-content">
                      <span className="close" onClick={handleCloseEmptyFill}>
                        &times;
                      </span>
                      <div className="modalErr1Word-header">
                        <i className="fas fa-times-circle"></i>
                        <h2>Please fill your details</h2>
                      </div>
                      <div className="modalErr1Word-body">
                        <p>
                          We're sorry, but your recording cannot be processed
                          without filling your details. Please fill your details
                          and try again.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className="containerRadioButton"
                  style={{ marginBottom: "5%" }}
                >
                  <div
                    style={{
                      marginTop: 20,
                      width: "-webkit-fill-available",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 16,
                        marginBottom: 10,
                        color: "#00357B",
                        fontWeight: "bold",
                      }}
                    >
                      1. Fill your details:
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        margin: "auto",
                        paddingRight: "15px",
                        paddingBottom: "15px",
                      }}
                    >
                      <span style={{ marginRight: 10 }}>Nickname:</span>
                      <input
                        type="text"
                        style={{
                          borderColor: "#00357B",
                          borderWidth: 1,
                          borderRadius: 5,
                          padding: 5,
                          flex: 1,
                        }}
                        onChange={onNameChange}
                        value={nameUser}
                        id="nameTextArea"
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        margin: "auto",
                        paddingBottom: "15px",
                      }}
                    >
                      {radioButtonsGender.map((radioButton, index) => (
                        <label
                          key={index}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            marginRight: 10,
                          }}
                        >
                          <input
                            type="radio"
                            value={radioButton.label}
                            checked={radioButton.selected}
                            onChange={() => onPressGenderRadioButton(index)}
                            style={{ marginRight: 5 }}
                          />
                          <span>{radioButton.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: 16,
                      marginTop: 10,
                      color: "#00357B",
                      fontWeight: "bold",
                      width: "100%",
                      marginBottom: 20,
                    }}
                  >
                    2. Select your recording option:
                  </div>
                  <div className="radio-button-group">
                    <div className="radio-button">
                      <input
                        type="radio"
                        id="option1"
                        name="options"
                        value="option1"
                        checked={selectedOption === "option1"}
                        onChange={handleOptionChange}
                      />
                      <label className="radio-button-label">Word</label>
                    </div>
                    <div className="radio-button">
                      <input
                        type="radio"
                        id="option2"
                        name="options"
                        value="option2"
                        checked={selectedOption === "option2"}
                        onChange={handleOptionChange}
                      />
                      <label className="radio-button-label">List</label>
                    </div>
                  </div>

                  {(selectedOption === "option1" ||
                    selectedOption === "option2") && (
                    <div className="content">
                      <div className="containerDropdown">
                        <div
                          style={{
                            fontSize: 16,
                            color: "#00357B",
                            fontWeight: "bold",
                            width: "100%",
                            marginBottom: 20,
                            marginTop: 20,
                          }}
                        >
                          3. Select your recording category:
                        </div>
                      </div>
                      <div className="content">
                        <Autocomplete
                          value={value}
                          className="centerContent"
                          onChange={(event, newValue, newLabel) => {
                            setCategoryID(newValue.value);
                            setValue(newValue);
                            setIndex(0);
                            setWordValueID(0);
                            setWordValue(
                              words_list_cat[newValue.value][0].label
                            );
                          }}
                          inputValue={categoryValue}
                          onInputChange={(event, newcategoryValue) => {
                            setIndex(0);
                            setcategoryValue(newcategoryValue);
                            setWordValueID(0);
                            const keys = Object.keys(category_list);

                            if (keys && keys.length > 0) {
                              let megethos = keys.length; // Output: 2

                              for (let i = 0; i < megethos; i++) {
                                if (
                                  category_list[i].label === newcategoryValue
                                ) {
                                  setCategoryID(category_list[i].value);
                                  break; // Stop the loop once the word is found
                                }
                              }
                            }
                          }}
                          id="controllable-states-demo"
                          options={category_list.sort((a, b) =>
                            a.label.localeCompare(b.label)
                          )}
                          getOptionLabel={(option) => option.label} // specify the label property
                          sx={{ width: 300 }}
                          renderInput={(params) => (
                            <TextField {...params} label="Select a category" />
                          )}
                        />
                      </div>
                      {selectedOption === "option1" && categoryValue !== "" ? (
                        <div>
                          <div className="containerDropdown">
                            <div
                              style={{
                                fontSize: 16,
                                color: "#00357B",
                                fontWeight: "bold",
                                width: "100%",
                                marginBottom: 20,
                                marginTop: 20,
                              }}
                            >
                              4. Select your recording word:
                            </div>
                            <div style={{ marginBottom: 20 }}>
                              <span
                                style={{ fontWeight: "bold", color: "red" }}
                              >
                                Attention User:
                              </span>{" "}
                              The recording audio is replaced with a new one
                              each time the recording button is pressed. In
                              addition, the microphone permission on your device
                              must be enabled for the words to be recorded.{" "}
                            </div>
                          </div>
                          <div className="content">
                            <Autocomplete
                              value={value2}
                              className="centerContent"
                              onChange={(event, newValue2) => {
                                setValue2(newValue2);
                                const recordingFile = document.getElementById(
                                  "recording-file-list"
                                );
                                if (recordingFile !== null)
                                  recordingFile.style.display = "none";
                                const container1Word =
                                  document.getElementById("container1Word");
                                if (container1Word !== null)
                                  container1Word.remove();
                              }}
                              inputValue={wordValue}
                              onInputChange={(event, newWordValue) => {
                                setWordValue(newWordValue);
                                for (
                                  let i = 0;
                                  i < words_list_cat[CategoryID].length;
                                  i++
                                ) {
                                  if (
                                    words_list_cat[CategoryID][i].label ===
                                    newWordValue
                                  ) {
                                    setIndex(i);
                                    setWordValueID(i);
                                    break; // Stop the loop once the word is found
                                  }
                                }
                              }}
                              id="controllable-states-demo"
                              options={words_list.filter(
                                (word) => word.category === CategoryID
                              )}
                              getOptionLabel={(option) => option.label} // specify the label property
                              sx={{ width: 300 }}
                              renderInput={(params) => (
                                <TextField {...params} label="Select a word" />
                              )}
                            />
                          </div>
                          {wordValue !== "" && (
                            <div
                              className="content"
                              style={{
                                justifyContent: "center",
                                display: "inline-grid",
                              }}
                            >
                              <div
                                style={{
                                  fontSize: 30,
                                  fontStyle: "italic",
                                  margin: "60px auto 25px auto",
                                  color: "grey",
                                  flexDirection: "row",
                                  alignItems: "center",
                                  display: "inline-flex",
                                  marginTop: "25px",
                                  marginBottom: "25px",
                                }}
                              >
                                <span
                                  style={{
                                    marginBottom: "15px",
                                    marginRight: "15px",
                                  }}
                                >
                                  "
                                  {
                                    words_list_cat[CategoryID][wordValueID]
                                      .label
                                  }
                                  "
                                </span>
                                <AudioRecorder
                                  style={{
                                    display: "inline-flex",
                                  }}
                                  onRecordingComplete={(blob) => {
                                    setEnableFunction(true);
                                    addAudioElement(blob);
                                  }}
                                  recorderControls={recorderControls}
                                >
                                  RECORD
                                </AudioRecorder>
                              </div>
                              <span
                                style={{
                                  fontSize: 16,
                                  marginTop: 10,
                                  color: "#00357B",
                                  fontWeight: "bold",
                                  width: "100%",
                                  marginBottom: 20,
                                  textAlign: "center",
                                  display: "none",
                                }}
                                id="recording-file-list"
                              >
                                The current recording file:
                              </span>
                              <div id="listForRecordings"></div>
                              <div id="submitButton1Word"></div>
                              <div id="loadingBar">
                                <progress
                                  value="1"
                                  max="100"
                                  className="loadingBar2 makeItUnvisible"
                                  style={{ width: "100%" }}
                                ></progress>
                                <div className="progress-value makeItUnvisible">
                                  0%
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : selectedOption === "option2" &&
                        categoryValue !== "" ? (
                        <div>
                          <div className="containerDropdown">
                            <div
                              style={{
                                fontSize: 16,
                                color: "#00357B",
                                fontWeight: "bold",
                                width: "100%",
                                marginBottom: 20,
                                marginTop: 20,
                              }}
                            >
                              4. Record the selected list of words and submit
                              them:
                            </div>
                            <span style={{ marginBottom: 20 }}>
                              <span
                                style={{ fontWeight: "bold", color: "red" }}
                              >
                                Attention User:
                              </span>{" "}
                              Please finish recording in a category before
                              changing to another. Changing categories during a
                              recording session may cause progress loss. In
                              addition, the microphone permission on your device
                              must be enabled for the words to be recorded.
                            </span>
                          </div>
                          <div
                            className="content"
                            style={{ display: "flow-root" }}
                          >
                            <div
                              style={{
                                fontSize: 30,
                                fontStyle: "italic",
                                margin: "auto",
                                color: "grey",
                                flexDirection: "row",
                                alignItems: "center",
                                display: "inline-block",
                                marginTop: "25px",
                                marginBottom: "25px",
                                textAlign: "center",
                                justifyContent: "center",
                                width: "100%",
                              }}
                            >
                              <button
                                className="button-wrapper-skip"
                                onClick={() => handleSkip(index)}
                              >
                                <FontAwesomeIcon
                                  icon={faStepForward}
                                  color="#cc5500"
                                />
                                <span id="textHover">SKIP</span>
                              </button>
                              <span
                                style={{
                                  marginBottom: "15px",
                                  marginRight: "15px",
                                }}
                              >
                                "{words_list_cat[CategoryID][index].label}"
                              </span>
                              <AudioRecorder
                                style={{
                                  display: "inline-flex",
                                }}
                                onRecordingComplete={(blob) => {
                                  setEnableFunctionList(true);
                                  addAudioElementList(blob);
                                }}
                                recorderControls={recorderControls}
                              />
                            </div>
                            <span
                              style={{
                                fontSize: 16,
                                marginTop: 10,
                                color: "#00357B",
                                fontWeight: "bold",
                                width: "100%",
                                marginBottom: 20,
                                textAlign: "center",
                                display: "none",
                              }}
                              id="recording-file-list-categories"
                            >
                              The current recording file:
                            </span>

                            <div id="submitButton1WordCategories"></div>
                            <div id="loadingBar">
                              <progress
                                value="1"
                                max="100"
                                className="loadingBar2 makeItUnvisible"
                                id="loadingBarCategory"
                              ></progress>
                              <div
                                className="progress-value makeItUnvisible"
                                id="progress-valueCategory"
                              >
                                0%
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
