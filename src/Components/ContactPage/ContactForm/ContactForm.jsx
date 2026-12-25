import { useState } from 'react';
import Navbar from '../../Common/Navbar/Navbar';
import { enterStyle } from '../../Common/Entrance/enterStyle';
import { SITE_ASSETS } from '../../../Datasets/themeAssets';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import { SOLUTIONS } from '../../../Datasets/solutions';
import './ContactForm.scss';

const photo = SITE_ASSETS.images.image2;

const EMPTY = {
  firstName: '',
  lastName: '',
  category: '',
  email: '',
  message: '',
};

export default function ContactForm({ withNav = true, defaultCategory = '' }) {
  const {
    title,
    intro,
    submit,
    email,
    categoryPlaceholder,
    emailPlaceholder,
    messagePlaceholder,
    lead,
    paragraphs,
    formTitle,
    formText,
    pageSubmit,
    asideTitle,
    asideBody,
    location,
  } = SITE_CONTENT.contactPage;
  // Parked: contact categories used to come from the services list.
  // const categories = SITE_CONTENT.services.list.map((item) => item.title);
  const categories = SOLUTIONS.map((item) => item.title);
  const [values, setValues] = useState({ ...EMPTY, category: defaultCategory });
  const [errors, setErrors] = useState({});

  const setField = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.firstName.trim()) next.firstName = 'Add a first name.';
    if (!values.lastName.trim()) next.lastName = 'Add a last name.';
    if (!values.email.trim()) next.email = 'Add an email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'That email does not look complete.';
    if (!values.message.trim()) next.message = 'Add a short note about the job.';
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = `Project from ${values.firstName.trim()} ${values.lastName.trim()}`;
    const body = [
      `Name: ${values.firstName.trim()} ${values.lastName.trim()}`,
      `Email: ${values.email.trim()}`,
      values.category && `Category: ${values.category}`,
      '',
      values.message.trim(),
    ].filter(Boolean).join('\n');

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const Heading = withNav ? 'h1' : 'h2';

  return (
    <section
      className={`contact-form${withNav ? '' : ' contact-form--embedded'}`}
      aria-labelledby="contact-title"
    >
      {withNav && <Navbar variant="hero" />}

      <div className="contact-form__layout">
        <div className="contact-form__media enter-rise" style={enterStyle(100, 70, 1170, 'spring')}>
          <img
            src={photo}
            alt="A cinema camera on a studio slider"
            className="contact-form__photo enter-rise__in"
          />
        </div>

        <form className="contact-form__panel" onSubmit={onSubmit} noValidate>
          <Heading id="contact-title" className="contact-form__title enter-rise" style={enterStyle(100, 20, 1170, 'spring')}>
            <span className="enter-rise__in">
              {title}
              <span className="contact-form__mark" aria-hidden="true">”</span>
            </span>
          </Heading>
          {withNav ? (
            <>
              <p className="contact-form__lead enter-rise" style={enterStyle(160, 20, 1170, 'spring')}>
                <span className="enter-rise__in">{lead}</span>
              </p>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="contact-form__intro enter-rise" style={enterStyle(200, 20, 1170, 'spring')}>
                  <span className="enter-rise__in">{paragraph}</span>
                </p>
              ))}
              <div className="contact-form__form-head enter-rise" style={enterStyle(260, 20, 1170, 'spring')}>
                <span className="enter-rise__in">
                  <h2 className="contact-form__form-title">{formTitle}</h2>
                  <p className="contact-form__form-text">{formText}</p>
                </span>
              </div>
            </>
          ) : (
            <p className="contact-form__intro enter-rise" style={enterStyle(200, 20, 1170, 'spring')}>
              <span className="enter-rise__in">{intro}</span>
            </p>
          )}

          <div className="contact-form__grid">
            <label className="contact-form__field enter-rise" style={enterStyle(300, 20, 1170, 'spring')}>
              <span className="enter-rise__in">
              <span>First Name*</span>
              <input
                name="firstName"
                autoComplete="given-name"
                value={values.firstName}
                onChange={setField('firstName')}
                aria-invalid={Boolean(errors.firstName)}
              />
              {errors.firstName && <small>{errors.firstName}</small>}
              </span>
            </label>

            <label className="contact-form__field enter-rise" style={enterStyle(400, 20, 1170, 'spring')}>
              <span className="enter-rise__in">
              <span>Last Name*</span>
              <input
                name="lastName"
                autoComplete="family-name"
                value={values.lastName}
                onChange={setField('lastName')}
                aria-invalid={Boolean(errors.lastName)}
              />
              {errors.lastName && <small>{errors.lastName}</small>}
              </span>
            </label>

            <label className="contact-form__field enter-rise" style={enterStyle(500, 20, 1170, 'spring')}>
              <span className="enter-rise__in">
              <span>Category</span>
              <select
                name="category"
                value={values.category}
                onChange={setField('category')}
                data-empty={values.category ? 'false' : 'true'}
              >
                <option value="">{categoryPlaceholder}</option>
                {categories.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              </span>
            </label>

            <label className="contact-form__field enter-rise" style={enterStyle(600, 20, 1170, 'spring')}>
              <span className="enter-rise__in">
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder={emailPlaceholder}
                value={values.email}
                onChange={setField('email')}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <small>{errors.email}</small>}
              </span>
            </label>

            <label className="contact-form__field contact-form__field--wide enter-rise" style={enterStyle(700, 20, 1170, 'spring')}>
              <span className="enter-rise__in">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder={messagePlaceholder}
                value={values.message}
                onChange={setField('message')}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <small>{errors.message}</small>}
              </span>
            </label>
          </div>

          <div className="enter-rise" style={enterStyle(800, 20, 1170, 'spring')}>
            <button type="submit" className="contact-form__submit enter-rise__in">
              {withNav ? pageSubmit : submit}
            </button>
          </div>
        </form>
      </div>

      {withNav && (
        <aside className="contact-form__aside">
          <h2 className="contact-form__aside-title">{asideTitle}</h2>
          <p className="contact-form__aside-body">{asideBody}</p>
          <p className="contact-form__aside-meta">
            <a href={`mailto:${email}`}>{email}</a>
            <span>{location}</span>
          </p>
        </aside>
      )}
    </section>
  );
}
