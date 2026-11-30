import type { PriceCalculation } from '../../../api/book'
import { formatDate, formatMoney, formatRate } from '../format'

export function PriceBreakdown({ result }: { result: PriceCalculation }) {
  const { currency } = result

  return (
    <section className="card breakdown" aria-live="polite">
      <h2>Desglose del cálculo</h2>
      {result.rate_source === 'default' && (
        <p className="notice">La API de cambio no respondió. Se usó la tasa por defecto.</p>
      )}
      <dl>
        <dt>Costo original</dt>
        <dd>{formatMoney(result.cost_usd, 'USD')}</dd>
        <dt>Tasa de cambio aplicada</dt>
        <dd>
          1 USD = {formatRate(result.exchange_rate)} {currency}
        </dd>
        <dt>Costo en moneda local</dt>
        <dd>{formatMoney(result.cost_local, currency)}</dd>
        <dt>Margen de ganancia</dt>
        <dd>{result.margin_percentage}%</dd>
        <dt className="total">Precio final de venta</dt>
        <dd className="total">{formatMoney(result.selling_price_local, currency)}</dd>
      </dl>
      <small>Calculado el {formatDate(result.calculation_timestamp)}</small>
    </section>
  )
}
