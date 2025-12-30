import "./styles/App.css";
import star from "./assets/images/icon-star.svg";
import "./styles/card-container.css";
import data from "./data.json";
import Question from "./components/Question.jsx";
import BgImg from "./components/bgImg.jsx";

function App() {
  const faqData = data.data
  return (
    <>
    {/* Background images */}
    <BgImg />
    {/* Questions Card */}
      <div className="container">
        <header>
          <img src={star} alt="Star icon" />
          <h1>FAQs</h1>
        </header>
        <main>
          {
            faqData.map((item, index) => (
              <Question
                key={index}
                question={item.question}
                answer={item.answer}
              />
            ))
          }
        </main>
      </div>
    </>
  );
}

export default App;
