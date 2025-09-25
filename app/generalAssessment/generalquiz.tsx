import React, { useState } from "react";

const GeneralQuiz: React.FC = () => {
    const [currentQuestion, setCurrentQuestion] = useState(1);
    const totalQuestions = 8;
    const [quizComplete, setQuizComplete] = useState(false);

    const handleNextQuestion = () => {
        if (currentQuestion < totalQuestions) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setQuizComplete(true);
        }
    };

    return (
        <section id="assessment-page" className="py-16">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">Career Aptitude Assessment</h1>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Take our scientifically designed psychometric assessment to discover which academic streams and career
                    paths align with your interests, personality, and aptitude.
                </p>
            </div>

            {/* Quiz Card */}
            <div className="official-card max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-8 text-center text-blue-800">Psychometric Assessment</h2>

                {!quizComplete ? (
                    <div id="quiz-section">
                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="bg-blue-100 h-2 rounded-full">
                                <div
                                    id="progress-bar"
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
                                ></div>
                            </div>
                            <div className="text-sm text-gray-600 mt-2" id="progress-text">
                                Question {currentQuestion} of {totalQuestions}
                            </div>
                        </div>

                        {/* Question Text */}
                        <p id="question-text" className="text-xl font-medium mb-6 text-gray-800">
                            {/* Replace with actual question */}
                            Question {currentQuestion} text goes here.
                        </p>

                        {/* Options */}
                        <div id="options-container" className="space-y-4">
                            {/* Replace with actual options */}
                            <button className="gov-btn-primary w-full py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition">
                                Option 1
                            </button>
                            <button className="gov-btn-primary w-full py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition">
                                Option 2
                            </button>
                        </div>

                        {/* Next Button */}
                        <button
                            id="next-button"
                            onClick={handleNextQuestion}
                            className="gov-btn-primary mt-8 w-full px-4 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                        >
                            Next Question
                        </button>
                    </div>
                ) : (
                    <div id="quiz-complete" className="text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-3xl">✅</span>
                        </div>
                        <h3 className="text-3xl font-bold text-green-600 mb-4">Assessment Complete!</h3>
                        <p className="text-gray-600 mb-8">
                            Great job! Click below to see your personalized career recommendations based on your responses.
                        </p>
                        <button
                            id="results-button"
                            className="gov-btn-primary text-lg px-8 py-4 bg-green-600 text-white rounded hover:bg-green-700 transition"
                        >
                            View My Career Profile
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default GeneralQuiz;
