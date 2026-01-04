import GlobalProvider from "./Global/GlobalProvider.jsx";
import TaskLayout from "./Layout/TaskLayout.jsx";
import { Provider } from "react-redux";
import store from "./redux/store.js";

const App = () => {
  return (
    <>
      <Provider store={store}>
        <GlobalProvider>
          <TaskLayout />
        </GlobalProvider>
      </Provider>
    </>
  );
};

export default App;
