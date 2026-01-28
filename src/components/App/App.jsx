import { useState } from 'react';
import './App.css';
import Form from '../Form/Form.jsx';
import ResumePreview from '../ResumePreview/ResumePreview.jsx';

const createContact = ({
  fullName = '',
  email = '',
  address = '',
  phone = '',
} = {}) => ({
  fullName,
  email,
  address,
  phone,
});

const createEducation = ({
  institution = '',
  degree = '',
  startYear = 0,
  endYear = 0,
} = {}) => ({
  institution,
  degree,
  startYear,
  endYear,
});

const createExperience = ({
  jobTitle = '',
  company = '',
  startYear = '',
  endYear = '',
} = {}) => ({
  jobTitle,
  company,
  startYear,
  endYear,
});

export default function App() {
  const [contact, setContact] = useState(createContact());
  const [education, setEducation] = useState([createEducation()]);
  const [experience, setExperience] = useState([createExperience()]);

  const handleUpdate = (e) => {
    const section = e.target.closest('.form-section').id;
    const index = Number(e.target.closest('fieldset').dataset.index);
    const field = e.target.dataset.field;
    const newValue = e.target.value;

    if (section === 'contact') {
      setContact(createContact({ ...contact, [field]: newValue }));
      return;
    }
    if (section === 'education') {
      const updatedEducation = education.map((ed, i) => {
        if (i === index) {
          return createEducation({
            ...education[index],
            [field]: typeof newValue === 'number' ? Number(newValue) : newValue,
          });
        }
        return ed;
      });
      setEducation(updatedEducation);
    }
    if (section === 'experience') {
      const updatedExperience = experience.map((ex, i) => {
        if (i === index) {
          return createExperience({
            ...experience[index],
            [field]: typeof newValue === 'number' ? Number(newValue) : newValue,
          });
        }
        return ex;
      });
      setExperience(updatedExperience);
    }
  };
  const addEducation = () => {
    const educationCopy = education.map((ed) => ed);
    educationCopy.push(createEducation({}));
    setEducation(educationCopy);
  };
  const addExperience = () => {
    const experienceCopy = experience.map((ed) => ed);
    experienceCopy.push(createExperience({}));
    setExperience(experienceCopy);
  };
  return (
    <>
      {console.log(contact, education, experience)}
      <h1 className='title'>CV MAKER</h1>
      <Form
        handleUpdate={handleUpdate}
        addEducation={addEducation}
        addExperience={addExperience}
        contact={contact}
        education={education}
        experience={experience}
      />
      <ResumePreview
        contact={contact}
        education={education}
        experience={experience}
      />
    </>
  );
}
