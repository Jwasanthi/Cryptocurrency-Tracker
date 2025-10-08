// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import CryptocurrenciesList from '../CryptocurrenciesList'

import './index.css'

class CryptocurrencyTracker extends Component {
  state = {
    cryptocurrenciesData: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getCryptocurrencies()
  }

  getCryptocurrencies = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()

    this.setState({
      cryptocurrenciesData: data.map(eachitem => ({
        id: eachitem.id,
        currencyLogoUrl: eachitem.currency_logo,
        currencyName: eachitem.currency_name,
        usdValue: eachitem.usd_value,
        euroValue: eachitem.euro_value,
      })),
      isLoading: false,
    })
  }

  renderOfCryptoCurrenciesList = () => {
    const {cryptocurrenciesData} = this.state
    return <CryptocurrenciesList cryptocurrenciesData={cryptocurrenciesData} />
  }

  renderOfIsLoading = () => (
    <div data-testid="loader">
      <Loader type="Rings" color="#ffffff" height={80} width={80} />
    </div>
  )

  render() {
    const {isLoading} = this.state
    return (
      <div className="app-container">
        {isLoading
          ? this.renderOfIsLoading()
          : this.renderOfCryptoCurrenciesList()}
      </div>
    )
  }
}
export default CryptocurrencyTracker
