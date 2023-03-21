import { Audio } from "expo-av";
import React, { useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from "expo-media-library";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { StyleSheet, Text, View, Modal } from "react-native";
import { SubmitEmpty1Word } from "./Modals/SubmitEmpty1Word.js";
import { SubmitCorrect1Word } from "./Modals/SubmitCorrect1Word.js";
import { SubmitZeroSelection } from "./Modals/SubmitZeroSelection.js";

const RecordingSectionManyWord = (props) => {
  let [index, setIndex] = useState(0);
  let [message, setMessage] = useState("");
  let [recording, setRecording] = useState();
  let [recordings, setRecordings] = useState([]);
  let [currentRecording, setCurrentRecording] = useState(null);

  const words = {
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

  //Modal ---------------------------------------------------------
  const [isModalVisibleCorrectSubmit, setisModalVisibleCorrectSubmit] =
    useState(false);
  const [chooseDataCorrectSubmit, setischooseDataCorrectSubmit] = useState();

  const changeModalVisibleCorrectSubmit = (bool) => {
    setisModalVisibleCorrectSubmit(bool);
  };

  //Modals------------------------------------------------------------------------
  const [isModalVisibleEmptySubmit, setisModalVisibleEmptySubmit] =
    useState(false);
  const [chooseDataEmptySubmit, setischooseDataEmptySubmit] = useState();

  const changeModalVisibleEmptySubmit = (bool) => {
    setisModalVisibleEmptySubmit(bool);
  };

  const setDataEmptySubmit = (data) => {
    setischooseDataEmptySubmit(data);
    if (data == "Return") {
      changeModalVisibleEmptySubmit(false);
    }
  };

  //Zero Modals------------------------------------------------------------------------
  const [isModalVisibleZeroSubmit, setisModalVisibleZeroSubmit] =
    useState(false);
  const [chooseDataZeroSubmit, setischooseDataZeroSubmit] = useState();

  const changeModalVisibleZeroSubmit = (bool) => {
    setisModalVisibleZeroSubmit(bool);
  };

  const setDataZeroSubmit = (data) => {
    setischooseDataZeroSubmit(data);
    if (data == "Okay") {
      changeModalVisibleZeroSubmit(false);
      setIndex(0);
    }
  };

  const [previousRecordings, setPreviousRecordings] = React.useState([]);

  // Add a useEffect hook to log the recordings array when it changes
  React.useEffect(() => {
    setPreviousRecordings(recordings);
  }, [recordings]);

  const setDataCorrectSubmit = (data) => {
    setischooseDataCorrectSubmit(data);
    if (data == "Return") {
      changeModalVisibleCorrectSubmit(false);
      setIndex(0);
      props.setSubmitedWord("Category");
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

  async function printDirectoryFiles(directoryName) {
    const directoryPath = FileSystem.documentDirectory + directoryName;
    const { exists, isDirectory } = await FileSystem.getInfoAsync(
      directoryPath
    );

    if (!exists) {
      await FileSystem.makeDirectoryAsync(directoryPath);
    } else if (!isDirectory) {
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

  /*Usefull helpful function- DONT delete*/
  async function readJSONFile(fileName) {
    const path = `${FileSystem.documentDirectory}${
      "RecordingsTiballi/" + fileName
    }`;
    let fileContents = {};

    try {
      const info = await FileSystem.getInfoAsync(path);
      if (!info.exists) {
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
  }

  const handleSkip = (index) => {
    if (index + 1 == words[props.categoryID].length) {
      handleSubmit(index);
      return;
    }
    if (index + 1 != words[props.categoryID].length) setIndex(index + 1);
    let updatedRecordings = [...recordings];
    updatedRecordings[index] = { duration: 0, file: "empty", sound: "empty" };
    setRecordings(updatedRecordings);
  };

  function countRecording() {
    let count = 0;
    recordings.forEach((recording) => {
      if (recording.sound !== "empty") {
        count++;
      }
    });
    return count;
  }

  async function handleSubmit(index) {
    checkSavePermission();
    console.log(recordings);

    setRecordings([...recordings]);
    saveRecordingsPhone("RecordingsTiballi");
    updateJSONFile("RecordingsPhone.json");
    //printDirectoryFiles("RecordingsTiballi");
    //readJSONFile("RecordingsPhone.json");
    //readJSONFile("RecordingsPhone.json");
    if (countRecording() === 0) {
      changeModalVisibleZeroSubmit(true);
    } else {
      changeModalVisibleCorrectSubmit(true);
    }
    setRecordings([]);
  }

  async function checkSavePermission() {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.status != "granted") {
      return;
    }
  }

  async function handleSave(index) {
    if (recordings[index] == undefined) {
      changeModalVisibleEmptySubmit();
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
      wordID: words[props.categoryID][index].value,
      wordName: words[props.categoryID][index].label,
    };
    setRecordings(updatedRecordings);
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
        <Text style={{ marginBottom: 20 }}>
          <Text style={{ fontWeight: "bold", color: "red" }}>
            Attention User:
          </Text>{" "}
          Please finish recording in a category before changing to another.
          Changing categories during a recording session may cause progress
          loss.
        </Text>
      </View>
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
          " {words[props.categoryID][index].label} "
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
        {index !== words[props.categoryID].length - 1 ? (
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
      <Modal
        transparent={true}
        animationType="fade"
        visible={isModalVisibleZeroSubmit}
        nRequestClose={() => changeModalVisibleZeroSubmit(false)}
      >
        <SubmitZeroSelection
          changeModalVisible={changeModalVisibleZeroSubmit}
          setData={setDataZeroSubmit}
          headerText="Empty Submitition"
          descriptionText="Cannot submit anything because no files have been recorded. Please select the category again and record some words and try again."
        />
      </Modal>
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
          descriptionText="We're sorry, but your submission cannot be processed as it appears to be an empty recording. Please record the word or skip it and try again."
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
