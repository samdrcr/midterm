import { useState, useEffect } from 'react';

interface Card {
  id: number;
  icon: string;
  flipped: boolean;
  matched: boolean;
}

const icons = ['🐱', '🐶', '🦊', '🐸', '🐨', '🦁'];

const generateShuffledCards = (): Card[] => {
  return [...icons, ...icons]
    .sort(() => Math.random() - 0.5)
    .map((icon, index) => ({
      id: index,
      icon,
      flipped: false,
      matched: false,
    }));
};

export default function Game() {
  const [cards, setCards] = useState<Card[]>(generateShuffledCards);
  const [choiceOne, setChoiceOne] = useState<Card | null>(null);
  const [choiceTwo, setChoiceTwo] = useState<Card | null>(null);
  const [disabled, setDisabled] = useState(false);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  const handleRestart = () => {
    setCards(generateShuffledCards());
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  const handleClick = (card: Card) => {
    if (disabled || card.flipped || card.matched) return;

    setCards(prev => prev.map(c => c.id === card.id ? { ...c, flipped: true } : c));

    if (choiceOne) {
      setChoiceTwo(card);
      setDisabled(true); 
    } else {
      setChoiceOne(card);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      if (choiceOne.icon === choiceTwo.icon) {
        const timer = setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.icon === choiceOne.icon ? { ...c, matched: true } : c
          ));
          resetTurn();
        }, 500); 
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === choiceOne.id || c.id === choiceTwo.id) ? { ...c, flipped: false } : c
          ));
          resetTurn();
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [choiceOne, choiceTwo]);

  return (
    <div>
      <h1>記憶力大考驗</h1>
      <p>點擊方塊尋找成對的動物！</p>
      <button onClick={handleRestart} style={{ marginBottom: '20px' }}>重新開始</button>
      
      <div className="grid">
        {cards.map(card => (
          <div 
            key={card.id} 
            className={`card ${card.flipped || card.matched ? 'flipped' : ''}`} 
            onClick={() => handleClick(card)}
          >
            {(card.flipped || card.matched) ? card.icon : '❓'}
          </div>
        ))}
      </div>
    </div>
  );
}