// ========================================
// EMAIL TEMPLATES
// HTML email templates for notifications
// ========================================

const baseTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; background-color: #F7F3E9; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #2D5016 0%, #4a7c2e 100%); padding: 32px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px; }
    .header p { color: #F4A261; margin: 8px 0 0; font-size: 14px; }
    .body { padding: 32px; color: #2B2D42; line-height: 1.6; }
    .body h2 { color: #2D5016; margin-top: 0; }
    .btn { display: inline-block; padding: 14px 32px; background: #C1502E; color: #ffffff !important; text-decoration: none; border-radius: 8px; font-weight: 600; margin: 16px 0; }
    .btn:hover { background: #a34425; }
    .footer { padding: 24px 32px; background: #f8f9fa; text-align: center; font-size: 12px; color: #6c757d; border-top: 1px solid #eee; }
    .highlight { background: #f0f7e6; padding: 16px; border-radius: 8px; border-left: 4px solid #2D5016; margin: 16px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🐾 PawSafe Rescue</h1>
      <p>Pet Care & Animal Rescue Platform</p>
    </div>
    <div class="body">
      ${content}
    </div>
    <div class="footer">
      <p>© 2026 PawSafe Rescue Platform. All rights reserved.</p>
      <p>CHRIST (Deemed to be University), Pune Lavasa Campus</p>
    </div>
  </div>
</body>
</html>`;

const verificationEmail = (name, verificationUrl) => baseTemplate(`
  <h2>Welcome, ${name}! 🎉</h2>
  <p>Thank you for joining PawSafe Rescue. Please verify your email address to get started.</p>
  <div style="text-align: center;">
    <a href="${verificationUrl}" class="btn">Verify My Email</a>
  </div>
  <p style="font-size: 13px; color: #6c757d;">If the button doesn't work, copy this link: ${verificationUrl}</p>
  <div class="highlight">
    <strong>What's next?</strong><br>
    After verification, you can browse adoptable pets, report rescues, and support animal welfare.
  </div>
`);

const passwordResetEmail = (name, resetUrl) => baseTemplate(`
  <h2>Password Reset Request</h2>
  <p>Hi ${name}, we received a request to reset your password.</p>
  <div style="text-align: center;">
    <a href="${resetUrl}" class="btn">Reset Password</a>
  </div>
  <p style="font-size: 13px; color: #6c757d;">This link expires in 1 hour.</p>
  <p>If you didn't request this, you can safely ignore this email.</p>
`);

const adoptionStatusEmail = (name, petName, status) => {
  const statusMessages = {
    under_review: `Your adoption application for <strong>${petName}</strong> is now under review. We'll be in touch soon!`,
    approved: `Congratulations! 🎉 Your adoption application for <strong>${petName}</strong> has been <span style="color: #2D5016; font-weight: bold;">APPROVED</span>! Please visit the shelter to complete the adoption process.`,
    rejected: `We're sorry, but your adoption application for <strong>${petName}</strong> was not approved at this time. Please feel free to browse other pets or contact us for more information.`
  };

  return baseTemplate(`
    <h2>Adoption Application Update</h2>
    <p>Hi ${name},</p>
    <p>${statusMessages[status] || 'Your application status has been updated.'}</p>
    <div style="text-align: center;">
      <a href="${process.env.FRONTEND_URL}/dashboard/applications" class="btn">View My Applications</a>
    </div>
  `);
};

const rescueAssignmentEmail = (volunteerName, rescueDetails) => baseTemplate(`
  <h2>New Rescue Assignment 🚨</h2>
  <p>Hi ${volunteerName}, you've been assigned a new rescue mission!</p>
  <div class="highlight">
    <strong>Animal Type:</strong> ${rescueDetails.animal_type}<br>
    <strong>Priority:</strong> <span style="color: ${rescueDetails.priority === 'critical' ? '#dc3545' : '#C1502E'}; font-weight: bold;">${rescueDetails.priority.toUpperCase()}</span><br>
    <strong>Location:</strong> ${rescueDetails.location_address}<br>
    <strong>Description:</strong> ${rescueDetails.description}
  </div>
  <div style="text-align: center;">
    <a href="${process.env.FRONTEND_URL}/dashboard/rescues/${rescueDetails.id}" class="btn">View Rescue Details</a>
  </div>
`);

const donationReceiptEmail = (name, amount, currency) => baseTemplate(`
  <h2>Thank You for Your Donation! 💚</h2>
  <p>Hi ${name}, your generous donation has been received.</p>
  <div class="highlight">
    <strong>Amount:</strong> ${currency} ${amount}<br>
    <strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}<br>
    <strong>Status:</strong> <span style="color: #2D5016;">Completed ✅</span>
  </div>
  <p>Your support helps us rescue and care for animals in need. Every contribution makes a difference!</p>
`);

const criticalRescueAdminEmail = (rescueDetails) => baseTemplate(`
  <h2>🚨 URGENT: Life-Threatening Rescue Reported! 🚨</h2>
  <p>A new rescue request with <strong>CRITICAL</strong> priority has just been submitted and requires immediate attention.</p>
  <div class="highlight" style="border-left-color: #dc3545; background-color: #fff3f3;">
    <strong>Animal Type:</strong> ${rescueDetails.animal_type}<br>
    <strong>Location:</strong> ${rescueDetails.location_address}<br>
    <strong>Description:</strong> ${rescueDetails.description}
  </div>
  <p>Please log in to the admin dashboard immediately to dispatch a volunteer or coordinate a response.</p>
  <div style="text-align: center;">
    <a href="${process.env.FRONTEND_URL}/dashboard/rescues" class="btn" style="background-color: #dc3545;">View Urgent Rescues</a>
  </div>
`);

module.exports = {
  verificationEmail,
  passwordResetEmail,
  adoptionStatusEmail,
  rescueAssignmentEmail,
  donationReceiptEmail,
  criticalRescueAdminEmail
};
