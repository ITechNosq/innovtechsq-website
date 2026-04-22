function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Save to Google Sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.userType || '',
      data.organizationName || '',
      data.message || '',
      data.timestamp || new Date().toISOString()
    ]);

    // Admin notification email
    const adminEmail = 'pawan.singhsengar26@gmail.com';
    const adminSubject = 'New Lead from InnovTech Sq Website';
    const adminBody = `
New IT Support Request:

Name: ${data.name || 'N/A'}
Email: ${data.email || 'N/A'}
Phone: ${data.phone || 'N/A'}
User Type: ${data.userType || 'N/A'}
Organization: ${data.organizationName || 'N/A'}
Message: ${data.message || 'N/A'}
Time: ${data.timestamp || new Date().toISOString()}

---
InnovTech Sq Pvt Ltd
    `.trim();

    MailApp.sendEmail(adminEmail, adminSubject, adminBody);

    // Auto-reply to user
    if (data.email) {
      let greeting = data.userType === 'Organization' ? 
        (data.organizationName || data.name || 'Team') : 
        (data.name || 'User');
      
      const replySubject = 'Thank you for contacting InnovTech Sq Pvt Ltd';
      const replyBody = `
Dear ${greeting},

Thank you for reaching out to InnovTech Sq Pvt Ltd. 
Our IT support team will contact you within 24 hours to discuss your requirements.

Best regards,
InnovTech Sq Team
IT Solutions for Growing Businesses
+91 85952 37962
    `.trim();

      MailApp.sendEmail(data.email, replySubject, replyBody);
    }

    return ContentService
      .createTextOutput('Success')
      .setMimeType(ContentService.MimeType.TEXT);
  } catch (error) {
    console.error('Error:', error);
    return ContentService
      .createTextOutput('Error: ' + error.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}
