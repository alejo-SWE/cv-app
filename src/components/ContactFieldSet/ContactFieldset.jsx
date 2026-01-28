export default function ContactFieldset({ handleUpdate, contact }) {
  return (
    <>
      <fieldset>
        <div className='field-container'>
          <label htmlFor='fullName'>Full Name</label>
          <input
            type='text'
            value={contact.fullName}
            id='fullName'
            data-field='fullName'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor='email'>Email</label>
          <input
            type='email'
            value={contact.email}
            id='email'
            data-field='email'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor='phone'>Phone</label>
          <input
            type='tel'
            value={contact.phone}
            id='phone'
            data-field='phone'
            onChange={handleUpdate}
          />
        </div>
        <div className='field-container'>
          <label htmlFor='address'>Address</label>
          <input
            type='text'
            value={contact.address}
            id='address'
            data-field='address'
            onChange={handleUpdate}
          />
        </div>
      </fieldset>
    </>
  );
}
