import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { budgets, franchiseSchema, type Enquiry } from '../../schemas/franchiseSchema'
import { submitEnquiry } from '../../services/franchiseService'
import { franchise } from '../../config/franchise'
import { site } from '../../config/site'

export default function FranchiseForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({ resolver: zodResolver(franchiseSchema) })
  const [state, setState] = useState<'idle' | 'failed' | 'done'>('idle')
  const lock = useRef(false)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  async function send(values: Enquiry) {
    if (lock.current) return
    lock.current = true
    setState('idle')
    try {
      await submitEnquiry(values)
      setState('done')
    } catch {
      lock.current = false
      setState('failed')
    }
  }
  function field(
    name: keyof Enquiry,
    label: string,
    autoComplete?: string,
    options?: readonly string[],
  ) {
    const error = errors[name]
    const props = {
      ...register(name),
      'aria-invalid': !!error,
      'aria-describedby': error ? 'error-' + name : undefined,
      required: !!autoComplete,
    }
    return (
      <div className={name === 'message' ? 'full' : ''}>
        <label>
          {label}
          {autoComplete ? ' *' : ''}
          {options ? (
            <select {...props}>
              <option value="">Select if applicable</option>
              {options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : name === 'message' ? (
            <textarea rows={4} {...props} />
          ) : (
            <input
              type={name === 'email' ? 'email' : name === 'mobile' ? 'tel' : 'text'}
              autoComplete={autoComplete}
              {...props}
            />
          )}
        </label>
        {error && (
          <span className="error" role="alert" id={'error-' + name}>
            {error.message}
          </span>
        )}
      </div>
    )
  }
  if (state === 'done')
    return <h3 role="status">Thank you! Your franchise enquiry has been received.</h3>
  return (
    <form method="post" onSubmit={handleSubmit(send)} noValidate>
      <fieldset className="contents" disabled={!ready}>
        <legend className="sr-only">Franchise enquiry</legend>
        <p className="full">Fields marked * are required.</p>
        {field('name', 'Full Name', 'name')}
        {field('mobile', 'Mobile Number', 'tel')}
        {field('email', 'Email Address', 'email')}
        {field('city', 'City', 'address-level2')}
        {field('state', 'State', 'address-level1')}
        {franchise.showFormats &&
          field(
            'format',
            'Preferred Outlet Format',
            undefined,
            franchise.formats.map((f) => f[0]),
          )}
        {field('budget', 'Estimated Investment Budget', undefined, budgets)}
        {field('space', 'Commercial Space Availability', undefined, [
          'Available',
          'Looking for space',
          'Undecided',
        ])}
        {field('experience', 'Previous Business Experience')}
        {field('timeline', 'Expected Launch Timeline')}
        {field('message', 'Additional Message')}
        <label hidden>
          Website
          <input {...register('website')} autoComplete="off" tabIndex={-1} />
        </label>
        <div className="full">
          <p>
            Budget options describe your preference only. Contact us for official investment
            details.
          </p>
          <details>
            <summary>Privacy Policy</summary>
            <p>{site.privacy}</p>
          </details>
          <label className="consent">
            <input
              type="checkbox"
              required
              {...register('consent')}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'error-consent' : undefined}
            />
            I agree to the privacy policy and consent to being contacted about this enquiry. *
          </label>
          {errors.consent && (
            <span className="error" id="error-consent" role="alert">
              {errors.consent.message}
            </span>
          )}
          {errors.website && (
            <p role="alert">Unable to submit. Please contact our team by phone.</p>
          )}
          {state === 'failed' && (
            <p role="alert" className="error">
              We couldn’t confirm your submission. Your details are still here. Try again or call
              our team.
            </p>
          )}
          <button className="btn" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting…' : 'Submit Enquiry'}
          </button>
        </div>
      </fieldset>
    </form>
  )
}
