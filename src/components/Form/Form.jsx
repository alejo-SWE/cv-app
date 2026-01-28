import ContactFieldset from '../ContactFieldSet/ContactFieldset.jsx';
import EducationFieldset from '../EducationFieldset/EducationFieldset.jsx';
import ExperienceFieldset from '../ExperienceFieldset/ExperienceFieldSet.jsx';

export default function Form({
  handleUpdate,
  addEducation,
  addExperience,
  contact,
  education,
  experience,
}) {
  const educationFieldsets = education.map((ed, index) => {
    return (
      <EducationFieldset
        handleUpdate={handleUpdate}
        education={ed}
        fieldsetIndex={index}
        key={`education-${index}`}
      />
    );
  });

  const experienceFieldsets = experience.map((ex, index) => {
    return (
      <ExperienceFieldset
        handleUpdate={handleUpdate}
        experience={ex}
        fieldsetIndex={index}
        key={`education-${index}`}
      />
    );
  });
  return (
    <form action='' className='main-form'>
      <div className='contact-section form-section' id='contact'>
        <h2>Contact Info</h2>
        <ContactFieldset handleUpdate={handleUpdate} contact={contact} />
      </div>
      <div className='education-section form-section' id='education'>
        <h2>Education</h2>
        {educationFieldsets}
        <button type='button' onClick={addEducation}>
          Add Education
        </button>
      </div>
      <div className='experience-section form-section' id='experience'>
        <h2>Experience</h2>
        {experienceFieldsets}
        <button type='button' onClick={addExperience}>
          Add Experience
        </button>
      </div>
    </form>
  );
}
