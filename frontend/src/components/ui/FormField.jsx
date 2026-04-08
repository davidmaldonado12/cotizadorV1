export default function FormField({
  label,
  type = 'text',
  value,
  onChange,
  options,
  error,
  min = 0,
  helper,
}) {
  return (
    <label>
      {label}
      {type === 'select' ? (
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input
          type={type}
          min={min}
          value={value}
          onChange={(event) => onChange(type === 'number' ? Number(event.target.value) : event.target.value)}
        />
      )}
      {helper ? <small className="helper">{helper}</small> : null}
      {error ? <small className="error">{error}</small> : null}
    </label>
  )
}
