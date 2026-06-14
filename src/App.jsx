import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import store from "./store/store";
import PanfilaHome from "./pages/PanfilaHome";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PanfilaHome />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
