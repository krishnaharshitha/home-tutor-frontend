export const generateEmailTemplate = (bookingDetails) => {
  const { 
    studentName,
    tutorName,
    subject,
    date,
    time,
    duration,
    meetingLink
  } = bookingDetails;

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
        .container {
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          background: linear-gradient(90deg, #1e88e5, #0d47a1);
          color: white;
          padding: 20px;
          text-align: center;
          border-radius: 8px 8px 0 0;
        }
        .content {
          background: #f8fafc;
          padding: 20px;
          border-radius: 0 0 8px 8px;
        }
        .meeting-link {
          background: #e8f5e9;
          padding: 15px;
          margin: 20px 0;
          border-radius: 8px;
          text-align: center;
        }
        .details {
          background: white;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #eee;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .footer {
          text-align: center;
          margin-top: 20px;
          color: #666;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Class Booking Confirmation</h1>
        </div>
        <div class="content">
          <p>Dear ${studentName},</p>
          <p>Your class has been successfully booked! Here are the details of your upcoming session:</p>
          
          <div class="details">
            <div class="detail-row">
              <strong>Subject:</strong>
              <span>${subject}</span>
            </div>
            <div class="detail-row">
              <strong>Tutor:</strong>
              <span>${tutorName}</span>
            </div>
            <div class="detail-row">
              <strong>Date:</strong>
              <span>${new Date(date).toLocaleDateString()}</span>
            </div>
            <div class="detail-row">
              <strong>Time:</strong>
              <span>${time}</span>
            </div>
            <div class="detail-row">
              <strong>Duration:</strong>
              <span>${duration} minutes</span>
            </div>
          </div>

          <div class="meeting-link">
            <h3>Join Your Class Here:</h3>
            <a href="${meetingLink}" target="_blank">${meetingLink}</a>
          </div>

          <p><strong>Important Notes:</strong></p>
          <ul>
            <li>Please join the class 5 minutes before the scheduled time</li>
            <li>Ensure you have a stable internet connection</li>
            <li>Have your study materials ready before the class</li>
            <li>If you need to reschedule, please do so at least 2 hours before the class</li>
          </ul>

          <div class="footer">
            <p>Thank you for choosing Home Tutor Finder!</p>
            <p>If you have any questions, please don't hesitate to contact us.</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};