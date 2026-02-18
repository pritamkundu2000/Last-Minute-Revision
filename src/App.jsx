import React, { useState } from "react";
// UPDATE THE IMPORT PATH:
import { groupC, specialSet } from "./questions/index"; 

function App() {
  const [currentSet, setCurrentSet] = useState(null); 
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const allData = { ...groupC, ...specialSet };
  
  // Helper to get current questions array based on selection
  // const questions = currentSet ? quizData[currentSet] : [];
  const questions = currentSet ? allData[currentSet] : [];

  const handleSetSelection = (setKey) => {
    setCurrentSet(setKey);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    if (option === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestionIndex(nextQuestion);
      setSelectedOption(null);
    } else {
      setShowScore(true);
    }
  };

  const handleBackToMenu = () => {
    setCurrentSet(null);
    setSelectedOption(null);
    setShowScore(false);
    setScore(0);
  };

  // Force finish the quiz at current state
  const handleFinishQuiz = () => {
    setShowScore(true);
  };

  // --- RENDER: LANDING PAGE ---
  // if (!currentSet) {
  //   return (
  //     <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-white">
  //       <h1 className="text-4xl font-bold mb-8">Last Minute Receipe</h1>
  //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  //         {Object.keys(quizData).map((setKey) => (
  //           <button
  //             key={setKey}
  //             onClick={() => handleSetSelection(setKey)}
  //             className="bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 text-xl font-semibold py-8 px-10 rounded-xl transition-all duration-300 shadow-lg capitalize"
  //           >
  //             {setKey}
  //           </button>
  //         ))}
  //       </div>
  //     </div>
  //   );
  // }

  // --- RENDER: LANDING PAGE ---
  if (!currentSet) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-white">
        <h1 className="text-4xl font-bold mb-10 text-blue-400">Last Minute Revision</h1>

        {/* Special Set Section (Full Width / Single Line) */}
        <div className="w-full max-w-4xl mb-8">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-3 ml-1">Featured</h2>
          {Object.keys(specialSet).map((setKey) => (
            <button
              key={setKey}
              onClick={() => handleSetSelection(setKey, true)} // See note below
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border border-blue-400 text-2xl font-bold py-4 px-10 rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)] capitalize"
            >
              ⭐ {setKey}
            </button>
          ))}
        </div>

        {/* Standard Sets Section (3 in a Row) */}
        <div className="w-full max-w-4xl">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-3 ml-1">WBSSC Group C</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.keys(groupC).map((setKey) => (
              <button
                key={setKey}
                onClick={() => handleSetSelection(setKey, false)}
                className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-lg font-semibold py-8 px-6 rounded-xl transition-all duration-300 shadow-lg capitalize"
              >
                {setKey}
              </button>
            ))}
          </div>
        </div>
        {/* FOOTER SECTION */}
      <footer className="w-full max-w-4xl mt-12 py-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        {/* <p>© 2026 QuizMaster. All rights reserved.</p> */}
        <p></p>
        
        <p className="mt-2 md:mt-0">
          Made with ❤️ by {" "}
          <a 
            href="https://www.linkedin.com/in/pritam-kundu-53166517a/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200 border-b border-transparent hover:border-blue-300"
          >
            PK
          </a>
        </p>
      </footer>
      </div>
    );
  }

  // --- RENDER: SCORE SCREEN ---
  if (showScore) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Quiz Completed!</h2>
          <p className="text-xl text-gray-300 mb-8">
            You scored <span className="text-blue-400 font-bold">{score}</span> out of {questions.length}
          </p>
          <button
            onClick={handleBackToMenu}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-200"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  // --- RENDER: QUIZ SCREEN ---
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700 relative">
        
        {/* Heading for the section */}
        {currentQuestion?.heading && 
          <div className="flex w-full justify-center pb-6 text-indigo-500 text-3xl">{currentQuestion?.heading}</div>
        }
        {/* Header */}
        <div className="flex justify-between items-end mb-6">
          
          <div>
            <span className="text-2xl font-bold text-white">
              Question {currentQuestionIndex + 1}
            </span>
            <span className="text-gray-400 text-lg">/{questions.length}</span>
          </div>
          <div className="flex space-x-4">
            {/* New Finish Button */}
            <button 
              onClick={handleFinishQuiz}
              className="text-sm font-bold text-yellow-500 hover:text-yellow-400 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Finish
            </button>
            <button 
              onClick={handleBackToMenu}
              className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Question Text */}
        <h3 className="text-xl text-white mb-6 min-h-[60px]">
          {currentQuestion.question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option;
            const isCorrectAnswer = option === currentQuestion.answer;
            const isUserWrong = isSelected && !isCorrectAnswer;
            
            // Logic for colors
            let buttonStyle = "bg-gray-700 border-gray-600 text-white cursor-pointer";

            if (selectedOption) {
              // If ANY option is selected, we freeze the state
              if (option === currentQuestion.answer) {
                // The Correct Answer -> ALWAYS Green
                buttonStyle = "bg-green-600 border-green-600 text-white";
              } else if (isSelected) {
                // The User's Wrong Choice -> Red
                buttonStyle = "bg-red-600 border-red-600 text-white";
              } else {
                // Unselected, wrong options -> Dimmed
                buttonStyle = "bg-gray-700 border-gray-600 text-gray-400 opacity-50";
              }
            } else {
              // Standard hover state before selection
              buttonStyle += " hover:bg-gray-600";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionClick(option)}
                disabled={selectedOption !== null}
                className={`w-full text-left py-3 px-4 rounded border ${buttonStyle} transition-all duration-200`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        {selectedOption && (
          <div className="mt-8 pt-4 border-t border-gray-700 animate-fade-in">
            {/* NEW: Feedback Text */}
            <p className={`flex justify-center text-lg font-bold mb-4 ${
              selectedOption === currentQuestion.answer 
                ? "text-green-400" 
                : "text-red-400"
            }`}>
              {selectedOption === currentQuestion.answer 
                ? "Correct Answer!" 
                : "Wrong Answer!"}
            </p>
            <button
              onClick={handleNextQuestion}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-200"
            >
              {currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;