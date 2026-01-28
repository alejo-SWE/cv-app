export default function EducationFieldset({
  handleUpdate,
  education,
  fieldsetIndex,
}) {
  return (
    <>
      <fieldset data-index={fieldsetIndex}>
        <legend>{`Education #${fieldsetIndex + 1}`}</legend>
        <div className='field-container'>
          <label htmlFor={`institution-${fieldsetIndex}`}>Institution</label>
          <input
            type='text'
            value={education.institution}
            id={`institution-${fieldsetIndex}`}
            data-field='institution'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`degree-${fieldsetIndex}`}>Degree</label>
          <input
            type='text'
            value={education.degree}
            id={`degree-${fieldsetIndex}`}
            data-field='degree'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`ed-start-${fieldsetIndex}`}>Start Year</label>
          <input
            type='number'
            value={education.startYear}
            id={`ed-start-${fieldsetIndex}`}
            data-field='startYear'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`ed-end-${fieldsetIndex}`}>End Year</label>
          <input
            type='number'
            value={education.endYear}
            id={`ed-end-${fieldsetIndex}`}
            data-field='endYear'
            onChange={handleUpdate}
          />
        </div>
      </fieldset>
    </>
  );
}
