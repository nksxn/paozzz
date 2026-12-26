import { z } from 'zod'
export const budgets = [
  'Below ₹5 lakh',
  '₹5–10 lakh',
  '₹10–20 lakh',
  '₹20–30 lakh',
  'Above ₹30 lakh',
  'Not decided yet',
] as const
const required = (label: string) =>
  z
    .string()
    .trim()
    .min(1, 'Enter your ' + label + '.')
    .max(120)
export const franchiseSchema = z.object({
  name: required('full name'),
  mobile: z
    .string()
    .trim()
    .regex(
      /^(?:(?:\+91|91)[ -]?)?[6-9]\d{9}$/,
      'Enter a 10-digit Indian mobile number, optionally prefixed with +91.',
    ),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  city: required('city'),
  state: required('state'),
  format: z.string().max(100).optional(),
  budget: z.enum([...budgets, '']).optional(),
  space: z.string().max(100).optional(),
  experience: z.string().max(500).optional(),
  timeline: z.string().max(100).optional(),
  message: z.string().max(1500).optional(),
  consent: z.boolean().refine(Boolean, 'Please agree to the privacy policy.'),
  website: z.string().max(0, 'Leave this field blank.').optional(),
})
export type Enquiry = z.infer<typeof franchiseSchema>
