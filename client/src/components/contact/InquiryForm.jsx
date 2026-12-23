import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send } from 'lucide-react';
import Button from '../common/Button';
import { submitInquiry } from '../../services/inquiryService';

const InquiryForm = ({ services = [], defaultService = '' }) => {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successData, setSuccessData] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      clientName: '',
      email: '',
      phone: '',
      companyName: '',
      requiredService: defaultService || '',
      projectTitle: '',
      projectDescription: '',
      budget: '',
      deadline: '',
      referenceUrl: '',
      contactMethod: 'email',
      privacyConsent: true,
      website: '',
    },
  });

  useEffect(() => {
    if (defaultService) {
      setValue('requiredService', defaultService);
    }
  }, [defaultService, setValue]);

  const onSubmit = async (values) => {
    setSubmitting(true);
    setServerError('');
    try {
      const response = await submitInquiry(values);
      setSuccessData(response.data);
      reset();
    } catch (err) {
      setServerError(
        err.friendlyMessage || 'Could not submit inquiry. Please review fields and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="aww-card rounded-3xl p-8 md:p-12 text-center space-y-5 border border-emerald-200">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-[#09090B]">Inquiry Received</h3>
        <p className="text-[#52525B] text-sm max-w-md mx-auto leading-relaxed">
          Reference:{' '}
          <span className="text-[#09090B] font-semibold font-accent">
            {successData.inquiryNumber || successData.inquiryId}
          </span>
          . We will review your requirements and follow up shortly.
        </p>
        <Button variant="primary" onClick={() => setSuccessData(null)}>
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="aww-card rounded-3xl p-6 md:p-10 space-y-6"
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register('website')}
      />

      {serverError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 font-medium">
          {serverError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="studio-label">Full Name *</label>
          <input
            className="studio-input"
            placeholder="Your full name"
            {...register('clientName', { required: 'Full name is required' })}
          />
          {errors.clientName ? (
            <p className="text-xs text-red-600 font-medium mt-1.5">{errors.clientName.message}</p>
          ) : null}
        </div>

        <div>
          <label className="studio-label">Email Address *</label>
          <input
            type="email"
            className="studio-input"
            placeholder="you@company.com"
            {...register('email', {
              required: 'Valid email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email ? (
            <p className="text-xs text-red-600 font-medium mt-1.5">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label className="studio-label">Phone Number</label>
          <input className="studio-input" placeholder="+1 555 000 0000" {...register('phone')} />
        </div>

        <div>
          <label className="studio-label">Company Name</label>
          <input
            className="studio-input"
            placeholder="Your company or startup"
            {...register('companyName')}
          />
        </div>

        <div>
          <label className="studio-label">Service Required *</label>
          {services.length > 0 ? (
            <select
              className="studio-input"
              {...register('requiredService', { required: 'Please select a service' })}
            >
              <option value="">Select a service</option>
              {services.map((svc) => (
                <option key={svc._id || svc.slug} value={svc.name}>
                  {svc.name}
                </option>
              ))}
              <option value="Other Custom Solution">Other Custom Solution</option>
            </select>
          ) : (
            <input
              className="studio-input"
              placeholder="e.g. Full Stack Web Development"
              {...register('requiredService', { required: 'Required service is needed' })}
            />
          )}
          {errors.requiredService ? (
            <p className="text-xs text-red-600 font-medium mt-1.5">
              {errors.requiredService.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="studio-label">Preferred Contact Method</label>
          <select className="studio-input" {...register('contactMethod')}>
            <option value="email">Email</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="phone">Phone</option>
            <option value="video_call">Video Call</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="studio-label">Project Title *</label>
          <input
            className="studio-input"
            placeholder="Short title for your project"
            {...register('projectTitle', {
              required: 'Project title is required',
              minLength: { value: 3, message: 'At least 3 characters' },
            })}
          />
          {errors.projectTitle ? (
            <p className="text-xs text-red-600 font-medium mt-1.5">{errors.projectTitle.message}</p>
          ) : null}
        </div>

        <div>
          <label className="studio-label">Project Budget</label>
          <input
            className="studio-input"
            placeholder="e.g. $2,000 - $10,000"
            {...register('budget')}
          />
        </div>

        <div className="md:col-span-2">
          <label className="studio-label">Project Description *</label>
          <textarea
            rows={5}
            className="studio-input resize-y"
            placeholder="Describe your goals, key features, and target users..."
            {...register('projectDescription', {
              required: 'Project description is required',
              minLength: { value: 10, message: 'Please share at least 10 characters' },
            })}
          />
          {errors.projectDescription ? (
            <p className="text-xs text-red-600 font-medium mt-1.5">
              {errors.projectDescription.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="studio-label">Expected Delivery / Deadline</label>
          <input className="studio-input" placeholder="e.g. 4 weeks" {...register('deadline')} />
        </div>

        <div>
          <label className="studio-label">Reference Website URL</label>
          <input
            type="url"
            className="studio-input"
            placeholder="https://example.com"
            {...register('referenceUrl')}
          />
        </div>
      </div>

      <label className="flex items-start gap-3 text-xs text-[#52525B] cursor-pointer">
        <input
          type="checkbox"
          className="mt-0.5 accent-[#09090B]"
          {...register('privacyConsent', { required: 'You must agree to the privacy policy' })}
        />
        <span>
          I agree to have my submitted details processed solely to respond to my project inquiry.
        </span>
      </label>
      {errors.privacyConsent ? (
        <p className="text-xs text-red-600 font-medium -mt-3">{errors.privacyConsent.message}</p>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={submitting}
        className="w-full md:w-auto"
      >
        {submitting ? 'Sending...' : 'Send Project Inquiry'}
        <Send className="w-4 h-4" />
      </Button>
    </form>
  );
};

export default InquiryForm;
