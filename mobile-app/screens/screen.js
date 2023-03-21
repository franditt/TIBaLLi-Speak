import React from 'react';
import { View, Text, Button } from 'react-native';
import Home from './Home.js';
import AboutContent from './About.js';
import UploadContent from './Upload-page.js';

export function HomeScreen({ navigation }) {
  return (
    <Home />
  )
};

export function UploadPage({ navigation }) {
  return (
    <UploadContent />
  );
}

export function About({ navigation }) {
  return (
   <AboutContent />
  );
}
