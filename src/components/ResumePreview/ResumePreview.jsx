export default function ResumePreview({ contact, education, experience }) {
  const { fullName = '', email = '', phone = '', address = '' } = contact || {};

  const hasContactLine = [email, phone, address].some(Boolean);

  return (
    <section className='resume-page' aria-label='Resume Preview'>
      {/* Header */}
      <header className='resume-header'>
        <h1 className='resume-name'>{fullName || 'Your Name'}</h1>

        {hasContactLine ? (
          <p className='resume-contact'>
            {email && <span>{email}</span>}
            {email && (phone || address) && <span className='dot'>•</span>}
            {phone && <span>{phone}</span>}
            {phone && address && <span className='dot'>•</span>}
            {address && <span>{address}</span>}
          </p>
        ) : (
          <p className='resume-contact muted'>email • phone • location</p>
        )}
      </header>

      {/* Experience */}
      <div className='resume-section'>
        <h2 className='resume-section-title'>Experience</h2>

        {experience?.length ? (
          <ul className='resume-list'>
            {experience.map((ex, idx) => (
              <li
                key={`${ex.company}-${ex.jobTitle}-${idx}`}
                className='resume-item'
              >
                <div className='row'>
                  <div className='left'>
                    <div className='primary'>{ex.jobTitle || 'Job Title'}</div>
                    <div className='secondary'>{ex.company || 'Company'}</div>
                  </div>

                  <div className='right date'>
                    {formatRange(ex.startYear, ex.endYear)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className='muted'>Add your experience to see it here.</p>
        )}
      </div>

      {/* Education */}
      <div className='resume-section'>
        <h2 className='resume-section-title'>Education</h2>

        {education?.length ? (
          <ul className='resume-list'>
            {education.map((ed, idx) => (
              <li
                key={`${ed.institution}-${ed.degree}-${idx}`}
                className='resume-item'
              >
                <div className='row'>
                  <div className='left'>
                    <div className='primary'>{ed.degree || 'Degree'}</div>
                    <div className='secondary'>
                      {ed.institution || 'Institution'}
                    </div>
                  </div>

                  <div className='right date'>
                    {formatRange(ed.startYear, ed.endYear)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className='muted'>Add your education to see it here.</p>
        )}
      </div>
    </section>
  );
}

function formatRange(startYear, endYear) {
  const s = startYear ?? '';
  const e = endYear ?? '';

  if (!s && !e) return '';
  if (s && !e) return `${s} – Present`;
  if (!s && e) return `${e}`;
  return `${s} – ${e}`;
}
