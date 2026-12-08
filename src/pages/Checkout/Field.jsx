// A labelled form field with an error message. Use `as="select"` and pass <option>s as children for a dropdown.
export default function Field({ name, label, optional, form, wide, message = 'Required.', as: Tag = 'input', children, ...inputProps }) {
  const className = `field${wide ? ' md:col-span-2' : ''}${form.errors[name] ? ' err' : ''}`
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`}>
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <Tag
        id={`f-${name}`}
        name={name}
        value={form.values[name]}
        onChange={(e) => form.change(name, e.target.value)}
        onBlur={() => form.blur(name)}
        {...inputProps}
      >
        {children}
      </Tag>
      {message && <span className="msg">{message}</span>}
    </div>
  )
}
