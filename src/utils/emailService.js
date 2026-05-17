import emailjs from '@emailjs/browser';

// Email service configuration
const EMAIL_SERVICE_ID = 'service_oxu2uvl';  // Gmail service ID
const BACKUP_SERVICE_ID = 'service_vnwxxqi';  // Outlook service ID (backup)
const EMAIL_TEMPLATE_ID = 'template_r2swiuc'; // Email template ID
const EMAIL_PUBLIC_KEY = 'PV7WolBiH9eBieRK7'; // Public key for EmailJS

// Initialize EmailJS
emailjs.init(EMAIL_PUBLIC_KEY);

export const sendEmail = async (emailData) => {
  const { to_email, to_name, tutor_name, subject, date, time, duration, amount, meeting_link } = emailData;
  
  // Validate required fields
  if (!to_email || !to_name || !tutor_name || !subject || !date || !time) {
    console.error('Missing required email parameters:', { to_email, to_name, tutor_name, subject, date, time });
    throw new Error('Missing required email parameters');
  }

  try {
    // Format the date for better readability
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Prepare email template parameters - match exactly with your EmailJS template variables
    const templateParams = {
      email: to_email.trim(),             // Primary recipient email
      to_email: to_email.trim(),          // Backup recipient email field
      recipient: to_email.trim(),         // Another common template variable
      to_name: to_name,
      tutor_name: tutor_name,
      subject: subject,
      date: formattedDate,
      time: time,
      duration: duration || '60',
      amount: amount || '600',
      meeting_link: meeting_link || 'Will be provided before class',
      from_name: 'HomeTutor Team',
      reply_to: to_email.trim(),
      message: `Your tutoring session for ${subject} with ${tutor_name} has been confirmed for ${formattedDate} at ${time}.`
    };

    console.log('Attempting to send email with params:', templateParams);

    // First try Gmail service
    try {
      const response = await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        templateParams
      );

      console.log('Gmail service response:', response);
      if (response.status === 200) {
        console.log('Email sent successfully using Gmail service');
        return {
          success: true,
          message: 'Booking confirmation email sent successfully'
        };
      }
    } catch (primaryError) {
      console.warn('Gmail service failed:', primaryError);
      
      // Try Outlook service as backup
      try {
        console.log('Attempting to send via Outlook service...');
        const backupResponse = await emailjs.send(
          BACKUP_SERVICE_ID,
          EMAIL_TEMPLATE_ID,
          templateParams
        );

        console.log('Outlook service response:', backupResponse);
        if (backupResponse.status === 200) {
          console.log('Email sent successfully using Outlook service');
          return {
            success: true,
            message: 'Booking confirmation email sent successfully'
          };
        }
      } catch (backupError) {
        console.error('Outlook service failed:', backupError);
        throw new Error('Both email services failed to send');
      }
    }
  } catch (error) {
    console.error('Failed to send email:', error);
    return {
      success: false,
      message: 'Failed to send booking confirmation email: ' + error.message
    };
  }
};

function generateEmailTemplate(data) {
  const formattedDate = new Date(data.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { 
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
        }
        .header {
          background: linear-gradient(135deg, #0077CC 0%, #00509D 100%);
          color: white;
          padding: 20px;
          text-align: center;
        }
        .content {
          padding: 20px;
        }
        .details {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 5px;
          margin: 15px 0;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Your Tutoring Session is Confirmed! 🎓</h1>
      </div>
      
      <div class="content">
        <p>Dear ${data.to_name},</p>
        
        <p>Your tutoring session has been successfully booked! Here are your session details:</p>
        
        <div class="details">
          <p><strong>Tutor:</strong> ${data.tutor_name}</p>
          <p><strong>Subject:</strong> ${data.subject}</p>
          <p><strong>Date:</strong> ${formattedDate}</p>
          <p><strong>Time:</strong> ${data.time}</p>
          <p><strong>Duration:</strong> ${data.duration} hour</p>
          <p><strong>Amount Paid:</strong> ₹${data.amount}</p>
        </div>

        <p>To join your session, use this link at the scheduled time:</p>
        <p><a href="${data.meeting_link}">${data.meeting_link}</a></p>

        <p><strong>Preparation Tips:</strong></p>
        <ul>
          <li>Join 5 minutes early</li>
          <li>Ensure stable internet connection</li>
          <li>Have your study materials ready</li>
          <li>Test your audio/video beforehand</li>
        </ul>

        <p>Best regards,<br>The HomeTutor Team</p>
      </div>
    </body>
    </html>
  `;
}