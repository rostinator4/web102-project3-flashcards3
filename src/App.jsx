import './App.css'
import Card from './card'
import { useMemo, useState } from 'react';

function App() {

  const flashcards = [
    {
      question: "What is the derivative of sin(x)?",
      answer: "cos(x)",
      category: "Math"
    },
    {
      question: "What is the integral of x²?",
      answer: "x^3 / 3 + C",
      category: "Math"
    },
    {
      question: "What is the Pythagorean theorem?",
      answer: "a^2 + b^2 = c^2",
      category: "Math"
    },
    {
      question: "What is the formula for the area of a circle?",
      answer: "πr^2",
      category: "Math"
    },
    {
      question: "What is the derivative of ln(x)?",
      answer: "1/x",
      category: "Math"
    },
    {
      question: "What is the time complexity of Binary Search?",
      answer: "O(log n)",
      category: "CS"
    },
    {
      question: "What data structure uses FIFO?",
      answer: "Queue",
      category: "CS"
    },
    {
      question: "What data structure uses LIFO?",
      answer: "Stack",
      category: "CS"
    },
    {
      question: "What is the time complexity of Merge Sort?",
      answer: "O(n log n)",
      category: "CS"
    },
    {
      question: "What does Big-O notation describe?",
      answer: "Algorithm time or space complexity",
      category: "CS"
    }
  ];

  //sets initial indicies to default
  const [shuffledOrder, setOrder] = useState(() => {
    let order = [];
    for (let i = 0; i < flashcards.length; i++) {
      order[i] = i;
    }
    return order;
  })

  const [index, setIndex] = useState(0)
  const [userGuess, setUserGuess] = useState("")
  const [guessed, setGuessed] = useState("neutral");

  //handles shuffle
  const handleShuffle = () => {
    const order = [...Array(flashcards.length).keys()]

    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      //swaps elements
      [order[i], order[j]] = [order[j], order[i]]
    }
    setOrder(order)
  }
  //next card
  const nextCard = () => {
    (index + 1) > shuffledOrder.length - 1 ? setIndex(0) : setIndex(index + 1)
    setGuessed("neutral");
    setUserGuess("");
  }
  //previous card
  const previousCard = () => {
    (index - 1) < 0 ? setIndex(shuffledOrder.length - 1) : setIndex(index - 1)
    setGuessed("neutral"); // Reset feedback
    setUserGuess("");
  }
  //sets current flashcard
  const currentCard = flashcards[shuffledOrder[index]]


  //handles guess
  const handleGuess = (e) => {
    e.preventDefault();

    const cleanUser = userGuess.trim().toLowerCase();
    const cleanAnswer = currentCard.answer.trim().toLowerCase();
    if(cleanAnswer === cleanUser){
      setGuessed('correct')
    }
    else{
      setGuessed('incorrect')
    }
  }

  const handleInputChange = (e) => {
    setUserGuess(e.target.value);
    setGuessed("neutral")
  }

  return (
    <div>
      <h1>
        Algorithm & Math Trainer
      </h1>
      <h3>
        Practice key concepts used in mathematics and computer science.
      </h3>
      <h3>
        Flip each card to test your understanding.
      </h3>
      <h3>Number of cards: {flashcards.length}</h3>
      <Card
        key={shuffledOrder[index]}
        question={currentCard.question}
        answer={currentCard.answer}
        category={currentCard.category}
      ></Card>
      <form onSubmit={handleGuess} className='input-block'>
        <h3>Guess the answer here:</h3>
        <input
          placeholder='Enter your guess'
          type="text"
          className={`input-line ${guessed}`}
          value={userGuess}
          onChange={handleInputChange}
        />
        <button className='button-guess'>Guess</button>
      </form>
      <div className='buttons'>
        <button onClick={previousCard} className='button-next'>← Back</button>
        <button onClick={nextCard} className='button-back'>Next →</button>
        <button onClick={handleShuffle} className='button-shuffle'>Shuffle</button>
      </div>
    </div>

  )
}

export default App;
