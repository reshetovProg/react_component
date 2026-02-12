import "./App.css";
import Card from "./components/Card/Card";
import { cards } from "./cards";
import Category from "./components/Category/Category";

function App() {
  return (
    <div className="App">
      <div className="cardList">
        <Card card={cards[0]} />
        <Card card={cards[1]} />
        <Card card={cards[2]} />
      </div>
      <div className="list">
        <Category category="книги" />
        <Category category="фильмы" />
        <Category category="музыка" />
      </div>
    </div>
  );
}

export default App;
