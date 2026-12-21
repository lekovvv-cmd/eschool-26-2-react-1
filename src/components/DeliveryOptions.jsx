const points = ['ул. Мира, 10', 'пр. Ленина, 15', 'ул. Малышева, 8']
export default function DeliveryOptions({ delivery, onChange }) {
  function changeMethod(e) {
    onChange(
      e.target.value === 'pickup'
        ? {
            method: 'pickup',
            point: points[0],
            address: undefined,
            giftWrap: undefined,
          }
        : { method: 'courier', point: undefined, address: '', giftWrap: false },
    )
  }
  return (
    <div>
      <label>
        Способ получения
        <select value={delivery.method} onChange={changeMethod}>
          <option value="pickup">Самовывоз</option>
          <option value="courier">Курьер</option>
        </select>
      </label>
      {delivery.method === 'pickup' ? (
        <label>
          Пункт выдачи
          <select
            value={delivery.point}
            onChange={(e) => onChange({ point: e.target.value })}
          >
            {points.map((point) => (
              <option key={point}>{point}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <label>
            Адрес
            <input
              value={delivery.address}
              onChange={(e) => onChange({ address: e.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />{' '}
            Подарочная упаковка (+100 ₽)
          </label>
        </>
      )}
    </div>
  )
}
