import Card from "./components/Card/Card";
import "./App.css";
import Mishka from "./assets/mishka.jpg";
import Monik from "./assets/monik.jpg";
import Klava from "./assets/klava.jpg";
import Proc from "./assets/proc.jpg";
import Webka from "./assets/webka.jpg";
import Figurka from "./assets/figurka.jpg";
import Voda from "./assets/voda.jpg";

function App() {
  const devices = [
    { id: 1, image: Mishka, name: "мышка" },
    { id: 2, image: Monik, name: "моник" },
    { id: 3, image: Klava, name: "клавиатура" },
    { id: 4, image: Proc, name: "проц" },
    { id: 5, image: Webka, name: "вебка" },
    { id: 6, image: Figurka, name: "статуэтка" },
    { id: 7, image: Voda, name: "водичка" },
  ];

  return (
    <div className="container">
      {devices.map((device) => (
        <Card
          key={device.id}
          id={device.id}
          name={device.name}
          image={device.image}
        />
      ))}
    </div>
  );
}

export default App;
