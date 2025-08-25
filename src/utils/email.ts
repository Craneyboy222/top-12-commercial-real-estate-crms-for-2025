import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

export const sendEmail = async (to: string, subject: string, text: string, html: string) => {
  const msg = { to, from: 'noreply@enterprise.com', subject, text, html };
  await sgMail.send(msg);
};