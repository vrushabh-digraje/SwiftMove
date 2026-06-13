import { createSlice } from "@reduxjs/toolkit";

const calculatePrice = (distance, homeSize, packingService) => {
  let basePrice = 150;
  let packCost = 0;

  // 1. Home size base costs
  switch (homeSize) {
    case "studio":
      basePrice = 150;
      break;
    case "1-bed":
      basePrice = 250;
      break;
    case "2-bed":
      basePrice = 450;
      break;
    case "3-bed":
      basePrice = 650;
      break;
    case "4-plus":
      basePrice = 900;
      break;
    default:
      basePrice = 200;
  }

  // 2. Distance cost ($1.75 per mile)
  const distanceCost = distance * 1.75;

  // 3. Packing service cost
  if (packingService === "standard") {
    if (homeSize === "studio" || homeSize === "1-bed") packCost = 100;
    else if (homeSize === "2-bed") packCost = 200;
    else if (homeSize === "3-bed") packCost = 300;
    else packCost = 450;
  } else if (packingService === "full") {
    if (homeSize === "studio" || homeSize === "1-bed") packCost = 250;
    else if (homeSize === "2-bed") packCost = 450;
    else if (homeSize === "3-bed") packCost = 700;
    else packCost = 1000;
  }

  return Math.round(basePrice + distanceCost + packCost);
};

const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
};

const initialState = {
  fromAddress: "",
  toAddress: "",
  distance: 50, // default miles
  homeSize: "1-bed",
  packingService: "standard",
  moveDate: getTomorrowDate(),
  estimate: calculatePrice(50, "1-bed", "standard"),
  isSubmitted: false,
};

const quoteSlice = createSlice({
  name: "quote",
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
      // Recalculate estimate on any parameter change
      if (field === "distance" || field === "homeSize" || field === "packingService") {
        const dist = field === "distance" ? Number(value) : state.distance;
        const size = field === "homeSize" ? value : state.homeSize;
        const pack = field === "packingService" ? value : state.packingService;
        state.estimate = calculatePrice(dist, size, pack);
      }
    },
    submitQuote: (state) => {
      state.isSubmitted = true;
    },
    resetQuoteForm: (state) => {
      return {
        ...initialState,
        moveDate: getTomorrowDate(),
        estimate: calculatePrice(initialState.distance, initialState.homeSize, initialState.packingService),
      };
    },
  },
});

export const { updateField, submitQuote, resetQuoteForm } = quoteSlice.actions;
export default quoteSlice.reducer;
