import { configureStore, createSlice } from "@reduxjs/toolkit";

// ── Nav Slice ───────────────────────────────────────────────────
const navSlice = createSlice({
  name: "nav",
  initialState: { activeLink: "home", menuOpen: false },
  reducers: {
    setActiveLink(state, action) { state.activeLink = action.payload; },
    toggleMenu(state) { state.menuOpen = !state.menuOpen; },
    closeMenu(state) { state.menuOpen = false; },
  },
});

// ── Portfolio Slice ─────────────────────────────────────────────
const portfolioSlice = createSlice({
  name: "portfolio",
  initialState: { showAll: false },
  reducers: {
    loadMore(state) { state.showAll = true; },
  },
});

// ── Services Slice ──────────────────────────────────────────────
const servicesSlice = createSlice({
  name: "services",
  initialState: { hoveredService: null },
  reducers: {
    setHoveredService(state, action) { state.hoveredService = action.payload; },
    clearHoveredService(state) { state.hoveredService = null; },
  },
});

export const { setActiveLink, toggleMenu, closeMenu } = navSlice.actions;
export const { loadMore } = portfolioSlice.actions;
export const { setHoveredService, clearHoveredService } = servicesSlice.actions;

const store = configureStore({
  reducer: {
    nav: navSlice.reducer,
    portfolio: portfolioSlice.reducer,
    services: servicesSlice.reducer,
  },
});

export default store;
