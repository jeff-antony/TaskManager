import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import './index.css';
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
// import ThemeConfig from './config/ThemeConfig';
import store from "./redux/store";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <ThemeConfig> */}
    <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </Provider>
    {/* </ThemeConfig> */}
  </StrictMode>
);
