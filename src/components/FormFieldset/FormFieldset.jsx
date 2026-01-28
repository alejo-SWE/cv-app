import FormField from '../FormField/FormField.jsx';

export default function FormFieldset({
  fieldsetId,:::
  legend = false,
  fields,
  values = {},
  handleUpdate,
  index = null,
}) {
  const fieldValues = Object.values(values);
  return (
    <>
      <fieldset data-index={index ?? ''} id={fieldsetId}>
        {legend && <legend>{legend}</legend>}
        {fields.map(({ id, label, type }, index) => {
          const aggregatedId = `${fieldsetId}-${id}`;
          return (
            <FormField
              fieldId={aggregatedId}
              fieldTextLabel={label}
              fieldType={type}
              dataField={id}
              value={fieldValues[index] ?? ''}
              handleUpdate={handleUpdate}
              key={`container-${aggregatedId}`}
            />
          );
        })}
      </fieldset>
    </>
  );
}
