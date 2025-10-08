// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {cryptocurrencyDetails} = props
  const {
    currencyLogoUrl,
    currencyName,
    usdValue,
    euroValue,
  } = cryptocurrencyDetails

  return (
    <li className="cryptocurrency-list">
      <div className="logo-and-title-container">
        <img
          src={currencyLogoUrl}
          alt={currencyName}
          className="curreny-logo"
        />
        <p className="curreny-name">{currencyName}</p>
      </div>
      <div className="usd-and-euro-container">
        <p className="curreny-values">{usdValue}</p>
        <p className="curreny-values">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
