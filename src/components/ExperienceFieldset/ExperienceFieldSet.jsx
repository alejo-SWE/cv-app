export default function ExperienceFieldset({
  handleUpdate,
  experience,
  fieldsetIndex,
}) {
  return (
    <>
      <fieldset data-index={fieldsetIndex}>
        <legend>{`Experience #${fieldsetIndex + 1}`}</legend>
        <div className='field-container'>
          <label htmlFor={`jobTitle-${fieldsetIndex}`}>Job Title</label>
          <input
            type='text'
            value={experience.jobTitle}
            id={`jobTitle-${fieldsetIndex}`}
            data-field='jobTitle'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`company-${fieldsetIndex}`}>Company</label>
          <input
            type='text'
            value={experience.company}
            id={`company-${fieldsetIndex}`}
            data-field='company'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`ex-start-${fieldsetIndex}`}>Start Year</label>
          <input
            type='number'
            value={experience.startYear}
            id={`ex-start-${fieldsetIndex}`}
            data-field='startYear'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor={`ex-end-${fieldsetIndex}`}>End Year</label>
          <input
            type='number'
            value={experience.endYear}
            id={`ex-end-${fieldsetIndex}`}
            data-field='endYear'
            onChange={handleUpdate}
          />
        </div>
      </fieldset>
    </>
  );
}
