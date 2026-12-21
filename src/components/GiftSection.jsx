export default function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onChange({ isGift: e.target.checked, giftNote: '' })}
        />{' '}
        Это подарок
      </label>
      {isGift && (
        <label>
          Подпись на открытке
          <textarea
            value={giftNote}
            onChange={(e) => onChange({ giftNote: e.target.value })}
          />
        </label>
      )}
    </div>
  )
}
