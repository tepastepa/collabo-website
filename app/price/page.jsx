import DocPage from "../../components/DocPage";
import { price } from "../../content";

export const metadata = {
  title: "Стоимость Gradely",
};

export default function Price() {
  return <DocPage doc={price} />;
}
