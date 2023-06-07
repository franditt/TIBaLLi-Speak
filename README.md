# Crowdsourcing App for Dagbani Language Training

This project is part of my master's thesis and seeks to develop a crowdsourcing app for gathering Dagbani language word recordings. The collected recordings will serve as a knowledge base for training a machine learning programme with the end aim of creating a voice-to-text model.

## Table of Contents

- [Project Overview](#project-overview)
  - [Mobile App](#mobile-app)
  - [Web App](#web-app)
- [Installation and Setup](#installation-and-setup)
  - [Mobile App Installation](#mobile-app-installation)
  - [Web App Installation](#web-app-installation)
  - [Real Time changes through users' device](#real-time-changes-through-users-device)
 - [Updating Data on the Hosted Website](#updating-data-on-the-hosted-website)
  - [Prerequisites](#prerequisites)
  - [Steps to Update Data](#steps-to-update-data)
  - [Updating Data via Terminal Commands and Deploying to Firebase Hosting](#updating-data-via-terminal-commands-and-eploying-to-firebase-hosting)
- [Contribution](#contribution)
- [License](#license)

## Project Overview
The crowdsourcing app permits users to record themselves pronouncing Dagbani words. These recordings will serve as valuable training data for a machine learning model that will accurately convert Dagbani speech to text.

There are two components to this project: a mobile app and a web app.

### Mobile App
The mobile application is developed with React Native and Expo. It offers an intuitive interface for capturing and submitting audio samples of Dagbani words. Utilising the capabilities of mobile devices, the application ensures high-quality recordings.

### Web App
The web app, created using React and Tailwind CSS, complements the mobile app by offering a web-based platform for users to access and contribute to the crowdsourcing effort. Users can record their voices and submit Dagbani word recordings directly from their web browsers.

## Installation and Setup
Before you proceed with the installation and setup, make sure you have the following software and tools installed on your system:

- Node.js: Download and install Node.js (version 14.0.0 or higher)
- NPM: NPM is typically installed along with Node.js, but make sure you have a compatible version (version 6.0.0 or higher)
- Git: Download and install Git

### Mobile App Installation
1. Clone the GitHub repository by running the following command in your terminal or command prompt:

   git clone https://github.com/AntriaPan/TIBaLLi-project-voice-services.git
   
2. Navigate to the project directory:
  
  cd mobile-app
  
3. Install project dependencies by running the following command:

  npm install

4. Start the development server:

  expo start

### Web App Installation
1. Clone the GitHub repository by running the following command in your terminal or command prompt:

   git clone https://github.com/AntriaPan/TIBaLLi-project-voice-services.git
   
2. Navigate to the project directory:
  
  cd web-app
  
3. Install project dependencies by running the following command:

  npm install

4. Start the development server:

  npm start

5. Open your web browser and enter the following URL:

  http://localhost:3000

This will load the web app in your browser, and you can now explore its features and functionalities.

### Real Time changes through users' device
Connect your physical device or start an emulator to run the app:
  - For Android:
  Connect your Android device via USB and make sure USB debugging is enabled in the device settings.
Alternatively, start an Android emulator.
  - For iOS:
  Start the iOS simulator.

Run the app:
For Android, run the following command:
  npx react-native run-android
For iOS, run the following command:
  npx react-native run-ios

These commands will build the app and launch it on your connected device or emulator.

## Updating Data on the Hosted Website
### Prerequisites

Before updating data on the hosted website, make sure you have the following:

- Firebase project credentials: These are obtained from the Firebase console when you create a Firebase project. You'll need the credentials to authenticate and access your Firebase project programmatically.
- Access to the Firebase Firestore database: Firestore is a NoSQL cloud database provided by Firebase. Ensure you have access to the Firestore database associated with your Firebase project.

### Steps to Update Data

1. Log in to the Firebase console (https://console.firebase.google.com/) and navigate to your project.

2. In the Firebase console, locate and select the Firestore database.

3. Browse the collections and documents in the database to find the data you want to update.

4. Make the necessary changes to the data within the Firestore console's interface.

   You can update values, add new fields, remove fields, etc.

5. Save the changes within the Firestore console.

   Depending on the Firestore security rules you've set, you may need appropriate permissions to save changes.

   Upon saving the changes, the data on the hosted website will be automatically updated to reflect the modifications made in the Firestore database.

### Updating Data via Terminal Commands and Deploying to Firebase Hosting

Alternatively, you can update data in the Firestore database using terminal commands and then deploy the changes to Firebase Hosting. Here's how:

1. Install the Firebase command-line tools globally by running the following command:
  npm install -g firebase-tools
2. Authenticate with your Firebase account by running the following command and following the authentication prompts:
  firebase login
3. Navigate to your project directory using the terminal:
  cd web-app
4. To update data, you can use the Firebase CLI's Firestore commands. For example, to update a document in a collection, you can run the following command:
  firebase firestore:update [path_to_document] --data [updated_data]
5. Once you have updated the data, you can deploy the changes to Firebase Hosting by running the following command:
  firebase deploy --only hosting

## Contribution
Contributions to this project are welcome. If you encounter any issues, have suggestions, or would like to contribute to the development of the app, please feel free to submit a pull request or open an issue on GitHub.

## License
This project is licensed under the [MIT License](LICENSE).
