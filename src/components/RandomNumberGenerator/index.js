import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state ={num : 0}
  clicked = () => {
    let randNum = Math.floor(Math.random() * 101);
    this.setState(
      {num : randNum}
    )
  }
  render() {
    const {num} = this.state
    return (
      
      <div className="main-container">
        <div className="card">
          <h1 className="title">Random Number</h1>
          <p className="des">
            Generate a random number in the range of 0 to 100
          </p>
          <button type='button' onClick={this.clicked} className="button">Generate</button>
          <p className="num">{num}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
