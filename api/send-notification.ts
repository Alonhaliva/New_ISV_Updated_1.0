import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { to, subject, html } = req.body;

    // In production, use a service like SendGrid, Resend, or AWS SES
    // For now, we'll log the email and return success
    console.log('Email Notification:', {
      to,
      subject,
      html,
      timestamp: new Date().toISOString(),
    });

    // Example: Using Resend (uncomment and configure when ready)
    /*
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'notifications@svisraelhub.com',
      to: to,
      subject: subject,
      html: html,
    });
    */

    // Example: Using SendGrid (uncomment and configure when ready)
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    await sgMail.send({
      to: to,
      from: 'notifications@svisraelhub.com',
      subject: subject,
      html: html,
    });
    */

    return res.status(200).json({
      success: true,
      message: 'Notification sent successfully',
    });
  } catch (error) {
    console.error('Email notification error:', error);
    return res.status(500).json({
      error: 'Failed to send notification',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

