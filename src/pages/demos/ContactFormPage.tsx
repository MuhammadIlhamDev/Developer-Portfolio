import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface ContactFormPageProps {
  onBack: () => void;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const ContactFormPage: React.FC<ContactFormPageProps> = ({ onBack }) => {
  const t = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = t('validationRequired');
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = t('validationRequired');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('validationEmail');
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = t('validationRequired');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setStatus('loading');
    
    // This form is now configured for nuaing2005@gmail.com.
    // Please check your email to confirm and activate this form with Formspree.
    const formspreeEndpoint = 'https://formspree.io/f/mvgvzyrl';

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const renderStatusMessage = () => {
    switch (status) {
      case 'loading':
        return <p className="text-center text-cyan-400">{t('formStatusSending')}</p>;
      case 'success':
        return <p className="text-center text-green-400 bg-green-900/50 p-4 rounded-lg">{t('formStatusSuccess')}</p>;
      case 'error':
        return <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{t('formStatusError')}</p>;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100">{t('contactFormTitle')}</h1>
          <p className="mt-4 text-lg text-slate-400">{t('contactFormSubtitle')}</p>
        </header>

        <main>
          {status === 'success' ? renderStatusMessage() : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">{t('formNameLabel')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-slate-800 text-slate-200 p-3 rounded-lg border-2 ${errors.name ? 'border-red-500' : 'border-slate-700'} focus:outline-none focus:border-cyan-500 transition-colors`}
                  placeholder={t('formNamePlaceholder')}
                  required
                />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">{t('formEmailLabel')}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-slate-800 text-slate-200 p-3 rounded-lg border-2 ${errors.email ? 'border-red-500' : 'border-slate-700'} focus:outline-none focus:border-cyan-500 transition-colors`}
                  placeholder={t('formEmailPlaceholder')}
                  required
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">{t('formMessageLabel')}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full bg-slate-800 text-slate-200 p-3 rounded-lg border-2 ${errors.message ? 'border-red-500' : 'border-slate-700'} focus:outline-none focus:border-cyan-500 transition-colors resize-none`}
                  placeholder={t('formMessagePlaceholder')}
                  required
                ></textarea>
                {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
              </div>
              {/* FIX: Refactored logic to fix TypeScript error and show submission status correctly. */}
              <div className="text-center">
                 {status === 'loading' ? (
                    <div className="mt-4">{renderStatusMessage()}</div>
                 ) : (
                    <>
                      <button
                        type="submit"
                        className="w-full md:w-auto px-10 py-3 bg-cyan-400 text-slate-900 font-semibold rounded-md hover:bg-cyan-300 transition-all duration-300 text-lg"
                      >
                        {t('formSendButton')}
                      </button>
                      {status === 'error' && (
                        <div className="mt-4">{renderStatusMessage()}</div>
                      )}
                    </>
                 )}
              </div>
            </form>
          )}
        </main>

        <footer className="text-center mt-12">
          <button onClick={onBack} className="hover:text-cyan-400 text-slate-400">&larr; {t('backToPortfolio')}</button>
        </footer>
      </div>
    </div>
  );
};

export default ContactFormPage;
