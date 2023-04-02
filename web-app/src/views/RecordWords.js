import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import "./recordWords.css"; // import CSS file here
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faStepForward } from "@fortawesome/free-solid-svg-icons";
import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";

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
      label: "Drizzle",
      value: "1",
      category: "1",
    },
    {
      label: "Heavy",
      value: "2",
      category: "1",
    },
    {
      label: "Light",
      value: "3",
      category: "1",
    },
    {
      label: "Storm",
      value: "4",
      category: "1",
    },
    {
      label: "Rain",
      value: "227",
      category: "1",
    },
    {
      label: "Snow",
      value: "228",
      category: "1",
    },
    {
      label: "Sleet",
      value: "229",
      category: "1",
    },
    {
      label: "Hail",
      value: "230",
      category: "1",
    },
    {
      label: "Downpour",
      value: "231",
      category: "1",
    },
    {
      label: "Shower",
      value: "232",
      category: "1",
    },
    {
      label: "Flurry",
      value: "233",
      category: "1",
    },
    {
      label: "Blizzard",
      value: "234",
      category: "1",
    },
  ],
  2: [
    {
      label: "Corn",
      value: "5",
      category: "2",
    },
    {
      label: "Rice",
      value: "6",
      category: "2",
    },
    {
      label: "Cowpea",
      value: "7",
      category: "2",
    },
    {
      label: "Soybean",
      value: "8",
      category: "2",
    },
    {
      label: "Sorghum",
      value: "9",
      category: "2",
    },
    {
      label: "Agriculture",
      value: "39",
      category: "2",
    },
    {
      label: "Farming",
      value: "40",
      category: "2",
    },
    {
      label: "Harvest",
      value: "41",
      category: "2",
    },
    {
      label: "Irrigation",
      value: "42",
      category: "2",
    },
    {
      label: "Livestock",
      value: "43",
      category: "2",
    },
    {
      label: "Crop rotation",
      value: "44",
      category: "2",
    },
    {
      label: "Organic farming",
      value: "45",
      category: "2",
    },
    {
      label: "Agribusiness",
      value: "46",
      category: "2",
    },
    {
      label: "Aquaculture",
      value: "47",
      category: "2",
    },
    {
      label: "Horticulture",
      value: "48",
      category: "2",
    },
    {
      label: "Forestry",
      value: "49",
      category: "2",
    },
    {
      label: "Sericulture",
      value: "50",
      category: "2",
    },
    {
      label: "Silviculture",
      value: "51",
      category: "2",
    },
    {
      label: "Sustainable farming",
      value: "52",
      category: "2",
    },
  ],
  3: [
    {
      label: "Barbara beans",
      value: "10",
      category: "3",
    },
    {
      label: "Beans",
      value: "11",
      category: "3",
    },
    {
      label: "Cassava",
      value: "12",
      category: "3",
    },
    {
      label: "Chickpeas",
      value: "13",
      category: "3",
    },
    {
      label: "Cocoyam",
      value: "14",
      category: "3",
    },
    {
      label: "Cowpeas",
      value: "15",
      category: "3",
    },
    {
      label: "Cucumber",
      value: "16",
      category: "3",
    },
    {
      label: "Eggplant",
      value: "17",
      category: "3",
    },
    {
      label: "Groundnuts (peanuts)",
      value: "18",
      category: "3",
    },
    {
      label: "Maize (corn)",
      value: "19",
      category: "3",
    },
    {
      label: "Melons",
      value: "20",
      category: "3",
    },
    {
      label: "Millet",
      value: "21",
      category: "3",
    },
    {
      label: "Okra",
      value: "22",
      category: "3",
    },
    {
      label: "Onions",
      value: "23",
      category: "3",
    },
    {
      label: "Papaya",
      value: "24",
      category: "3",
    },
    {
      label: "Pepper",
      value: "25",
      category: "3",
    },
    {
      label: "Pineapple",
      value: "26",
      category: "3",
    },
    {
      label: "Rice",
      value: "27",
      category: "3",
    },
    {
      label: "Sorghum",
      value: "28",
      category: "3",
    },
    {
      label: "Squash",
      value: "29",
      category: "3",
    },
    {
      label: "Sweet potato",
      value: "30",
      category: "3",
    },
    {
      label: "Tomatoes",
      value: "31",
      category: "3",
    },
    {
      label: "Watermellon",
      value: "32",
      category: "3",
    },
    {
      label: "Yam",
      value: "33",
      category: "3",
    },
  ],
  4: [
    {
      label: "January",
      value: "60",
      category: "4",
    },
    {
      label: "February",
      value: "61",
      category: "4",
    },
    {
      label: "March",
      value: "62",
      category: "4",
    },
    {
      label: "April",
      value: "63",
      category: "4",
    },
    {
      label: "May",
      value: "64",
      category: "4",
    },
    {
      label: "June",
      value: "65",
      category: "4",
    },
    {
      label: "July",
      value: "66",
      category: "4",
    },
    {
      label: "August",
      value: "67",
      category: "4",
    },
    {
      label: "September",
      value: "68",
      category: "4",
    },
    {
      label: "October",
      value: "69",
      category: "4",
    },
    {
      label: "November",
      value: "70",
      category: "4",
    },
    {
      label: "December",
      value: "71",
      category: "4",
    },
  ],
  5: [
    {
      label: "Zero",
      value: "35",
      category: "5",
    },
    {
      label: "One",
      value: "36",
      category: "5",
    },
    {
      label: "Two",
      value: "37",
      category: "5",
    },
    {
      label: "Three",
      value: "38",
      category: "5",
    },
    {
      label: "Four",
      value: "306",
      category: "5",
    },
    {
      label: "Five",
      value: "307",
      category: "5",
    },
    {
      label: "Six",
      value: "308",
      category: "5",
    },
    {
      label: "Seven",
      value: "309",
      category: "5",
    },
    {
      label: "Eight",
      value: "310",
      category: "5",
    },
    {
      label: "Nine",
      value: "311",
      category: "5",
    },
    {
      label: "Ten",
      value: "312",
      category: "5",
    },
    {
      label: "Eleven",
      value: "313",
      category: "5",
    },
    {
      label: "Twelve",
      value: "314",
      category: "5",
    },
    {
      label: "Thirteen",
      value: "315",
      category: "5",
    },
    {
      label: "Fourteen",
      value: "316",
      category: "5",
    },
    {
      label: "Fifteen",
      value: "317",
      category: "5",
    },
    {
      label: "Sixteen",
      value: "318",
      category: "5",
    },
    {
      label: "Seventeen",
      value: "319",
      category: "5",
    },
    {
      label: "Eighteen",
      value: "320",
      category: "5",
    },
    {
      label: "Nineteen",
      value: "321",
      category: "5",
    },
    {
      label: "Twenty",
      value: "322",
      category: "5",
    },
    {
      label: "Thirty",
      value: "323",
      category: "5",
    },
    {
      label: "Forty",
      value: "324",
      category: "5",
    },
    {
      label: "Fifty",
      value: "325",
      category: "5",
    },
    {
      label: "Sixty",
      value: "326",
      category: "5",
    },
    {
      label: "Seventy",
      value: "327",
      category: "5",
    },
    {
      label: "Eighty",
      value: "328",
      category: "5",
    },
    {
      label: "Ninety",
      value: "329",
      category: "5",
    },
    {
      label: "Hundred",
      value: "330",
      category: "5",
    },
    {
      label: "Thousand",
      value: "331",
      category: "5",
    },
    {
      label: "Million",
      value: "332",
      category: "5",
    },
    {
      label: "Percent",
      value: "333",
      category: "5",
    },
    {
      label: "Zero point one",
      value: "334",
      category: "5",
    },
    {
      label: "Point",
      value: "335",
      category: "5",
    },
  ],
  6: [
    {
      label: "Spring",
      value: "72",
      category: "6",
    },
    {
      label: "Summer",
      value: "73",
      category: "6",
    },
    {
      label: "Winter",
      value: "74",
      category: "6",
    },
    {
      label: "Autumn",
      value: "75",
      category: "6",
    },
    {
      label: "Season",
      value: "273",
      category: "6",
    },
    {
      label: "Monsoon",
      value: "274",
      category: "6",
    },
  ],
  7: [
    {
      label: "Morning",
      value: "76",
      category: "7",
    },
    {
      label: "Afternoon",
      value: "77",
      category: "7",
    },
    {
      label: "Evening",
      value: "78",
      category: "7",
    },
    {
      label: "Night",
      value: "79",
      category: "7",
    },
    {
      label: "Midnight",
      value: "80",
      category: "7",
    },
    {
      label: "Noon",
      value: "81",
      category: "7",
    },
    {
      label: "Sunrise",
      value: "82",
      category: "7",
    },
    {
      label: "Sunset",
      value: "83",
      category: "7",
    },
  ],
  8: [
    {
      label: "Today",
      value: "84",
      category: "8",
    },
    {
      label: "Tomorrow",
      value: "85",
      category: "8",
    },
    {
      label: "Yesterday",
      value: "86",
      category: "8",
    },
    {
      label: "Day before yesterday",
      value: "87",
      category: "8",
    },
    {
      label: "Day after tomorrow",
      value: "88",
      category: "8",
    },
    {
      label: "Last week",
      value: "89",
      category: "8",
    },
    {
      label: "Next week",
      value: "90",
      category: "8",
    },
    {
      label: "Last month",
      value: "91",
      category: "8",
    },
    {
      label: "Next month",
      value: "92",
      category: "8",
    },
    {
      label: "Last year",
      value: "93",
      category: "8",
    },
    {
      label: "Next year",
      value: "94",
      category: "8",
    },
    {
      label: "Present",
      value: "95",
      category: "8",
    },
    {
      label: "Past",
      value: "96",
      category: "8",
    },
    {
      label: "Future",
      value: "97",
      category: "8",
    },
    {
      label: "Decade",
      value: "98",
      category: "8",
    },
    {
      label: "Century",
      value: "99",
      category: "8",
    },
    {
      label: "Millennium",
      value: "100",
      category: "8",
    },
    {
      label: "Day",
      value: "300",
      category: "8",
    },
    {
      label: "Week",
      value: "301",
      category: "8",
    },
    {
      label: "Month",
      value: "302",
      category: "8",
    },
    {
      label: "Year",
      value: "303",
      category: "8",
    },
    {
      label: "Weekend",
      value: "304",
      category: "8",
    },
  ],
  9: [
    {
      label: "Continent",
      value: "101",
      category: "9",
    },
    {
      label: "Country",
      value: "102",
      category: "9",
    },
    {
      label: "State",
      value: "103",
      category: "9",
    },
    {
      label: "Province",
      value: "104",
      category: "9",
    },
    {
      label: "Region",
      value: "105",
      category: "9",
    },
    {
      label: "City",
      value: "106",
      category: "9",
    },
    {
      label: "Town",
      value: "107",
      category: "9",
    },
    {
      label: "Village",
      value: "108",
      category: "9",
    },
    {
      label: "Island",
      value: "109",
      category: "9",
    },
    {
      label: "Mountain",
      value: "110",
      category: "9",
    },
    {
      label: "Hill",
      value: "111",
      category: "9",
    },
    {
      label: "Valley",
      value: "112",
      category: "9",
    },
    {
      label: "Plain",
      value: "113",
      category: "9",
    },
    {
      label: "Plateau",
      value: "114",
      category: "9",
    },
    {
      label: "Peninsula",
      value: "115",
      category: "9",
    },
    {
      label: "Cape",
      value: "116",
      category: "9",
    },
    {
      label: "Bay",
      value: "117",
      category: "9",
    },
    {
      label: "River",
      value: "118",
      category: "9",
    },
    {
      label: "Lake",
      value: "119",
      category: "9",
    },
    {
      label: "Sea",
      value: "120",
      category: "9",
    },
    {
      label: "Ocean",
      value: "121",
      category: "9",
    },
    {
      label: "Desert",
      value: "122",
      category: "9",
    },
    {
      label: "Forest",
      value: "123",
      category: "9",
    },
    {
      label: "Jungle",
      value: "124",
      category: "9",
    },
    {
      label: "Glacier",
      value: "125",
      category: "9",
    },
    {
      label: "Archipelago",
      value: "126",
      category: "9",
    },
    {
      label: "Atoll",
      value: "127",
      category: "9",
    },
    {
      label: "Canyon",
      value: "128",
      category: "9",
    },
    {
      label: "Cliff",
      value: "129",
      category: "9",
    },
    {
      label: "Delta",
      value: "130",
      category: "9",
    },
    {
      label: "Gorge",
      value: "131",
      category: "9",
    },
    {
      label: "Oasis",
      value: "132",
      category: "9",
    },
    {
      label: "Reef",
      value: "133",
      category: "9",
    },
    {
      label: "Strait",
      value: "134",
      category: "9",
    },
    {
      label: "Waterfall",
      value: "135",
      category: "9",
    },
    {
      label: "Wetland",
      value: "136",
      category: "9",
    },
    {
      label: "Tundra",
      value: "137",
      category: "9",
    },
    {
      label: "Savannah",
      value: "138",
      category: "9",
    },
    {
      label: "Grassland",
      value: "139",
      category: "9",
    },
    {
      label: "Marsh",
      value: "140",
      category: "9",
    },
    {
      label: "Swamp",
      value: "141",
      category: "9",
    },
    {
      label: "Volcano",
      value: "142",
      category: "9",
    },
    {
      label: "Cavern",
      value: "143",
      category: "9",
    },
  ],
  10: [
    {
      label: "Accra",
      value: "144",
      category: "10",
    },
    {
      label: "Kumasi",
      value: "145",
      category: "10",
    },
    {
      label: "Tamale",
      value: "146",
      category: "10",
    },
    {
      label: "Sekondi-Takoradi",
      value: "147",
      category: "10",
    },
    {
      label: "Sunyani",
      value: "148",
      category: "10",
    },
    {
      label: "Cape Coast",
      value: "149",
      category: "10",
    },
    {
      label: "Koforidua",
      value: "150",
      category: "10",
    },
    {
      label: "Tema",
      value: "151",
      category: "10",
    },
    {
      label: "Techiman",
      value: "152",
      category: "10",
    },
    {
      label: "Ho",
      value: "153",
      category: "10",
    },
    {
      label: "Wa",
      value: "154",
      category: "10",
    },
    {
      label: "Nkawkaw",
      value: "155",
      category: "10",
    },
    {
      label: "Winneba",
      value: "156",
      category: "10",
    },
    {
      label: "Bawku",
      value: "157",
      category: "10",
    },
    {
      label: "Konongo",
      value: "158",
      category: "10",
    },
    {
      label: "Tarkwa",
      value: "159",
      category: "10",
    },
    {
      label: "Aburi",
      value: "160",
      category: "10",
    },
    {
      label: "Asamankese",
      value: "161",
      category: "10",
    },
    {
      label: "Suhum",
      value: "162",
      category: "10",
    },
    {
      label: "Akim Oda",
      value: "163",
      category: "10",
    },
    {
      label: "Ejura",
      value: "164",
      category: "10",
    },
    {
      label: "Agogo",
      value: "165",
      category: "10",
    },
    {
      label: "Atebubu",
      value: "166",
      category: "10",
    },
    {
      label: "Bolgatanga",
      value: "167",
      category: "10",
    },
    {
      label: "Dunkwa-On-Offin",
      value: "168",
      category: "10",
    },
    {
      label: "Navrongo",
      value: "169",
      category: "10",
    },
    {
      label: "Salaga",
      value: "170",
      category: "10",
    },
    {
      label: "Anloga",
      value: "171",
      category: "10",
    },
    {
      label: "Bibiani",
      value: "172",
      category: "10",
    },
    {
      label: "Dormaa Ahenkro",
      value: "173",
      category: "10",
    },
    {
      label: "Damongo",
      value: "174",
      category: "10",
    },
    {
      label: "Jasikan",
      value: "175",
      category: "10",
    },
    {
      label: "Akosombo",
      value: "176",
      category: "10",
    },
    {
      label: "Nalerigu",
      value: "177",
      category: "10",
    },
    {
      label: "Axim",
      value: "178",
      category: "10",
    },
    {
      label: "Kpandu",
      value: "179",
      category: "10",
    },
    {
      label: "Adidome",
      value: "180",
      category: "10",
    },
    {
      label: "Foso",
      value: "181",
      category: "10",
    },
    {
      label: "Savelugu",
      value: "182",
      category: "10",
    },
    {
      label: "Kade",
      value: "183",
      category: "10",
    },
    {
      label: "Bibiani-Anhwiaso-Bekwai",
      value: "184",
      category: "10",
    },
    {
      label: "Aflao",
      value: "185",
      category: "10",
    },
    {
      label: "Berekum",
      value: "186",
      category: "10",
    },
    {
      label: "Nsawam",
      value: "187",
      category: "10",
    },
    {
      label: "Mampong",
      value: "188",
      category: "10",
    },
    {
      label: "Kibi",
      value: "189",
      category: "10",
    },
    {
      label: "Prestea",
      value: "190",
      category: "10",
    },
    {
      label: "Somanya",
      value: "191",
      category: "10",
    },
    {
      label: "Obuasi",
      value: "192",
      category: "10",
    },
    {
      label: "Akim Swedru",
      value: "193",
      category: "10",
    },
    {
      label: "Hohoe",
      value: "194",
      category: "10",
    },
    {
      label: "Kintampo",
      value: "195",
      category: "10",
    },
    {
      label: "Begoro",
      value: "196",
      category: "10",
    },
    {
      label: "Wenchi",
      value: "197",
      category: "10",
    },
    {
      label: "Aboso",
      value: "198",
      category: "10",
    },
    {
      label: "Elmina",
      value: "199",
      category: "10",
    },
    {
      label: "Kasoa",
      value: "200",
      category: "10",
    },
    {
      label: "Sampa",
      value: "201",
      category: "10",
    },
    {
      label: "Apam",
      value: "202",
      category: "10",
    },
    {
      label: "Gomoa Feteh",
      value: "203",
      category: "10",
    },
  ],
  11: [
    {
      label: "Ashanti Region",
      value: "204",
      category: "11",
    },
    {
      label: "Brong-Ahafo Region",
      value: "205",
      category: "11",
    },
    {
      label: "Central Region",
      value: "206",
      category: "11",
    },
    {
      label: "Easter Region",
      value: "207",
      category: "11",
    },
    {
      label: "Greater Accra Region",
      value: "208",
      category: "11",
    },
    {
      label: "Northern Region",
      value: "209",
      category: "11",
    },
    {
      label: "Upper East Region",
      value: "210",
      category: "11",
    },
    {
      label: "Upper West Region",
      value: "211",
      category: "11",
    },
    {
      label: "Volta Region",
      value: "212",
      category: "11",
    },
    {
      label: "Western Region",
      value: "213",
      category: "11",
    },
  ],
  12: [
    {
      label: "Temperature",
      value: "214",
      category: "12",
    },
    {
      label: "Thermometer",
      value: "215",
      category: "12",
    },
    {
      label: "Celsius",
      value: "216",
      category: "12",
    },
    {
      label: "Fahrenheit",
      value: "217",
      category: "12",
    },
    {
      label: "Degrees",
      value: "218",
      category: "12",
    },
    {
      label: "Freezing",
      value: "235",
      category: "12",
    },
    {
      label: "Scorching",
      value: "236",
      category: "12",
    },
    {
      label: "Mild",
      value: "237",
      category: "12",
    },
    {
      label: "Frigid",
      value: "238",
      category: "12",
    },
    {
      label: "Chilly",
      value: "239",
      category: "12",
    },
  ],
  13: [
    {
      label: "Hot",
      value: "219",
      category: "13",
    },
    {
      label: "Warm",
      value: "220",
      category: "13",
    },
    {
      label: "Cool",
      value: "221",
      category: "13",
    },
    {
      label: "Cold",
      value: "222",
      category: "13",
    },
  ],
  14: [
    {
      label: "Humidity",
      value: "223",
      category: "14",
    },
    {
      label: "Moisture",
      value: "224",
      category: "14",
    },
    {
      label: "Dew point",
      value: "225",
      category: "14",
    },
    {
      label: "Relative humidity",
      value: "226",
      category: "14",
    },
  ],
  15: [
    {
      label: "Breeze",
      value: "240",
      category: "15",
    },
    {
      label: "Gust",
      value: "241",
      category: "15",
    },
    {
      label: "Gale",
      value: "242",
      category: "15",
    },
    {
      label: "Whirlwind",
      value: "243",
      category: "15",
    },
    {
      label: "Tornado",
      value: "244",
      category: "15",
    },
    {
      label: "Hurricane",
      value: "245",
      category: "15",
    },
    {
      label: "Cyclone",
      value: "246",
      category: "15",
    },
    {
      label: "Typhoon",
      value: "247",
      category: "15",
    },
    {
      label: "Wind",
      value: "248",
      category: "15",
    },
  ],
  16: [
    {
      label: "Cloud",
      value: "249",
      category: "16",
    },
    {
      label: "Cumulus",
      value: "250",
      category: "16",
    },
    {
      label: "Stratus",
      value: "251",
      category: "16",
    },
    {
      label: "Cirrus",
      value: "252",
      category: "16",
    },
    {
      label: "Numbus",
      value: "253",
      category: "16",
    },
    {
      label: "Cloud cover",
      value: "254",
      category: "16",
    },
    {
      label: "Overcast",
      value: "255",
      category: "16",
    },
    {
      label: "Fluffy",
      value: "256",
      category: "16",
    },
    {
      label: "Wispy",
      value: "257",
      category: "16",
    },
  ],
  17: [
    {
      label: "Dryness",
      value: "258",
      category: "17",
    },
    {
      label: "Pressure",
      value: "259",
      category: "17",
    },
    {
      label: "Visibility",
      value: "260",
      category: "17",
    },
    {
      label: "Haze",
      value: "261",
      category: "17",
    },
    {
      label: "Mist",
      value: "262",
      category: "17",
    },
    {
      label: "Fog",
      value: "263",
      category: "17",
    },
    {
      label: "Dew",
      value: "264",
      category: "17",
    },
  ],
  18: [
    {
      label: "Thunderstorm",
      value: "265",
      category: "18",
    },
    {
      label: "Lightning",
      value: "266",
      category: "18",
    },
    {
      label: "Flood",
      value: "267",
      category: "18",
    },
    {
      label: "Drought",
      value: "268",
      category: "18",
    },
    {
      label: "Tsunami",
      value: "269",
      category: "18",
    },
    {
      label: "Earthquake",
      value: "270",
      category: "18",
    },
    {
      label: "Landslide",
      value: "271",
      category: "18",
    },
    {
      label: "Avalanche",
      value: "272",
      category: "18",
    },
    {
      label: "Rainbow",
      value: "292",
      category: "18",
    },
    {
      label: "Frost",
      value: "293",
      category: "18",
    },
    {
      label: "Hoarfrost",
      value: "294",
      category: "18",
    },
    {
      label: "Ice storm",
      value: "295",
      category: "18",
    },
    {
      label: "Hailstorm",
      value: "296",
      category: "18",
    },
    {
      label: "Sandstorm",
      value: "297",
      category: "18",
    },
    {
      label: "Heat wave",
      value: "298",
      category: "18",
    },
    {
      label: "Cold snap",
      value: "299",
      category: "18",
    },
  ],
  19: [
    {
      label: "Blue",
      value: "275",
      category: "19",
    },
    {
      label: "Light Blue",
      value: "276",
      category: "19",
    },
    {
      label: "Gray",
      value: "277",
      category: "19",
    },
    {
      label: "Black",
      value: "278",
      category: "19",
    },
    {
      label: "White",
      value: "279",
      category: "19",
    },
    {
      label: "Red",
      value: "280",
      category: "19",
    },
    {
      label: "Orange",
      value: "281",
      category: "19",
    },
    {
      label: "Brown",
      value: "282",
      category: "19",
    },
    {
      label: "Green",
      value: "283",
      category: "19",
    },
    {
      label: "Pink",
      value: "284",
      category: "19",
    },
    {
      label: "Purple",
      value: "285",
      category: "19",
    },
    {
      label: "Yellow",
      value: "286",
      category: "19",
    },
  ],
  20: [
    {
      label: "Eclipse",
      value: "287",
      category: "20",
    },
    {
      label: "Meteor shower",
      value: "288",
      category: "20",
    },
    {
      label: "Aurora borealis",
      value: "289",
      category: "20",
    },
    {
      label: "Comet",
      value: "290",
      category: "20",
    },
    {
      label: "Solar flare",
      value: "291",
      category: "20",
    },
  ],
  21: [
    {
      label: "Monday",
      value: "53",
      category: "21",
    },
    {
      label: "Tuesday",
      value: "54",
      category: "21",
    },
    {
      label: "Wednesday",
      value: "55",
      category: "21",
    },
    {
      label: "Thursday",
      value: "56",
      category: "21",
    },
    {
      label: "Friday",
      value: "57",
      category: "21",
    },
    {
      label: "Saturday",
      value: "58",
      category: "21",
    },
    {
      label: "Sunday",
      value: "59",
      category: "21",
    },
  ],
  22: [
    {
      label: "Yes",
      value: "34",
      category: "22",
    },
    {
      label: "No",
      value: "305",
      category: "22",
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

  const [showEndSkipModal, setShowEndSkipModal] = useState(false);

  const handleCloseEndSkipModal = () => {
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
      wordValueID +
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
        const uploadTask = uploadBytesResumable(storageRef, blob);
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
            console.log("Audio file uploaded to Firebase Storage");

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
        // Set up an event listener to track the progress of the upload
        const uploadTask = uploadBytesResumable(storageRef, blob);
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
              console.log("Audio file uploaded to Firebase Storage");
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
              setIndex(index + 1);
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
    const url = URL.createObjectURL(blob);
    const audio = document.createElement("audio");
    audio.src = url;
    audio.controls = true;
    // na exo to submit the recording and skip the recording so thelo 2 buttons na emfanizonte
    setHaveRecordingList(true);
    const downloadBtn = document.createElement("div");
    downloadBtn.href = url;
    downloadBtn.download = "recording.wav";
    downloadBtn.innerText = "SUBMIT THE RECORDING LIST";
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
    const url = URL.createObjectURL(blob);
    const audio = document.createElement("audio");
    audio.src = url;
    audio.controls = true;
    setHaveRecording1Word(true);
    const downloadBtn = document.createElement("div");
    downloadBtn.href = url;
    downloadBtn.download = "recording.wav";
    downloadBtn.innerText = "SUBMIT THE RECORDING WORD";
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
      setEnableFunction(false);
    } else if (event.target.value === "option1") {
      setEnableFunctionList(false);
    }
    setSelectedOption(event.target.value);
  };

  //FUNCTIONS
  const handleSkip = (index) => {
    if (haveRecording1Word) {
      const container1Word = document.getElementById("container1Word");
      container1Word.remove();
      setHaveRecording1Word(false);
    } else if (haveRecordingList) {
      const containerList = document.getElementById("containerList");
      containerList.remove();
      setHaveRecordingList(false);
    }
    console.log("ftano");
    if (index + 1 !== words_list_cat[CategoryID].length) setIndex(index + 1);
    else {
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
              <div className="px-6">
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
                {showEndSkipModal && (
                  <div id="myModal" className="modalSuc1Word">
                    <div className="modalSuc1Word-content">
                      <span className="close" onClick={handleCloseEndSkipModal}>
                        &times;
                      </span>
                      <div className="modalSuc1Word-header">
                        <i className="fas fa-check-circle"></i>

                        <h2>Congratulations!</h2>
                      </div>
                      <div className="modalSuc1Word-body">
                        <p>
                          You have subit all the words of this selected
                          category. You can record each word again or you can
                          choose another category to continue recording.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="containerRadioButton">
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
                    1. Select your recording option:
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
                      <label className="radio-button-label">Category</label>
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
                          2. Select your recording category:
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
                          }}
                          inputValue={categoryValue}
                          onInputChange={(event, newcategoryValue) => {
                            setcategoryValue(newcategoryValue);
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
                              3. Select your recording word:
                            </div>
                            <div style={{ marginBottom: 20 }}>
                              <span
                                style={{ fontWeight: "bold", color: "red" }}
                              >
                                Attention User:
                              </span>{" "}
                              The recording audio is replaced with a new one
                              each time the recording button is pressed. {" "}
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
                                    setWordValueID(i);
                                    break; // Stop the loop once the word is found
                                  }
                                }
                              }}
                              id="controllable-states-demo"
                              options={words_list
                                .filter((word) => word.category === CategoryID)
                                .sort((a, b) => a.label.localeCompare(b.label))}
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
                              3. Record the selected list of words and submit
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
                              recording session may cause progress loss.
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
