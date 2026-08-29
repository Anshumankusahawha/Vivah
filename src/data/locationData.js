// Frontend Indian Hierarchical Location Dataset (State -> District -> Tehsil -> City)

export const LOCATION_DATA = [
  {
    state: "Uttar Pradesh",
    code: "UP",
    districts: [
      {
        name: "Prayagraj",
        code: "PRG",
        tehsils: [
          {
            name: "Soraon",
            code: "SRN",
            cities: ["Soraon", "Holagarh", "Mau Aima", "Shantipur", "Dahiyawan", "Mandev", "Bhakanda"]
          },
          {
            name: "Phulpur",
            code: "PLP",
            cities: ["Phulpur", "Jhusi", "Andawa", "Sahson", "Hanumanganj", "Kanihar"]
          },
          {
            name: "Karchhana",
            code: "KCH",
            cities: ["Karchhana", "Naini", "Chaka", "Bara", "Gauhanpur"]
          },
          {
            name: "Handia",
            code: "HND",
            cities: ["Handia", "Saidabad", "Dhanupur", "Pratappur", "Janghai"]
          },
          {
            name: "Sadar (Prayagraj City)",
            code: "SDR",
            cities: ["Civil Lines", "Katra", "Georgetown", "Tagore Town", "Kareli", "Chowk", "Allhabad Cantt", "Preetam Nagar", "Dhooman Ganj"]
          },
          {
            name: "Bara",
            code: "BRA",
            cities: ["Bara", "Jari", "Jasra", "Shankargarh"]
          },
          {
            name: "Meja",
            code: "MJA",
            cities: ["Meja", "Meja Road", "Kohdar", "Bharatganj"]
          }
        ]
      },
      {
        name: "Lucknow",
        code: "LKO",
        tehsils: [
          {
            name: "Lucknow Sadar",
            code: "LKS",
            cities: ["Hazratganj", "Gomti Nagar", "Aliganj", "Indira Nagar", "Charbagh", "Mahanagar", "Aminabad"]
          },
          {
            name: "Bakshi Ka Talab",
            code: "BKT",
            cities: ["BKT Town", "Itaunja", "Bargadi", "Asthi"]
          },
          {
            name: "Sarojini Nagar",
            code: "SJN",
            cities: ["Sarojini Nagar", "Amausi", "Banthra", "Latouche Road"]
          },
          {
            name: "Malihabad",
            code: "MHB",
            cities: ["Malihabad", "Rahimabad", "Mirzaganj"]
          },
          {
            name: "Mohanlalganj",
            code: "MLG",
            cities: ["Mohanlalganj", "Nigohan", "Gosainganj"]
          }
        ]
      },
      {
        name: "Varanasi",
        code: "VNS",
        tehsils: [
          {
            name: "Varanasi Sadar",
            code: "VNS-SDR",
            cities: ["Ghats", "Cantt", "Lanka", "Assi", "Shivpur", "Bhelupur", "Sigra"]
          },
          {
            name: "Pindra",
            code: "PND",
            cities: ["Pindra", "Babatpur", "Phoolpur", "Sindhora"]
          },
          {
            name: "Rajahatalab",
            code: "RJT",
            cities: ["Rajahatalab", "Kachhwa Road", "Rohania"]
          }
        ]
      },
      {
        name: "Agra",
        code: "AGR",
        tehsils: [
          {
            name: "Agra Sadar",
            code: "AGR-SDR",
            cities: ["Tajganj", "Dayalbagh", "Kamla Nagar", "Sanjay Place", "Sikandra"]
          },
          {
            name: "Fatehabad",
            code: "FTB",
            cities: ["Fatehabad", "Shamshabad"]
          },
          {
            name: "Kheragarh",
            code: "KHG",
            cities: ["Kheragarh", "Jagner", "Saiyan"]
          }
        ]
      },
      {
        name: "Kanpur Nagar",
        code: "KNP",
        tehsils: [
          {
            name: "Kanpur Sadar",
            code: "KNP-SDR",
            cities: ["Civil Lines", "Swaroop Nagar", "Kidwai Nagar", "Govind Nagar", "Kakadeo", "Kalyanpur"]
          },
          {
            name: "Bilhauz",
            code: "BLH",
            cities: ["Bilhauz", "Kakwan"]
          },
          {
            name: "Ghatampur",
            code: "GTP",
            cities: ["Ghatampur", "Bhitargaon"]
          }
        ]
      },
      {
        name: "Noida / Gautam Buddha Nagar",
        code: "GBN",
        tehsils: [
          {
            name: "Noida Sadar",
            code: "NDA",
            cities: ["Sector 18", "Sector 62", "Sector 150", "Sector 50", "Sector 76", "Film City"]
          },
          {
            name: "Dadri / Greater Noida",
            code: "GND",
            cities: ["Greater Noida West", "Knowledge Park", "Alpha 1", "Beta 2", "Dadri Town"]
          },
          {
            name: "Jewar",
            code: "JWR",
            cities: ["Jewar", "Rabupura", "Jahangirpur"]
          }
        ]
      }
    ]
  },
  {
    state: "Maharashtra",
    code: "MH",
    districts: [
      {
        name: "Mumbai Suburban",
        code: "MUM-SUB",
        tehsils: [
          {
            name: "Andheri",
            code: "AND",
            cities: ["Andheri West", "Andheri East", "Juhu", "Lokhandwala", "Versova", "Vile Parle"]
          },
          {
            name: "Borivali",
            code: "BOR",
            cities: ["Borivali West", "Borivali East", "Kandivali", "Malad", "Dahisar"]
          },
          {
            name: "Kurla",
            code: "KRL",
            cities: ["Bandra West", "Bandra East", "BKC", "Kurla", "Ghatkopar", "Chembur"]
          }
        ]
      },
      {
        name: "Pune",
        code: "PUN",
        tehsils: [
          {
            name: "Haveli (Pune City)",
            code: "HVL",
            cities: ["Kothrud", "Baner", "Viman Nagar", "Koregaon Park", "Wakad", "Hinjewadi", "Aundh"]
          },
          {
            name: "Baramati",
            code: "BRM",
            cities: ["Baramati Town", "Malegaon", "Someshwar"]
          },
          {
            name: "Maval",
            code: "MVL",
            cities: ["Lonavala", "Khandala", "Talegaon Dabhade", "Kamshet"]
          }
        ]
      },
      {
        name: "Thane",
        code: "THN",
        tehsils: [
          {
            name: "Thane Sadar",
            code: "THN-SDR",
            cities: ["Ghodbunder Road", "Majiwada", "Naupada", "Vartak Nagar", "Kopri"]
          },
          {
            name: "Kalyan",
            code: "KLN",
            cities: ["Kalyan West", "Kalyan East", "Dombivli West", "Dombivli East"]
          }
        ]
      }
    ]
  },
  {
    state: "Delhi",
    code: "DL",
    districts: [
      {
        name: "South Delhi",
        code: "DL-S",
        tehsils: [
          {
            name: "Hauz Khas",
            code: "HK",
            cities: ["Hauz Khas", "Green Park", "Greater Kailash", "Malviya Nagar", "Saket"]
          },
          {
            name: "Mehrauli",
            code: "MHR",
            cities: ["Mehrauli", "Vasant Kunj", "Chhatarpur", "Kishangarh"]
          },
          {
            name: "Defence Colony",
            code: "DC",
            cities: ["Defence Colony", "Lajpat Nagar", "South Extension", "Gulmohar Park"]
          }
        ]
      },
      {
        name: "Central Delhi",
        code: "DL-C",
        tehsils: [
          {
            name: "Connaught Place",
            code: "CP",
            cities: ["Connaught Place", "Barakhamba Road", "Janpath", "Bengali Market"]
          },
          {
            name: "Karol Bagh",
            code: "KB",
            cities: ["Karol Bagh", "Rajendra Nagar", "Pusa Road", "Dev Nagar"]
          }
        ]
      }
    ]
  },
  {
    state: "Rajasthan",
    code: "RJ",
    districts: [
      {
        name: "Jaipur",
        code: "JPR",
        tehsils: [
          {
            name: "Jaipur Sadar",
            code: "JPR-SDR",
            cities: ["C-Scheme", "Malviya Nagar", "Vaishali Nagar", "Raja Park", "Mansarovar", "Tonk Road"]
          },
          {
            name: "Amer",
            code: "AMR",
            cities: ["Amer Town", "Kukas", "Chandwaji"]
          },
          {
            name: "Sanganer",
            code: "SNG",
            cities: ["Sanganer", "Sitapura", "Jagatpura"]
          }
        ]
      },
      {
        name: "Udaipur",
        code: "UDP",
        tehsils: [
          {
            name: "Girwa (Udaipur City)",
            code: "GRW",
            cities: ["Fateh Sagar", "Lake City", "Fatehpura", "Hiran Magri", "Sukher"]
          },
          {
            name: "Mavli",
            code: "MVL-RJ",
            cities: ["Mavli", "Fatehnagar", "Sanwar"]
          }
        ]
      }
    ]
  },
  {
    state: "Karnataka",
    code: "KA",
    districts: [
      {
        name: "Bengaluru Urban",
        code: "BLR",
        tehsils: [
          {
            name: "Bengaluru North",
            code: "BLR-N",
            cities: ["Yelahanka", "Hebbal", "Malleshwaram", "Sadashivnagar", "RT Nagar"]
          },
          {
            name: "Bengaluru South",
            code: "BLR-S",
            cities: ["Jayanagar", "JP Nagar", "BTM Layout", "Banashankari", "Electronic City"]
          },
          {
            name: "Bengaluru East",
            code: "BLR-E",
            cities: ["Indiranagar", "Whitefield", "Marathahalli", "Koramangala", "HSR Layout"]
          }
        ]
      }
    ]
  },
  {
    state: "Gujarat",
    code: "GJ",
    districts: [
      {
        name: "Ahmedabad",
        code: "AMD",
        tehsils: [
          {
            name: "Ahmedabad City",
            code: "AMD-CTY",
            cities: ["Bodakdev", "Satellite", "Navrangpura", "CG Road", "Prahlad Nagar", "SG Highway"]
          },
          {
            name: "Daskroi",
            code: "DSK",
            cities: ["Aslali", "Bavla", "Sanand"]
          }
        ]
      },
      {
        name: "Surat",
        code: "SRT",
        tehsils: [
          {
            name: "Surat City",
            code: "SRT-CTY",
            cities: ["Vesu", "Adajan", "Piplod", "Ghod Dod Road", "Ring Road"]
          }
        ]
      }
    ]
  },
  {
    state: "Madhya Pradesh",
    code: "MP",
    districts: [
      {
        name: "Indore",
        code: "IDR",
        tehsils: [
          {
            name: "Indore Sadar",
            code: "IDR-SDR",
            cities: ["Vijay Nagar", "Palasia", "MG Road", "Bhawarkuan", "Rau"]
          }
        ]
      },
      {
        name: "Bhopal",
        code: "BPL",
        tehsils: [
          {
            name: "Huzur (Bhopal City)",
            code: "HZR",
            cities: ["Arera Colony", "MP Nagar", "Kolar Road", "Shamla Hills"]
          }
        ]
      }
    ]
  },
  {
    state: "West Bengal",
    code: "WB",
    districts: [
      {
        name: "Kolkata",
        code: "KOL",
        tehsils: [
          {
            name: "Kolkata Sadar",
            code: "KOL-SDR",
            cities: ["Park Street", "Salt Lake", "New Town", "Ballygunge", "Alipore", "Dum Dum"]
          }
        ]
      }
    ]
  },
  {
    state: "Punjab",
    code: "PB",
    districts: [
      {
        name: "Ludhiana",
        code: "LDH",
        tehsils: [
          {
            name: "Ludhiana West",
            code: "LDH-W",
            cities: ["Sarabha Nagar", "BRS Nagar", "Model Town", "Ferozepur Road"]
          }
        ]
      },
      {
        name: "Amritsar",
        code: "ASR",
        tehsils: [
          {
            name: "Amritsar Sadar",
            code: "ASR-SDR",
            cities: ["Ranjit Avenue", "Mall Road", "Golden Temple Area", "Civil Lines"]
          }
        ]
      }
    ]
  },
  {
    state: "Bihar",
    code: "BR",
    districts: [
      {
        name: "Patna",
        code: "PAT",
        tehsils: [
          {
            name: "Patna Sadar",
            code: "PAT-SDR",
            cities: ["Boring Road", "Kankarbagh", "Bailey Road", "Patliputra Colony", "Rajendra Nagar"]
          }
        ]
      }
    ]
  }
];

export const getStates = () => LOCATION_DATA.map((s) => ({ name: s.state, code: s.code }));

export const getDistricts = (stateName) => {
  if (!stateName) return [];
  const st = LOCATION_DATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase());
  return st ? st.districts.map((d) => ({ name: d.name, code: d.code })) : [];
};

export const getTehsils = (stateName, districtName) => {
  if (!stateName || !districtName) return [];
  const st = LOCATION_DATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase());
  if (!st) return [];
  const dt = st.districts.find((d) => d.name.toLowerCase() === districtName.toLowerCase());
  return dt ? dt.tehsils.map((t) => ({ name: t.name, code: t.code })) : [];
};

export const getCities = (stateName, districtName, tehsilName) => {
  if (!stateName || !districtName || !tehsilName) return [];
  const st = LOCATION_DATA.find((s) => s.state.toLowerCase() === stateName.toLowerCase());
  if (!st) return [];
  const dt = st.districts.find((d) => d.name.toLowerCase() === districtName.toLowerCase());
  if (!dt) return [];
  const th = dt.tehsils.find((t) => t.name.toLowerCase() === tehsilName.toLowerCase());
  return th ? th.cities.map((c) => (typeof c === "string" ? { name: c, code: c } : c)) : [];
};
