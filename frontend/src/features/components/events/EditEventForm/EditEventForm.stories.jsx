import { Provider } from "react-redux";
import EditEventForm from "./EditEventForm";
import reduxStore from "../../../../app/store";
export default {
  title: "Component/EditEventForm",
  component: EditEventForm,
  decorators: [
    (Story) => (
      <Provider store={reduxStore}>
        <Story />
      </Provider>
    ),
  ],
};

export const Default = {};
