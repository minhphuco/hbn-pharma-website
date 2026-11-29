'use client'

import {useTranslations} from 'next-intl'
import {useForm} from 'react-hook-form'
import {useState} from 'react'

type ContactFormData = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export default function ContactForm() {
  const t = useTranslations('contact')
  const {register, handleSubmit, formState: {errors}, reset} = useForm<ContactFormData>()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const onSubmit = async (data: ContactFormData) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('success')
        reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 shadow-card p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-heading font-medium text-neutral-700 mb-1.5">
              {t('name')} <span className="text-error">*</span>
            </label>
            <input
              {...register('name', {required: true})}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow ${
                errors.name ? 'border-error' : 'border-neutral-200'
              }`}
              placeholder="Nguyễn Văn A"
            />
          </div>
          <div>
            <label className="block text-sm font-heading font-medium text-neutral-700 mb-1.5">
              {t('phone')}
            </label>
            <input
              {...register('phone')}
              className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
              placeholder="0901 234 567"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-heading font-medium text-neutral-700 mb-1.5">
            {t('email')} <span className="text-error">*</span>
          </label>
          <input
            {...register('email', {required: true, pattern: /^\S+@\S+$/i})}
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow ${
              errors.email ? 'border-error' : 'border-neutral-200'
            }`}
            placeholder="email@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-heading font-medium text-neutral-700 mb-1.5">
            {t('subject')}
          </label>
          <input
            {...register('subject')}
            className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow"
            placeholder="Hợp tác phân phối"
          />
        </div>

        <div>
          <label className="block text-sm font-heading font-medium text-neutral-700 mb-1.5">
            {t('message')} <span className="text-error">*</span>
          </label>
          <textarea
            {...register('message', {required: true})}
            rows={5}
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-shadow resize-none ${
              errors.message ? 'border-error' : 'border-neutral-200'
            }`}
            placeholder="Nội dung tin nhắn của bạn..."
          />
        </div>

        {status === 'success' && (
          <div className="bg-green-50 text-green-700 rounded-lg px-4 py-3 text-sm font-heading">
            {t('success')}
          </div>
        )}
        {status === 'error' && (
          <div className="bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm font-heading">
            {t('error')}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary w-full justify-center"
        >
          {status === 'sending' ? t('sending') : t('send')}
        </button>
      </form>
    </div>
  )
}
