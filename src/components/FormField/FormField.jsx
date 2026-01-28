export default function FormField({
  fieldId,
  fieldTextLabel,
  fieldType,
  dataField,
  value,
  handleUpdate,
}) {
  return (
    <div id={`container-${fieldId}`}>
      <label htmlFor={fieldId}>{fieldTextLabel}</label>
      <input
        type={fieldType}
        id={fieldId}
        data-field={dataField}
        onChange={(e) => handleUpdate(e)}
        value={value}
      />
    </div>
  );
}
