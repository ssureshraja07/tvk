
export const WARD_NAMES = {
  34: { en: "Madathur", ta: "மடத்தூர்" },
  35: { en: "Millerpuram", ta: "மில்லர்புரம்" },
  36: { en: "Anna Nagar", ta: "அண்ணா நகர்" },
  37: { en: "Magilchipuram", ta: "மகிழ்ச்சிபுரம்" },
  42: { en: "Pathinathapuram" },
  48: { en: "Indira Nagar", ta: "இந்திரா நகர்" },
};

export const WARDS = Array.from({ length: 60 }, (_, i) => {
  const number = i + 1;

  return {
    number,
    name: WARD_NAMES[number] ?? null,
  };
});

export const getWard = (number) =>
  WARDS.find((ward) => ward.number === Number(number));

export const PINCODES = [
  "628001",
  "628002",
  "628003",
  "628005",
  "628008",
];
