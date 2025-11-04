import React, { Component } from "react";
import qBank from "./Components/QuestionBank";
import Question from "./Components/Question";
import Score from "./Components/Score";
import "./App.css";

class App extends Component {
  state = {
    currentQuestion: 0,
    selectedOption: "",
    score: 0,
    showScore: false,
    userAnswers: [],
    showConfirm: false
  };

  handleOptionChange = (option) => {
    const { currentQuestion, userAnswers } = this.state;
    const updatedUserAnswers = [...userAnswers];
    updatedUserAnswers[currentQuestion] = option;
    this.setState({
      selectedOption: option,
      userAnswers: updatedUserAnswers
    });
  };

  // Called when user confirms submission in the popup
  confirmSubmit = () => {
    const { userAnswers, score } = this.state;
    let calculatedScore = 0;
    userAnswers.forEach((answer, idx) => {
      if (answer === qBank[idx].answer) calculatedScore++;
    });
    this.setState({ score: calculatedScore, showScore: true, showConfirm: false });
  };

  // Opens confirmation popup on submit button click
  onSubmitClick = () => {
    const { userAnswers } = this.state;
    if (userAnswers.length === qBank.length && userAnswers.every(ans => ans)) {
      this.setState({ showConfirm: true });
    }
  };

  cancelSubmit = () => {
    this.setState({ showConfirm: false });
  };

  handleNext = () => {
    const { currentQuestion } = this.state;
    if (currentQuestion < qBank.length - 1) {
      this.setState(prev => ({
        currentQuestion: prev.currentQuestion + 1,
        selectedOption: prev.userAnswers[prev.currentQuestion + 1] || ""
      }));
    }
  };

  handlePrevious = () => {
    const { currentQuestion } = this.state;
    if (currentQuestion > 0) {
      this.setState(prev => ({
        currentQuestion: prev.currentQuestion - 1,
        selectedOption: prev.userAnswers[prev.currentQuestion - 1] || ""
      }));
    }
  };

  render() {
    const {
      currentQuestion,
      selectedOption,
      score,
      showScore,
      userAnswers,
      showConfirm
    } = this.state;

    const allAnswered = userAnswers.length === qBank.length && userAnswers.every(ans => ans);

    return (
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontFamily: "Arial",
          backgroundColor: "#f4f4f4",
          position: "relative"
        }}
      >
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
            maxWidth: "600px",
            width: "100%"
          }}
        >
          <h1 style={{ textAlign: "center" }}>Quiz App</h1>

          {!showScore ? (
            <div>
              <Question
                questionObj={qBank[currentQuestion]}
                selectedOption={selectedOption}
                onOptionChange={this.handleOptionChange}
              />
              <br />
              <button
                onClick={this.onSubmitClick}
                disabled={!allAnswered}
                title={!allAnswered ? "Every question needs to be answered" : ""}
                style={{
                  padding: "8px 16px",
                  marginRight: "10px",
                  cursor: allAnswered ? "pointer" : "not-allowed"
                }}
              >
                Submit
              </button>
              <button
                onClick={() => this.handleOptionChange("")}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#ccc",
                  cursor: "pointer",
                  marginRight: "10px"
                }}
              >
                Clear
              </button>
              <button
                onClick={this.handlePrevious}
                disabled={currentQuestion === 0}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#eee",
                  cursor: currentQuestion === 0 ? "not-allowed" : "pointer",
                  marginRight: "10px"
                }}
              >
                Previous
              </button>
              <button
                onClick={this.handleNext}
                disabled={currentQuestion === qBank.length - 1}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#eee",
                  cursor:
                    currentQuestion === qBank.length - 1
                      ? "not-allowed"
                      : "pointer"
                }}
              >
                Next
              </button>
            </div>
          ) : (
            <Score
              score={score}
              total={qBank.length}
              questions={qBank}
              userAnswers={userAnswers}
            />
          )}

          {showConfirm && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000
              }}
            >
              <div
                style={{
                  background: "white",
                  padding: 20,
                  borderRadius: 8,
                  textAlign: "center",
                  maxWidth: 300
                }}
              >
                <p>Are you sure you want to submit?</p>
                <button
                  onClick={this.confirmSubmit}
                  style={{ marginRight: 10, padding: "8px 16px" }}
                >
                  Submit
                </button>
                <button
                  onClick={this.cancelSubmit}
                  style={{ padding: "8px 16px" }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;
