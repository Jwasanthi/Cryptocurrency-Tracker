// Write your JS code here
import {Component} from 'react'

import CryptocurrencyItem from '../CryptocurrencyItem'

import './index.css'

class CryptocurrenciesList extends Component {
  renderCurrenyHeadings = () => (
    <div className="list-header">
      <p className="list-coin-heading ">Coin Type</p>
      <div className="usd-and-euro-container">
        <p className="usd-heading">USD</p>
        <p className="usd-heading">EURO</p>
      </div>
    </div>
  )

  renderCrptoCurrentTableView = () => {
    const {cryptocurrenciesData} = this.props

    return (
      <div className="cryptocurrency-list-container">
        {this.renderCurrenyHeadings()}
        <ul className="cryptocurrency-list">
          {cryptocurrenciesData.map(eachitem => (
            <CryptocurrencyItem
              key={eachitem.id}
              cryptocurrencyDetails={eachitem}
            />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <div className="crypto-list">
        <h1 className="crypto-heading">Cryptocurrency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
          className="crypto-img"
        />
        {this.renderCrptoCurrentTableView()}
      </div>
    )
  }
}

export default CryptocurrenciesList
