import {Component} from 'react'

import './index.css'

class FruitsCounter extends Component {
  state = {countMango: 0, countBanana: 0}

  eatMango = () => {
    this.setState(prevState => ({
      countMango: prevState.countMango + 1,
    }))
  }

  eatBanana = () => {
    this.setState(prevState => ({
      countBanana: prevState.countBanana + 1,
    }))
  }

  render() {
    const {countMango, countBanana} = this.state

    return (
      <div className="container">
        <h1 className="heading">
          Bob ate<span className="span-count"> {countMango} </span>mangoes
          <span className="span-count"> {countBanana} </span>bananas
        </h1>
        <div className="fruit-container">
          <div className="fruits-container">
            <img
              className="img-size"
              src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
              alt="mango"
            />
            <button className="button" type="button" onClick={this.eatMango}>
              Eat Mango
            </button>
          </div>
          <div className="fruits-container">
            <img
              className="img-size"
              src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
              alt="banana"
            />
            <button className="button" type="button" onClick={this.eatBanana}>
              Eat Banana
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default FruitsCounter
